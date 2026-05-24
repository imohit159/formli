import { pgTable, uuid, timestamp, text, type AnyPgColumn } from "drizzle-orm/pg-core";
import { usersTable } from "./user";


export const sessionsTable = pgTable("sessions", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
        .notNull()
        .references(() => usersTable.id, { onDelete: "cascade" }),
    refreshTokenHash: text("refresh_token_hash").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    revokedAt: timestamp("revoked_at"),
    replacedBy: uuid("replaced_by").references((): AnyPgColumn => sessionsTable.id),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type SelectSession = typeof sessionsTable.$inferSelect;
export type InsertSession = typeof sessionsTable.$inferInsert;