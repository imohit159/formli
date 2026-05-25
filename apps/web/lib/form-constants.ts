/** Matches DB/API enum values — lowercase snake_case */
export const FORM_STATUSES = ["draft", "published", "archived"] as const;
export type FormStatus = (typeof FORM_STATUSES)[number];

export const FORM_VISIBILITY_MODES = ["public", "unlisted"] as const;
export type FormVisibilityMode = (typeof FORM_VISIBILITY_MODES)[number];

export const FORM_FIELD_TYPES = [
  "short_text",
  "long_text",
  "email",
  "number",
  "single_select",
  "multi_select",
  "checkbox",
  "rating",
  "date",
  "yes_no",
  "select",
  "multiple_choice",
  "ranking",
] as const;
export type FormFieldType = (typeof FORM_FIELD_TYPES)[number];

export const OPTION_FIELD_TYPES = [
  "single_select",
  "multi_select",
  "select",
  "multiple_choice",
  "ranking",
] as const;
