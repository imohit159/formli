import {
  boolean,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { usersTable } from "../auth/user";
import { formStatusEnum, formVisibilityEnum } from "./enums";
import { themesTable } from "./theme";

export type FormSettingsJson = {
  redirect_url?: string;
  thank_you_message?: string;
  show_progress_bar?: boolean;
  submit_button_text?: string;
};

export const formsTable = pgTable(
  "forms",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    userId: uuid("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),

    title: text("title").notNull(),
    slug: text("slug").notNull(),
    description: text("description"),

    status: formStatusEnum("status").notNull().default("draft"),
    visibility: formVisibilityEnum("visibility").notNull().default("unlisted"),

    themeId: uuid("theme_id").references(() => themesTable.id, { onDelete: "set null" }),

    isMultiPage: boolean("is_multi_page").notNull().default(false),
    oneResponsePerIp: boolean("one_response_per_ip").notNull().default(false),

    passwordHash: text("password_hash"),

    startsAt: timestamp("starts_at"),
    endsAt: timestamp("ends_at"),
    maxResponses: integer("max_responses"),

    settings: jsonb("settings").$type<FormSettingsJson>(),

    publishedAt: timestamp("published_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [uniqueIndex("forms_user_slug_unique").on(table.userId, table.slug)],
);

export type SelectForm = typeof formsTable.$inferSelect;
export type InsertForm = typeof formsTable.$inferInsert;
