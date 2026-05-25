import { FORM_SLUG_MAX_LENGTH } from "../constants";

export function slugifyTitle(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  if (!base) {
    return "form";
  }

  return base.slice(0, FORM_SLUG_MAX_LENGTH);
}

export function appendSlugSuffix(slug: string, suffix: number): string {
  const suffixText = `-${suffix}`;
  const maxBaseLength = FORM_SLUG_MAX_LENGTH - suffixText.length;
  const trimmedBase = slug.slice(0, Math.max(1, maxBaseLength)).replace(/-$/, "");
  return `${trimmedBase}${suffixText}`;
}
