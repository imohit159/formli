import { relations } from "drizzle-orm";
import { fieldsTable } from "../form/field";
import { formsTable } from "../form/form";
import { formAnalyticsEventsTable } from "../form/analytics";

export const fieldsRelations = relations(fieldsTable, ({ one, many }) => ({
  form: one(formsTable, {
    fields: [fieldsTable.formId],
    references: [formsTable.id],
  }),
  analyticsEvents: many(formAnalyticsEventsTable),
}));
