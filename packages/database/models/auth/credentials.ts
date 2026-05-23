import { pgTable, uuid, timestamp, text } from "drizzle-orm/pg-core";
import { usersTable } from "./user";

export const credentialsTable = pgTable("credentials", {
    id: uuid("id").primaryKey().defaultRandom(),

    userId: uuid("user_id")
        .notNull()
        .unique()
        .references(() => usersTable.id, { onDelete: "cascade" }),

    passwordHash: text("password_hash").notNull(),
    salt: text("salt").notNull(),

    // password reset
    passwordResetToken: text("password_reset_token"),
    passwordResetTokenExpiresAt: timestamp("password_reset_token_expires_at"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),
});

export type SelectCredential = typeof credentialsTable.$inferSelect;
export type InsertCredential = typeof credentialsTable.$inferInsert;