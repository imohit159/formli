import crypto, { createHmac } from "node:crypto";
import { db, eq } from "@repo/database";
import { credentialsTable, sessionsTable, usersTable } from "@repo/database/schema";
import { env } from "../env";
import { googleOAuth2Client } from "../clients/google-oauth";
import {
  GetAuthenticationMethodOutputType,
  GenerateUserTokenPayload,
  generateUserTokenPayload,
  CreateUserWithEmailAndPasswordInputType,
  SignInUserWithEmailAndPasswordInputType,
  createUserWithEmailAndPasswordInputSchema,
  signInUserWithEmailAndPasswordInputSchema
} from "./model";
import * as JWT from "jsonwebtoken";
import { generatePasswordHash, generateRefreshTokenHash, verifyPasswordHash } from "../utils/hash";



const ONE_MINUTE = 60;
const ONE_HOUR = 60 * ONE_MINUTE;
const ONE_DAY = 24 * ONE_HOUR;
const ONE_WEEK = 7 * ONE_DAY;
const ONE_MONTH = 30 * ONE_DAY;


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

    // 3. insert user into the users table
    const userId = await db.transaction(async (tx) => {
      const [user] = await tx
        .insert(usersTable)
        .values({ fullName, email })
        .returning({ id: usersTable.id });

      if (!user) throw new Error("Failed to create user");

      await tx.insert(credentialsTable).values({
        userId: user.id,
        passwordHash: hash,
        salt,
      });

      return user.id;
    });

    const { accessToken, refreshToken } = await this.createSession(userId);

    return { id: userId, accessToken, refreshToken };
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

    // 2. check user has credentials — might be an OAuth only user
    const credentials = await this.getUserCredentialsById(existingUser.id);
    if (!credentials) {
      throw new Error("Invalid authentication method, try OAuth");
    }

    const isValidPassword = await verifyPasswordHash(credentials.passwordHash, credentials.salt, password);
    if (!isValidPassword) {
      throw new Error("Invalid Email or password");
    }

    const { accessToken, refreshToken } = await this.createSession(existingUser.id);

    return { id: existingUser.id, accessToken, refreshToken };
  }

  public async sendVerificationEmail() { }
  public async createUserWithGoogleAuth() { }
}

export default UserService;
