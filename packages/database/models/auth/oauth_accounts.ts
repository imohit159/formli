import { pgTable, uuid, varchar, timestamp, text, uniqueIndex } from "drizzle-orm/pg-core";
import { usersTable } from "./user";

export const oauthAccountsTable = pgTable(
    "oauth_accounts",
    {
        id: uuid("id").primaryKey().defaultRandom(),

        userId: uuid("user_id")
            .notNull()
            .references(() => usersTable.id, { onDelete: "cascade" }),

        provider: varchar("provider", { length: 50 }).notNull(),
        providerAccountId: text("provider_account_id").notNull(),

        createdAt: timestamp("created_at").defaultNow().notNull(),
    },
    (table) => [
        uniqueIndex("provider_account_unique").on(table.provider, table.providerAccountId),
    ]
);

export type SelectOauthAccount = typeof oauthAccountsTable.$inferSelect;
export type InsertOauthAccount = typeof oauthAccountsTable.$inferInsert;