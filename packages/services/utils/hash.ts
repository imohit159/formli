import { createHmac } from "node:crypto";
import argon2 from "argon2";
import { env } from "../env";


// password hash and verify
export async function generatePasswordHash(salt: string, password: string) {
    return await argon2.hash(password + salt);
}

export async function verifyPasswordHash(hash: string, salt: string, password: string) {
    return await argon2.verify(hash, password + salt);
}


// refresh token hash
export function generateRefreshTokenHash(refreshToken: string) {
    return createHmac("sha256", env.JWT_SECRET_REFRESH)
        .update(refreshToken)
        .digest("hex");
}