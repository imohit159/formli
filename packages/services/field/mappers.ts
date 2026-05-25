import type { FieldValidationJson } from "@repo/database/schema";
import type { FormFieldType } from "./constants";

export type ApiFieldOption = { label: string; value: string };

export type ApiFieldValidation = {
  min?: number;
  max?: number;
  pattern?: string;
  min_length?: number;
  max_length?: number;
  max_rating?: number;
  min_date?: string;
  max_date?: string;
};

export function slugifyOptionValue(label: string): string {
  const base = label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return base || "option";
}

export function normalizeFieldOptions(
  options?: ApiFieldOption[] | string[],
): ApiFieldOption[] | undefined {
  if (!options?.length) {
    return undefined;
  }
  if (typeof options[0] === "string") {
    return (options as string[]).map((label) => ({
      label,
      value: slugifyOptionValue(label),
    }));
  }
  return options as ApiFieldOption[];
}

export function toDbFieldValidation(
  validation?: ApiFieldValidation,
  fieldType?: FormFieldType,
): FieldValidationJson | null {
  if (!validation) {
    return null;
  }

  const isText =
    fieldType === "short_text" || fieldType === "long_text" || fieldType === "email";

  return {
    ...(validation.min != null && isText ? { min_length: validation.min } : {}),
    ...(validation.max != null && isText ? { max_length: validation.max } : {}),
    ...(validation.min != null && !isText ? { min: validation.min } : {}),
    ...(validation.max != null && !isText ? { max: validation.max } : {}),
    ...(validation.pattern ? { regex: validation.pattern, pattern: validation.pattern } : {}),
    ...(validation.min_length != null ? { min_length: validation.min_length } : {}),
    ...(validation.max_length != null ? { max_length: validation.max_length } : {}),
    ...(validation.max_rating != null ? { max_rating: validation.max_rating } : {}),
    ...(validation.min_date ? { min_date: validation.min_date } : {}),
    ...(validation.max_date ? { max_date: validation.max_date } : {}),
  };
}

export function fromDbFieldValidation(
  validation: FieldValidationJson | null,
): ApiFieldValidation | undefined {
  if (!validation) {
    return undefined;
  }

  return {
    min: validation.min ?? validation.min_length,
    max: validation.max ?? validation.max_length,
    pattern: validation.pattern ?? validation.regex,
    min_length: validation.min_length,
    max_length: validation.max_length,
    max_rating: validation.max_rating,
    min_date: validation.min_date,
    max_date: validation.max_date,
  };
}
