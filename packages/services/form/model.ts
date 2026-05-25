import { z } from "zod";
import {
  FORM_SLUG_MAX_LENGTH,
  FORM_STATUSES,
  FORM_TITLE_MAX_LENGTH,
  FORM_VISIBILITY_MODES,
} from "./constants";
import { formFieldsSchema } from "../field/model";
import {
  customThemeSchema,
  themeSummarySchema,
} from "../theme/model";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export {
  formFieldsSchema,
  formFieldDefinitionSchema,
  formFieldOptionSchema,
  type FormFieldDefinitionType,
} from "../field/model";

//* form slug and visibility schemas
export const formSlugSchema = z
  .string()
  .min(3, "Slug must be at least 3 characters")
  .max(FORM_SLUG_MAX_LENGTH)
  .regex(slugPattern, "Slug must be lowercase letters, numbers, and hyphens only");

export const formVisibilitySchema = z.enum(FORM_VISIBILITY_MODES);
export const formStatusSchema = z.enum(FORM_STATUSES);

export const formSettingsSchema = z
  .object({
    redirect_url: z.url().optional(),
    thank_you_message: z.string().max(500).optional(),
    show_progress_bar: z.boolean().optional(),
    submit_button_text: z.string().max(80).optional(),
  })
  .optional();

const formConfigBaseObject = z.object({
  themeId: z.uuid().nullable().optional(),
  customTheme: customThemeSchema.optional(),
  isMultiPage: z.boolean().optional(),
  oneResponsePerIp: z.boolean().optional(),
  settings: formSettingsSchema,
  startsAt: z.coerce.date().optional(),
  endsAt: z.coerce.date().optional(),
  maxResponses: z.number().int().positive().optional(),
  password: z.string().min(4).max(128).optional(),
});

const formConfigRefinement = (data: any, ctx: z.RefinementCtx) => {
  if (data.themeId && data.customTheme) {
    ctx.addIssue({
      code: "custom",
      message: "Use either themeId or customTheme, not both",
      path: ["customTheme"],
    });
  }
};


//* create form schemas
export const createFormInputSchema = formConfigBaseObject
  .extend({
    title: z.string().min(1, "Title is required").max(FORM_TITLE_MAX_LENGTH),
    description: z.string().max(2000).optional(),
    slug: formSlugSchema.optional(),
    visibility: formVisibilitySchema.default("unlisted"),
    fields: formFieldsSchema.default([]),
  })
  .superRefine(formConfigRefinement);

export type CreateFormInputType = z.infer<typeof createFormInputSchema>;

export const createFormOutputSchema = z.object({
  id: z.uuid(),
});

export type CreateFormOutputType = z.infer<typeof createFormOutputSchema>;

//* list forms schemas
export const listFormsInputSchema = z
  .object({
    status: formStatusSchema.optional(),
    includeArchived: z.boolean().default(false),
  })
  .optional();

export type ListFormsInputType = z.infer<typeof listFormsInputSchema>;

export const formSummarySchema = z.object({
  id: z.uuid(),
  title: z.string(),
  description: z.string().nullable(),
  slug: z.string(),
  visibility: formVisibilitySchema,
  status: formStatusSchema,
  fieldCount: z.number().int(),
  themeId: z.uuid().nullable(),
  usesCustomTheme: z.boolean(),
  isMultiPage: z.boolean(),
  oneResponsePerIp: z.boolean(),
  startsAt: z.coerce.date().nullable(),
  endsAt: z.coerce.date().nullable(),
  maxResponses: z.number().int().nullable(),
  hasPassword: z.boolean(),
  publishedAt: z.coerce.date().nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date().nullable(),
});

export type FormSummaryType = z.infer<typeof formSummarySchema>;

export const listFormsOutputSchema = z.object({
  forms: z.array(formSummarySchema),
});

export type ListFormsOutputType = z.infer<typeof listFormsOutputSchema>;

//* get form by id schemas
export const getFormByIdInputSchema = z.object({
  formId: z.uuid(),
});

export type GetFormByIdInputType = z.infer<typeof getFormByIdInputSchema>;

export const formDetailSchema = formSummarySchema.extend({
  fields: formFieldsSchema,
  settings: formSettingsSchema,
  theme: themeSummarySchema.nullable(),
});

export type FormDetailType = z.infer<typeof formDetailSchema>;

export const getFormByIdOutputSchema = formDetailSchema;

export type GetFormByIdOutputType = z.infer<typeof getFormByIdOutputSchema>;

//* update form schemas
export const updateFormInputSchema = formConfigBaseObject
  .extend({
    formId: z.uuid(),
    title: z.string().min(1).max(FORM_TITLE_MAX_LENGTH).optional(),
    description: z.string().max(2000).nullable().optional(),
    slug: formSlugSchema.optional(),
    visibility: formVisibilitySchema.optional(),
    fields: formFieldsSchema.optional(),
    password: z.string().min(4).max(128).nullable().optional(),
  })
  .superRefine(formConfigRefinement);

export type UpdateFormInputType = z.infer<typeof updateFormInputSchema>;

export const updateFormOutputSchema = z.object({
  id: z.uuid(),
});

export type UpdateFormOutputType = z.infer<typeof updateFormOutputSchema>;

//* form mutation schemas (publish, unpublish, archive, delete, duplicate)
export const formIdInputSchema = z.object({
  formId: z.uuid(),
});

export type FormIdInputType = z.infer<typeof formIdInputSchema>;

export const formMutationOutputSchema = z.object({
  id: z.uuid(),
  status: formStatusSchema,
});

export type FormMutationOutputType = z.infer<typeof formMutationOutputSchema>;

export const deleteFormOutputSchema = z.object({
  deleted: z.literal(true),
});

export type DeleteFormOutputType = z.infer<typeof deleteFormOutputSchema>;

export const duplicateFormOutputSchema = z.object({
  id: z.uuid(),
});

export type DuplicateFormOutputType = z.infer<typeof duplicateFormOutputSchema>;
