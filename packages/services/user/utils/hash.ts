import { createHmac, randomBytes } from "node:crypto";
import argon2 from "argon2";
import { env } from "../../env";


// password hash and verify
export async function generatePasswordHash(password: string) {
    return await argon2.hash(password);
}

export async function verifyPasswordHash(hash: string, password: string) {
    return await argon2.verify(hash, password);
}


// refresh token hash
export function generateRefreshTokenHash(refreshToken: string) {
    return createHmac("sha256", env.JWT_SECRET_REFRESH)
        .update(refreshToken)
        .digest("hex");
}

// email verification / password reset token hash (store hash in DB, send raw token in email)
export function hashOpaqueToken(token: string) {
    return createHmac("sha256", env.JWT_SECRET_REFRESH)
        .update(token)
        .digest("hex");
}


// email verification token
export function generateEmailVerificationToken() {
    return randomBytes(32).toString("hex");
}

// password reset token
export function generatePasswordResetToken() {
    return randomBytes(32).toString("hex");
}