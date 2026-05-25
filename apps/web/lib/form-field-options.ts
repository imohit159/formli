import { OPTION_FIELD_TYPES } from "./form-constants";

export type FieldOption = { label: string; value: string };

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

export function parseOptionsFromText(text: string): FieldOption[] {
  return text
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((label) => ({ label, value: slugifyOptionValue(label) }));
}

export function formatOptionsAsText(options?: FieldOption[]): string {
  return options?.map((option) => option.label).join(", ") ?? "";
}

export function fieldTypeUsesOptions(type: string): boolean {
  return (OPTION_FIELD_TYPES as readonly string[]).includes(type);
}

export function defaultOptionsForField(): FieldOption[] {
  return [
    { label: "Option 1", value: "option-1" },
    { label: "Option 2", value: "option-2" },
  ];
}
