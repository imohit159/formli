import crypto from "node:crypto";
import { db, eq } from "@repo/database";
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
  verifyPasswordHash,
} from "../utils/hash";
import { sendPasswordResetEmail, sendVerificationEmail } from "../email";



const ONE_MINUTE = 60;
const ONE_HOUR = 60 * ONE_MINUTE;
const ONE_DAY = 24 * ONE_HOUR;
const ONE_WEEK = 7 * ONE_DAY;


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
      expiresAt: new Date(Date.now() + ONE_WEEK), // 7 days
    });

    return { accessToken, refreshToken };
  }


  /**
   * Create a new user with email and password
   * @param payload Payload containing user information
   * @returns {Promise<{ id: string; accessToken: string; refreshToken: string }>}
   */
  public async createUserWithEmailAndPassword(payload: CreateUserWithEmailAndPasswordInputType) {
    const { fullName, email, password } = payload;

    // 1. check if user already exists or not -> creat a private helper method in the service
    const existingUser = await this.getUserByEmail(email);
    if (existingUser) {
      throw new Error(`User with this email ${email} already exists`);
    }

    // 2. create salt and hash password
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = await generatePasswordHash(salt, password);

    // 3. generate email verification token + expiry
    const emailVerificationToken = generateEmailVerificationToken();
    const emailVerificationTokenExpiresAt = new Date(Date.now() + ONE_DAY); // 1 day

    // 4. insert user into the users table
    const { userId, userEmail } = await db.transaction(async (tx) => {
      const [user] = await tx
        .insert(usersTable)
        .values({
          fullName, email,
          emailVerificationToken,
          emailVerificationTokenExpiresAt,
        })
        .returning({ id: usersTable.id, email: usersTable.email });

      if (!user) throw new Error("Failed to create user");

      const [credentials] = await tx.insert(credentialsTable).values({
        userId: user.id,
        passwordHash: hash,
        salt,
      }).returning({ id: credentialsTable.id });

      if (!credentials) throw new Error("Failed to create credentials");

      return { userId: user.id, userEmail: user.email };
    });

    // 5. send verification email — outside transaction, non-critical
    await sendVerificationEmail({ email: userEmail, token: emailVerificationToken });

    return { id: userId, };
  }


  /**
   * Sign in user with email and password
   * @param payload Payload containing user information
   * @returns {Promise<{ id: string; accessToken: string; refreshToken: string }>}
   */
  public async signInUserWithEmailAndPassword(payload: SignInUserWithEmailAndPasswordInputType) {
    const { email, password } = payload;

    // 1. check user exists or not 
    const existingUser = await this.getUserByEmail(email);
    if (!existingUser) {
      throw new Error("Invalid email or password");
    }
    // 2. check email is verified or not
    if (!existingUser.emailVerifiedAt) {
      throw new Error("Please verify your email before signing in");
    }
    // 3. check user has credentials — might be an OAuth only user
    const credentials = await this.getUserCredentialsById(existingUser.id);
    if (!credentials) {
      throw new Error("Invalid authentication method, try OAuth");
    }
    // 4. verify password
    const isValidPassword = await verifyPasswordHash(credentials.passwordHash, credentials.salt, password);
    if (!isValidPassword) {
      throw new Error("Invalid Email or password");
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
      .where(eq(usersTable.emailVerificationToken, token));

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
    const successMessage =
      "If an account with this email exists and is not verified, we've sent a new verification link.";

    const user = await this.getUserByEmail(email);
    if (!user) {
      return { message: successMessage };
    }

    if (user.emailVerifiedAt) {
      throw new Error("This email is already verified. You can sign in.");
    }

    const credentials = await this.getUserCredentialsById(user.id);
    if (!credentials) {
      return { message: successMessage };
    }

    const emailVerificationToken = generateEmailVerificationToken();
    const emailVerificationTokenExpiresAt = new Date(Date.now() + ONE_DAY);

    await db
      .update(usersTable)
      .set({
        emailVerificationToken,
        emailVerificationTokenExpiresAt,
      })
      .where(eq(usersTable.id, user.id));

    await sendVerificationEmail({ email: user.email, token: emailVerificationToken });

    return { message: successMessage };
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

    const passwordResetToken = generatePasswordResetToken();
    const passwordResetTokenExpiresAt = new Date(Date.now() + ONE_HOUR);

    await db
      .update(credentialsTable)
      .set({
        passwordResetToken,
        passwordResetTokenExpiresAt,
      })
      .where(eq(credentialsTable.userId, user.id));

    await sendPasswordResetEmail({ email: user.email, token: passwordResetToken });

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
      .where(eq(credentialsTable.passwordResetToken, token));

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

    const salt = crypto.randomBytes(16).toString("hex");
    const passwordHash = await generatePasswordHash(salt, password);

    await db.transaction(async (tx) => {
      await tx
        .update(credentialsTable)
        .set({
          passwordHash,
          salt,
          passwordResetToken: null,
          passwordResetTokenExpiresAt: null,
        })
        .where(eq(credentialsTable.id, credentials.id));

      await tx.delete(sessionsTable).where(eq(sessionsTable.userId, credentials.userId));
    });

    return { message: "Password reset successfully. You can sign in with your new password." };
  }

  public async createUserWithGoogleAuth() { }
}

export default UserService;
