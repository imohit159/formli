import { createHmac } from "node:crypto";

export async function generateHash(salt: string, password: string) {
    const hash = createHmac("sha256", salt).update(password).digest("hex");
    return hash;
}