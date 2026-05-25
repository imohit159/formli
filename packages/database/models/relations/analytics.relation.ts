import { relations } from "drizzle-orm";
import { formAnalyticsEventsTable, formAnalyticsSummaryTable } from "../form/analytics";
import { formsTable } from "../form/form";
import { fieldsTable } from "../form/field";

export const formAnalyticsEventsRelations = relations(formAnalyticsEventsTable, ({ one }) => ({
  form: one(formsTable, {
    fields: [formAnalyticsEventsTable.formId],
    references: [formsTable.id],
  }),
  field: one(fieldsTable, {
    fields: [formAnalyticsEventsTable.fieldId],
    references: [fieldsTable.id],
  }),
}));

export const formAnalyticsSummaryRelations = relations(formAnalyticsSummaryTable, ({ one }) => ({
  form: one(formsTable, {
    fields: [formAnalyticsSummaryTable.formId],
    references: [formsTable.id],
  }),
}));
