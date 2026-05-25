import { z } from "zod";
import { FORM_ANALYTICS_EVENT_TYPES } from "./constants";

//* record form analytics event schemas
export const formAnalyticsMetadataSchema = z
  .object({
    country: z.string().optional(),
    browser: z.string().optional(),
    referrer: z.string().optional(),
    utm_source: z.string().optional(),
    utm_medium: z.string().optional(),
    utm_campaign: z.string().optional(),
  })
  .catchall(z.string().optional())
  .optional();

export const recordFormAnalyticsEventInputSchema = z.object({
  formId: z.uuid(),
  eventType: z.enum(FORM_ANALYTICS_EVENT_TYPES),
  sessionId: z.string().min(1).max(128),
  fieldId: z.uuid().optional(),
  metadata: formAnalyticsMetadataSchema,
});

export type RecordFormAnalyticsEventInputType = z.infer<
  typeof recordFormAnalyticsEventInputSchema
>;

export const recordFormAnalyticsEventOutputSchema = z.object({
  recorded: z.literal(true),
  isUniqueView: z.boolean().optional(),
});

export type RecordFormAnalyticsEventOutputType = z.infer<
  typeof recordFormAnalyticsEventOutputSchema
>;

//* get form analytics summary schemas
export const getFormAnalyticsSummaryInputSchema = z.object({
  formId: z.uuid(),
});

export type GetFormAnalyticsSummaryInputType = z.infer<
  typeof getFormAnalyticsSummaryInputSchema
>;

export const formAnalyticsSummarySchema = z.object({
  formId: z.uuid(),
  totalViews: z.number().int(),
  uniqueViews: z.number().int(),
  totalStarts: z.number().int(),
  totalSubmissions: z.number().int(),
  avgDurationSeconds: z.number().int(),
  updatedAt: z.coerce.date().nullable(),
});

export type FormAnalyticsSummaryType = z.infer<typeof formAnalyticsSummarySchema>;

export const getFormAnalyticsSummaryOutputSchema = formAnalyticsSummarySchema;

export type GetFormAnalyticsSummaryOutputType = z.infer<
  typeof getFormAnalyticsSummaryOutputSchema
>;

/** @deprecated Use recordFormAnalyticsEventInputSchema */
export const recordAnalyticsEventInputSchema = recordFormAnalyticsEventInputSchema;
/** @deprecated Use RecordFormAnalyticsEventInputType */
export type RecordAnalyticsEventInputType = RecordFormAnalyticsEventInputType;
/** @deprecated Use recordFormAnalyticsEventOutputSchema */
export const recordAnalyticsEventOutputSchema = recordFormAnalyticsEventOutputSchema;
/** @deprecated Use getFormAnalyticsSummaryInputSchema */
export const getAnalyticsSummaryInputSchema = getFormAnalyticsSummaryInputSchema;
/** @deprecated Use getFormAnalyticsSummaryOutputSchema */
export const getAnalyticsSummaryOutputSchema = getFormAnalyticsSummaryOutputSchema;
