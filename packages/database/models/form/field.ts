import {
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { fieldTypeEnum } from "./enums";
import { formsTable } from "./form";

export type FieldOptionJson = {
  label: string;
  value: string;
};

export type FieldValidationJson = {
  min_length?: number;
  max_length?: number;
  regex?: string;
  min?: number;
  max?: number;
  max_rating?: number;
  min_date?: string;
  max_date?: string;
  pattern?: string;
};

export const fieldsTable = pgTable(
  "fields",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    formId: uuid("form_id")
      .notNull()
      .references(() => formsTable.id, { onDelete: "cascade" }),

    type: fieldTypeEnum("type").notNull(),
    label: text("label").notNull(),
    placeholder: text("placeholder"),
    required: boolean("required").notNull().default(false),

    orderIndex: numeric("order_index", { precision: 10, scale: 2 }).notNull().default("0"),
    pageNumber: integer("page_number").notNull().default(1),

    options: jsonb("options").$type<FieldOptionJson[]>(),
    validation: jsonb("validation").$type<FieldValidationJson>(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),
  },
  (table) => [
    index("fields_form_id_idx").on(table.formId),
    uniqueIndex("fields_form_id_page_order_unique").on(
      table.formId,
      table.pageNumber,
      table.orderIndex,
    ),
  ],
);

export type SelectField = typeof fieldsTable.$inferSelect;
export type InsertField = typeof fieldsTable.$inferInsert;