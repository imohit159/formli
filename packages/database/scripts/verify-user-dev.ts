import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { eq } from "drizzle-orm";
import { usersTable } from "../schema";

const email = process.argv[2];
if (!email) {
  console.error("Usage: verify-user-dev.ts <email>");
  process.exit(1);
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

async function main() {
  const result = await db
    .update(usersTable)
    .set({
      emailVerifiedAt: new Date(),
      emailVerificationToken: null,
      emailVerificationTokenExpiresAt: null,
    })
    .where(eq(usersTable.email, email as string))
    .returning({ id: usersTable.id });

  if (!result.length) {
    console.error("No user found for", email);
    process.exit(1);
  }
  console.log("Verified user", result[0]!.id);
  await pool.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
