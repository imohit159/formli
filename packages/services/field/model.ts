import { z } from "zod";
import { FORM_FIELD_TYPES } from "./constants";

//* form field option schemas
export const formFieldOptionSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

//* form field validation schemas
export const formFieldValidationSchema = z
  .object({
    min: z.number().optional(),
    max: z.number().optional(),
    pattern: z.string().optional(),
    min_length: z.number().optional(),
    max_length: z.number().optional(),
    max_rating: z.number().optional(),
    min_date: z.string().optional(),
    max_date: z.string().optional(),
  })
  .optional();

//* form field definition schemas
export const formFieldDefinitionSchema = z.object({
  id: z.uuid(),
  type: z.enum(FORM_FIELD_TYPES),
  label: z.string().min(1, "Field label is required"),
  placeholder: z.string().optional(),
  required: z.boolean().default(false),
  order: z.number().nonnegative().multipleOf(0.01),
  pageNumber: z.number().int().positive().default(1),
  options: z.array(formFieldOptionSchema).optional(),
  validation: formFieldValidationSchema,
});

export type FormFieldDefinitionType = z.infer<typeof formFieldDefinitionSchema>;

export const formFieldsSchema = z.array(formFieldDefinitionSchema);

/** @deprecated Use formFieldDefinitionSchema */
export const formFieldSchema = formFieldDefinitionSchema;
/** @deprecated Use FormFieldDefinitionType */
export type FormFieldDefinition = FormFieldDefinitionType;
/** @deprecated Use formFieldOptionSchema */
export const fieldOptionSchema = formFieldOptionSchema;
