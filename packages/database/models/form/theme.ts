import { boolean, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { usersTable } from "../auth/user";
import { themeCategoryEnum, themePatternEnum, themeTypeEnum } from "./enums";

export const themesTable = pgTable("themes", {
  id: uuid("id").primaryKey().defaultRandom(),

  /** null for presets, owner id for custom themes */
  userId: uuid("user_id").references(() => usersTable.id, { onDelete: "cascade" }),

  type: themeTypeEnum("type").notNull(),

  name: text("name").notNull(),
  category: themeCategoryEnum("category").notNull(),
  isPublic: boolean("is_public").notNull().default(true),

  bgColor: text("bg_color").notNull(),
  primaryColor: text("primary_color").notNull(),
  textColor: text("text_color").notNull(),
  borderColor: text("border_color").notNull(),

  fontFamily: text("font_family").notNull().default("Inter"),

  inputBgColor: text("input_bg_color").notNull(),
  inputTextColor: text("input_text_color").notNull(),
  borderRadius: text("border_radius").notNull().default("8px"),

  pattern: themePatternEnum("pattern").notNull().default("none"),
  coverImageUrl: text("cover_image_url"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type SelectTheme = typeof themesTable.$inferSelect;
export type InsertTheme = typeof themesTable.$inferInsert;
