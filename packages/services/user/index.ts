import { db, eq } from "@repo/database";
import { credentialsTable, usersTable } from "@repo/database/schema";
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
  GetLoggedInUserOutputType,
} from "./model";
import {
  generateEmailVerificationToken,
  generatePasswordHash,
  generatePasswordResetToken,
  hashOpaqueToken,
  verifyPasswordHash,
} from "../utils/hash";
import { sendPasswordResetEmail, sendVerificationEmail } from "../email";
import { ONE_DAY_MS, ONE_HOUR_MS } from "../utils/time";
import SessionService from "../session";

const SIGNUP_SUCCESS_MESSAGE =
  "Account created successfully. Please check your inbox to verify your account.";

const INVALID_CREDENTIALS_MESSAGE = "Invalid email or password";

/**
 * User service class to handle user related operations
 */
class UserService {

  constructor(private readonly sessionService: SessionService) {
  }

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

    const { accessToken, refreshToken } = await this.sessionService.createSession(existingUser.id);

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

    await db
      .update(credentialsTable)
      .set({
        passwordHash,
        passwordResetToken: null,
        passwordResetTokenExpiresAt: null,
      })
      .where(eq(credentialsTable.id, credentials.id));

    await this.sessionService.revokeAllSessions(credentials.userId);

    return { message: "Password reset successfully. You can sign in with your new password." };
  }

  public async createUserWithGoogleAuth() { }

  /**
   * Get the logged in user details
   * @param userId ID of the user
   * @returns {Promise<GetLoggedInUserOutputType>}
   */
  public async getLoggedInUser(userId: string): Promise<GetLoggedInUserOutputType> {
    const result = await db.select().from(usersTable).where(eq(usersTable.id, userId));

    if (!result || result.length === 0) {
      throw new Error("User not found");
    }

    const user = result[0]!;

    return {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      emailVerifiedAt: user.emailVerifiedAt,
      profileImageUrl: user.profileImageUrl,
    };
  }
}

export default UserService;
