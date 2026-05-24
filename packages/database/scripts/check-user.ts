import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { eq } from "drizzle-orm";
import { usersTable, sessionsTable } from "../schema";

const email = process.argv[2] ?? "";
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

async function main() {
  const users = await db
    .select({ id: usersTable.id, emailVerifiedAt: usersTable.emailVerifiedAt })
    .from(usersTable)
    .where(eq(usersTable.email, email));

  console.log("user:", users);

  if (users[0]) {
    const sessions = await db
      .select({
        id: sessionsTable.id,
        revokedAt: sessionsTable.revokedAt,
        replacedBy: sessionsTable.replacedBy,
      })
      .from(sessionsTable)
      .where(eq(sessionsTable.userId, users[0].id));
    console.log(
      "sessions:",
      sessions.length,
      "active:",
      sessions.filter((s) => !s.revokedAt).length,
    );
  }

  await pool.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
