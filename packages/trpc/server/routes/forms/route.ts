import { formAnalyticsService, formService, themeService } from "../../services";
import {
  getFormAnalyticsSummaryInputSchema,
  getFormAnalyticsSummaryOutputSchema,
  recordFormAnalyticsEventInputSchema,
  recordFormAnalyticsEventOutputSchema,
} from "@repo/services/analytics/model";
import {
  createFormInputSchema,
  createFormOutputSchema,
  deleteFormOutputSchema,
  duplicateFormOutputSchema,
  formIdInputSchema,
  formMutationOutputSchema,
  getFormByIdInputSchema,
  getFormByIdOutputSchema,
  listFormsInputSchema,
  listFormsOutputSchema,
  updateFormInputSchema,
  updateFormOutputSchema,
} from "@repo/services/form/model";
import { listThemesOutputSchema } from "@repo/services/theme/model";
import { ONE_MINUTE_MS } from "@repo/services/utils/time";
import { zodUndefinedModel } from "../../schema";
import { protectedProcedure, rateLimitedProcedure, router } from "../../trpc";
import { generatePath } from "../../utils/path-generator";

const TAGS = ["Forms"];
const getPath = generatePath("/forms");

export const formsRouter = router({
  listThemes: protectedProcedure
    .meta({ openapi: { method: "GET", path: getPath("/themes"), tags: TAGS } })
    .input(zodUndefinedModel)
    .output(listThemesOutputSchema)
    .query(async ({ ctx }) => {
      const themes = await themeService.listThemesForUser(ctx.userId!);
      return { themes };
    }),

  create: protectedProcedure
    .meta({ openapi: { method: "POST", path: getPath("/"), tags: TAGS } })
    .input(createFormInputSchema)
    .output(createFormOutputSchema)
    .mutation(async ({ ctx, input }) => {
      return await formService.createForm(ctx.userId!, input);
    }),

  list: protectedProcedure
    .meta({ openapi: { method: "GET", path: getPath("/"), tags: TAGS } })
    .input(listFormsInputSchema)
    .output(listFormsOutputSchema)
    .query(async ({ ctx, input }) => {
      return await formService.listForms(ctx.userId!, input ?? undefined);
    }),

  getById: protectedProcedure
    .meta({ openapi: { method: "GET", path: getPath("/{formId}"), tags: TAGS } })
    .input(getFormByIdInputSchema)
    .output(getFormByIdOutputSchema)
    .query(async ({ ctx, input }) => {
      return await formService.getFormById(ctx.userId!, input.formId);
    }),

  update: protectedProcedure
    .meta({ openapi: { method: "PATCH", path: getPath("/{formId}"), tags: TAGS } })
    .input(updateFormInputSchema)
    .output(updateFormOutputSchema)
    .mutation(async ({ ctx, input }) => {
      return await formService.updateForm(ctx.userId!, input);
    }),

  delete: protectedProcedure
    .meta({ openapi: { method: "DELETE", path: getPath("/{formId}"), tags: TAGS } })
    .input(formIdInputSchema)
    .output(deleteFormOutputSchema)
    .mutation(async ({ ctx, input }) => {
      return await formService.deleteForm(ctx.userId!, input.formId);
    }),

  publish: protectedProcedure
    .meta({ openapi: { method: "POST", path: getPath("/{formId}/publish"), tags: TAGS } })
    .input(formIdInputSchema)
    .output(formMutationOutputSchema)
    .mutation(async ({ ctx, input }) => {
      return await formService.publishForm(ctx.userId!, input.formId);
    }),

  unpublish: protectedProcedure
    .meta({ openapi: { method: "POST", path: getPath("/{formId}/unpublish"), tags: TAGS } })
    .input(formIdInputSchema)
    .output(formMutationOutputSchema)
    .mutation(async ({ ctx, input }) => {
      return await formService.unpublishForm(ctx.userId!, input.formId);
    }),

  archive: protectedProcedure
    .meta({ openapi: { method: "POST", path: getPath("/{formId}/archive"), tags: TAGS } })
    .input(formIdInputSchema)
    .output(formMutationOutputSchema)
    .mutation(async ({ ctx, input }) => {
      return await formService.archiveForm(ctx.userId!, input.formId);
    }),

  duplicate: protectedProcedure
    .meta({ openapi: { method: "POST", path: getPath("/{formId}/duplicate"), tags: TAGS } })
    .input(formIdInputSchema)
    .output(duplicateFormOutputSchema)
    .mutation(async ({ ctx, input }) => {
      return await formService.duplicateForm(ctx.userId!, input.formId);
    }),

  recordAnalyticsEvent: rateLimitedProcedure({
    keyPrefix: "formAnalytics",
    limit: 120,
    windowMs: ONE_MINUTE_MS,
  })
    .meta({
      openapi: { method: "POST", path: getPath("/analytics/events"), tags: TAGS },
    })
    .input(recordFormAnalyticsEventInputSchema)
    .output(recordFormAnalyticsEventOutputSchema)
    .mutation(async ({ ctx, input }) => {
      return await formAnalyticsService.recordFormAnalyticsEvent(input, {
        ipAddress: ctx.ip,
      });
    }),

  getAnalyticsSummary: protectedProcedure
    .meta({
      openapi: { method: "GET", path: getPath("/{formId}/analytics/summary"), tags: TAGS },
    })
    .input(getFormAnalyticsSummaryInputSchema)
    .output(getFormAnalyticsSummaryOutputSchema)
    .query(async ({ ctx, input }) => {
      return await formAnalyticsService.getFormAnalyticsSummaryByUserId(
        ctx.userId!,
        input.formId,
      );
    }),
});
