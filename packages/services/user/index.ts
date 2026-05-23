import crypto, { createHmac } from "node:crypto";
import { db, eq } from "@repo/database";
import { usersTable } from "@repo/database/schema";
import { env } from "../env";
import { googleOAuth2Client } from "../clients/google-oauth";
import {
  createUserWithEmailAndPasswordInputSchema,
  CreateUserWithEmailAndPasswordInputSchema,
  GetAuthenticationMethodOutputSchema,
  loginUserWithEmailAndPasswordInputSchema,
  LoginUserWithEmailAndPasswordInputSchema,
  GenerateUserTokenPayload,
  generateUserTokenPayload
} from "./model";
import * as JWT from "jsonwebtoken";

class UserService {
  public async getAuthenticationMethods(): Promise<
    ReadonlyArray<GetAuthenticationMethodOutputSchema>
  > {
    const supportedAuthenticationProviders: GetAuthenticationMethodOutputSchema[] = [];

    // Email & Password is always supported
    supportedAuthenticationProviders.push({
      provider: "EMAIL AND PASSWORD",
      displayName: "Email",
      displayText: "Signin with Email",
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

  private async generateUserToken(payload: GenerateUserTokenPayload) {
    const { id } = await generateUserTokenPayload.parseAsync(payload);
    const token = JWT.sign({ id }, env.JWT_SECRET);
    return { token };
  }
  private async getUserByEmail(email: string) {
    const result = await db.select().from(usersTable).where(eq(usersTable.email, email));
    if (!result || result.length === 0) return null;
    return result[0];
  }

  public async createUserWithEmailAndPassword(payload: CreateUserWithEmailAndPasswordInputSchema) {
    const { fullName, email, password } =
      await createUserWithEmailAndPasswordInputSchema.parseAsync(payload);

    //check if user already exists or not -> creat a private helper method in the service
    const existingUser = await this.getUserByEmail(email);
    if (existingUser) {
      throw new Error(`User with this email ${email} already exists`);
    }

    // create salt and hash password
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = createHmac("sha256", salt).update(password).digest("hex");

    //insert into the database
    const userInsertsResult = await db
      .insert(usersTable)
      .values({
        fullName,
        email,
        passwordHash: hash,
        salt,
      })
      .returning({
        id: usersTable.id,
      });

    if (!userInsertsResult || userInsertsResult.length === 0 || !userInsertsResult[0]?.id) {
      throw new Error("Failed to create the user");
    }

    const userId = userInsertsResult[0].id;
    const { token } = await this.generateUserToken({ id: userId });

    return { id: userId, token };
  }

  public async loginUserWithEmailAndPassword(payload: LoginUserWithEmailAndPasswordInputSchema) {
    const { email, password } = await loginUserWithEmailAndPasswordInputSchema.parseAsync(payload);

    const user = await this.getUserByEmail(email);
    if (!user) {
      throw new Error("Invalid email or password");
    }

    if (!user.salt || !user.passwordHash) {
      throw new Error("User does not have a password set");
    }

    const hash = createHmac("sha256", user.salt).update(password).digest("hex");

    if (hash !== user.passwordHash) {
      throw new Error("Invalid email or password");
    }

    return { id: user.id };
  }

  public async createUserWithGoogleAuth() { }
}

export default UserService;
