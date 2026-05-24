import crypto from "node:crypto";
import { db, eq, and, isNull, gt } from "@repo/database";
import { credentialsTable, sessionsTable, usersTable } from "@repo/database/schema";
import { env } from "../env";
import { googleOAuth2Client } from "../clients/google-oauth";
import {
  GetAuthenticationMethodOutputType,
  CreateUserWithEmailAndPasswordInputType,
  SignInUserWithEmailAndPasswordInputType,
  VerifyEmailWithTokenInputType,
  ResendVerificationEmailInputType,
  RequestPasswordResetInputType,
  ResetPasswordWithTokenInputType,
} from "./model";
import * as JWT from "jsonwebtoken";
import {
  generateEmailVerificationToken,
  generatePasswordHash,
  generatePasswordResetToken,
  generateRefreshTokenHash,
  hashOpaqueToken,
  verifyPasswordHash,
} from "../utils/hash";
import { sendPasswordResetEmail, sendVerificationEmail } from "../email";
import { ONE_DAY_MS, ONE_HOUR_MS, ONE_WEEK_MS } from "../utils/time";

const SIGNUP_SUCCESS_MESSAGE =
  "Account created successfully. Please check your inbox to verify your account.";

const INVALID_CREDENTIALS_MESSAGE = "Invalid email or password";

/**
 * User service class to handle user related operations
 */
class UserService {
  /**
   * Get all the authentication methods supported by the service
   * @returns {Promise<ReadonlyArray<GetAuthenticationMethodOutputType>>}
   */
  public async getAuthenticationMethods(): Promise<ReadonlyArray<GetAuthenticationMethodOutputType>> {
    const supportedAuthenticationProviders: GetAuthenticationMethodOutputType[] = [];

    // Email & Password is always supported
    supportedAuthenticationProviders.push({
      provider: "EMAIL_AND_PASSWORD",
      displayName: "Email",
      displayText: "Signin with Email and Password",
    });

    const isGoogleConfigured = !!(env.GOOGLE_OAUTH_CLIENT_ID && env.GOOGLE_OAUTH_CLIENT_SECRET);

    if (isGoogleConfigured) {
      const url = googleOAuth2Client.generateAuthUrl();
      supportedAuthenticationProviders.push({
        provider: "GOOGLE_OAUTH",
        displayName: "Google",
        displayText: "Signin with Google",
        authUrl: url,
      });
    }

    return supportedAuthenticationProviders;
  }


  /**
   * Get user by email
   * @param email Email of the user
   * @returns {Promise<User | null>}
   */
  private async getUserByEmail(email: string) {
    const result = await db.select().from(usersTable).where(eq(usersTable.email, email));
    if (!result || result.length === 0) return null;
    return result[0];
  }

  /**
   * Get user credentials by user id
   * @param userId ID of the user
   * @returns {Promise<Credentials | null>}
   */
  private async getUserCredentialsById(userId: string) {
    const result = await db
      .select()
      .from(credentialsTable)
      .where(eq(credentialsTable.userId, userId));
    if (!result || result.length === 0) return null;
    return result[0];
  }

  /**
   * Create a new session for the user
   * @param userId ID of the user
   * @returns {Promise<{ accessToken: string; refreshToken: string }>}
   */
  private async createSession(userId: string) {
    // 1. generate access token — short lived
    const accessToken = JWT.sign(
      { id: userId },
      env.JWT_SECRET_ACCESS,
      { expiresIn: env.JWT_ACCESS_TOKEN_EXPIRY as JWT.SignOptions["expiresIn"] }
    );

    // 2. generate refresh token — random, not JWT
    const refreshToken = crypto.randomBytes(64).toString("hex");

    // 3. hash refresh token before storing
    const refreshTokenHash = await generateRefreshTokenHash(refreshToken);

    // 4. insert session into sessionsTable
    await db.insert(sessionsTable).values({
      userId,
      refreshTokenHash,
      expiresAt: new Date(Date.now() + ONE_WEEK_MS),
    });

    return { accessToken, refreshToken };
  }


  private async sendEmailVerificationLink(userId: string, userEmail: string) {
    const rawToken = generateEmailVerificationToken();
    const emailVerificationTokenExpiresAt = new Date(Date.now() + ONE_DAY_MS);

    await db
      .update(usersTable)
      .set({
        emailVerificationToken: hashOpaqueToken(rawToken),
        emailVerificationTokenExpiresAt,
      })
      .where(eq(usersTable.id, userId));

    await sendVerificationEmail({ email: userEmail, token: rawToken });
  }

  /**
   * Create a new user with email and password
   */
  public async createUserWithEmailAndPassword(payload: CreateUserWithEmailAndPasswordInputType) {
    const { fullName, email, password } = payload;

    const existingUser = await this.getUserByEmail(email);
    if (existingUser) {
      if (!existingUser.emailVerifiedAt) {
        const credentials = await this.getUserCredentialsById(existingUser.id);
        if (credentials) {
          await this.sendEmailVerificationLink(existingUser.id, existingUser.email);
        }
      }
      return { message: SIGNUP_SUCCESS_MESSAGE };
    }

    const passwordHash = await generatePasswordHash(password);
    const rawVerificationToken = generateEmailVerificationToken();
    const emailVerificationTokenExpiresAt = new Date(Date.now() + ONE_DAY_MS);

    const userEmail = await db.transaction(async (tx) => {
      const [user] = await tx
        .insert(usersTable)
        .values({
          fullName,
          email,
          emailVerificationToken: hashOpaqueToken(rawVerificationToken),
          emailVerificationTokenExpiresAt,
        })
        .returning({ id: usersTable.id, email: usersTable.email });

      if (!user) throw new Error("Failed to create user");

      const [credentials] = await tx
        .insert(credentialsTable)
        .values({
          userId: user.id,
          passwordHash,
        })
        .returning({ id: credentialsTable.id });

      if (!credentials) throw new Error("Failed to create credentials");

      return user.email;
    });

    await sendVerificationEmail({ email: userEmail, token: rawVerificationToken });

    return { message: SIGNUP_SUCCESS_MESSAGE };
  }


  /**
   * Sign in user with email and password
   * @param payload Payload containing user information
   * @returns {Promise<{ id: string; accessToken: string; refreshToken: string }>}
   */
  public async signInUserWithEmailAndPassword(payload: SignInUserWithEmailAndPasswordInputType) {
    const { email, password } = payload;

    const existingUser = await this.getUserByEmail(email);
    if (!existingUser) {
      throw new Error(INVALID_CREDENTIALS_MESSAGE);
    }

    const credentials = await this.getUserCredentialsById(existingUser.id);
    if (!credentials || !existingUser.emailVerifiedAt) {
      throw new Error(INVALID_CREDENTIALS_MESSAGE);
    }

    const isValidPassword = await verifyPasswordHash(credentials.passwordHash, password);
    if (!isValidPassword) {
      throw new Error(INVALID_CREDENTIALS_MESSAGE);
    }

    const { accessToken, refreshToken } = await this.createSession(existingUser.id);

    return { id: existingUser.id, accessToken, refreshToken };
  }

  /**
   * Verify a user's email using the token from the verification link
   */
  public async verifyEmailWithToken(payload: VerifyEmailWithTokenInputType) {
    const { token } = payload;

    const result = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.emailVerificationToken, hashOpaqueToken(token)));

    if (!result || result.length === 0) {
      throw new Error("Invalid or expired verification link");
    }

    const user = result[0]!;

    if (user.emailVerifiedAt) {
      return { id: user.id };
    }

    if (
      !user.emailVerificationTokenExpiresAt ||
      user.emailVerificationTokenExpiresAt < new Date()
    ) {
      throw new Error("Verification link has expired");
    }

    await db
      .update(usersTable)
      .set({
        emailVerifiedAt: new Date(),
        emailVerificationToken: null,
        emailVerificationTokenExpiresAt: null,
      })
      .where(eq(usersTable.id, user.id));

    return { id: user.id };
  }

  /**
   * Resend the email verification link for an unverified account
   */
  public async resendVerificationEmail(payload: ResendVerificationEmailInputType) {
    const { email } = payload;
    const genericMessage =
      "If an account with this email exists and is not verified, we've sent a new verification link.";

    const user = await this.getUserByEmail(email);
    if (!user) {
      return { message: genericMessage };
    }

    if (user.emailVerifiedAt) {
      return { message: "This email is already verified. You can sign in." };
    }

    const credentials = await this.getUserCredentialsById(user.id);
    if (!credentials) {
      return { message: genericMessage };
    }

    await this.sendEmailVerificationLink(user.id, user.email);

    return { message: "We've sent a new verification link. Check your inbox." };
  }

  /**
   * Send a password reset link to the user's email
   */
  public async requestPasswordReset(payload: RequestPasswordResetInputType) {
    const { email } = payload;
    const successMessage =
      "If an account with this email exists, we've sent a password reset link.";

    const user = await this.getUserByEmail(email);
    if (!user) {
      return { message: successMessage };
    }

    const credentials = await this.getUserCredentialsById(user.id);
    if (!credentials) {
      return { message: successMessage };
    }

    const rawResetToken = generatePasswordResetToken();
    const passwordResetTokenExpiresAt = new Date(Date.now() + ONE_HOUR_MS);

    await db
      .update(credentialsTable)
      .set({
        passwordResetToken: hashOpaqueToken(rawResetToken),
        passwordResetTokenExpiresAt,
      })
      .where(eq(credentialsTable.userId, user.id));

    await sendPasswordResetEmail({ email: user.email, token: rawResetToken });

    return { message: successMessage };
  }

  /**
   * Reset password using the token from the reset email link
   */
  public async resetPasswordWithToken(payload: ResetPasswordWithTokenInputType) {
    const { token, password } = payload;

    const result = await db
      .select()
      .from(credentialsTable)
      .where(eq(credentialsTable.passwordResetToken, hashOpaqueToken(token)));

    if (!result || result.length === 0) {
      throw new Error("Invalid or expired password reset link");
    }

    const credentials = result[0]!;

    if (
      !credentials.passwordResetTokenExpiresAt ||
      credentials.passwordResetTokenExpiresAt < new Date()
    ) {
      throw new Error("Password reset link has expired");
    }

    const passwordHash = await generatePasswordHash(password);

    await db.transaction(async (tx) => {
      await tx
        .update(credentialsTable)
        .set({
          passwordHash,
          passwordResetToken: null,
          passwordResetTokenExpiresAt: null,
        })
        .where(eq(credentialsTable.id, credentials.id));

      await tx.delete(sessionsTable).where(eq(sessionsTable.userId, credentials.userId));
    });

    return { message: "Password reset successfully. You can sign in with your new password." };
  }

  /**
   * Rotate a refresh token — validate the session, issue a new access token
   * and a new refresh token, then update the session in place.
   * @param refreshToken Raw (unhashed) refresh token read from the cookie
   */
  public async refreshTokens(refreshToken: string) {
    // 1. hash the incoming token with the same HMAC used at session creation
    const refreshTokenHash = generateRefreshTokenHash(refreshToken);

    // 2. find a valid, non-revoked, non-expired session
    const result = await db
      .select()
      .from(sessionsTable)
      .where(
        and(
          eq(sessionsTable.refreshTokenHash, refreshTokenHash),
          isNull(sessionsTable.revokedAt),
          gt(sessionsTable.expiresAt, new Date()),
        ),
      );

    if (!result || result.length === 0) {
      throw new Error("Invalid or expired refresh token");
    }

    const session = result[0]!;

    // 3. issue a fresh short-lived access token
    const accessToken = JWT.sign(
      { id: session.userId },
      env.JWT_SECRET_ACCESS,
      { expiresIn: env.JWT_ACCESS_TOKEN_EXPIRY as JWT.SignOptions["expiresIn"] },
    );

    // 4. generate a new refresh token
    const newRefreshToken = crypto.randomBytes(64).toString("hex");
    const newRefreshTokenHash = generateRefreshTokenHash(newRefreshToken);

    // 5. rotate in place — old hash is replaced, session window extended
    await db
      .update(sessionsTable)
      .set({
        refreshTokenHash: newRefreshTokenHash,
        expiresAt: new Date(Date.now() + ONE_WEEK_MS),
      })
      .where(eq(sessionsTable.id, session.id));

    return { accessToken, refreshToken: newRefreshToken };
  }

  public async createUserWithGoogleAuth() { }
}

export default UserService;
