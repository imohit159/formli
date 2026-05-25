import {
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { formAnalyticsEventTypeEnum } from "./enums";
import { fieldsTable } from "./field";
import { formsTable } from "./form";

export type FormAnalyticsMetadataJson = {
  country?: string;
  browser?: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  [key: string]: string | undefined;
};

export const formAnalyticsEventsTable = pgTable(
  "form_analytics_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    formId: uuid("form_id")
      .notNull()
      .references(() => formsTable.id, { onDelete: "cascade" }),

    eventType: formAnalyticsEventTypeEnum("event_type").notNull(),

    fieldId: uuid("field_id").references(() => fieldsTable.id, { onDelete: "set null" }),

    sessionId: text("session_id").notNull(),
    ipAddress: text("ip_address").notNull(),

    metadata: jsonb("metadata").$type<FormAnalyticsMetadataJson>(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("form_analytics_events_form_id_idx").on(table.formId),
    index("form_analytics_events_form_session_idx").on(table.formId, table.sessionId),
    index("form_analytics_events_form_visitor_idx").on(
      table.formId,
      table.ipAddress,
      table.sessionId,
    ),
    index("form_analytics_events_form_type_created_idx").on(
      table.formId,
      table.eventType,
      table.createdAt,
    ),
  ],
);

export const formAnalyticsSummaryTable = pgTable(
  "form_analytics_summary",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    formId: uuid("form_id")
      .notNull()
      .references(() => formsTable.id, { onDelete: "cascade" }),

    totalViews: integer("total_views").notNull().default(0),
    uniqueViews: integer("unique_views").notNull().default(0),
    totalStarts: integer("total_starts").notNull().default(0),
    totalSubmissions: integer("total_submissions").notNull().default(0),
    avgDurationSeconds: integer("avg_duration_seconds").notNull().default(0),

    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [uniqueIndex("form_analytics_summary_form_id_unique").on(table.formId)],
);

export type FormAnalyticsEvent = typeof formAnalyticsEventsTable.$inferSelect;
export type NewFormAnalyticsEvent = typeof formAnalyticsEventsTable.$inferInsert;
export type FormAnalyticsSummary = typeof formAnalyticsSummaryTable.$inferSelect;
