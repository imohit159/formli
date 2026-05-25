import { relations } from "drizzle-orm";
import { formsTable } from "../form/form";
import { themesTable } from "../form/theme";
import { fieldsTable } from "../form/field";
import { formAnalyticsEventsTable, formAnalyticsSummaryTable } from "../form/analytics";

export const formsRelations = relations(formsTable, ({ one, many }) => ({
  theme: one(themesTable, {
    fields: [formsTable.themeId],
    references: [themesTable.id],
  }),
  fields: many(fieldsTable),
  analyticsEvents: many(formAnalyticsEventsTable),
  analyticsSummary: one(formAnalyticsSummaryTable, {
    fields: [formsTable.id],
    references: [formAnalyticsSummaryTable.formId],
  }),
}));
