import { pgEnum } from "drizzle-orm/pg-core";

/** Shared API/DB enum values — lowercase snake_case everywhere */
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

export const THEME_TYPES = ["preset", "custom"] as const;
export type ThemeType = (typeof THEME_TYPES)[number];

export const THEME_PATTERNS = ["none", "grid", "dots", "noise", "waves", "stripes"] as const;
export type ThemePattern = (typeof THEME_PATTERNS)[number];

export const THEME_CATEGORIES = [
  "minimal",
  "anime",
  "gaming",
  "movies",
  "startup",
  "os",
  "community",
  "dark",
  "nature",
] as const;
export type ThemeCategory = (typeof THEME_CATEGORIES)[number];

export const FORM_ANALYTICS_EVENT_TYPES = ["view", "start", "submit", "drop_off"] as const;
export type FormAnalyticsEventType = (typeof FORM_ANALYTICS_EVENT_TYPES)[number];

export const formStatusEnum = pgEnum("form_status", FORM_STATUSES);

export const formVisibilityEnum = pgEnum("form_visibility", FORM_VISIBILITY_MODES);

export const fieldTypeEnum = pgEnum("field_type", FORM_FIELD_TYPES);

export const themeTypeEnum = pgEnum("theme_type", THEME_TYPES);

export const themePatternEnum = pgEnum("theme_pattern", THEME_PATTERNS);

export const formAnalyticsEventTypeEnum = pgEnum(
  "form_analytics_event_type",
  FORM_ANALYTICS_EVENT_TYPES,
);

export const themeCategoryEnum = pgEnum("theme_category", THEME_CATEGORIES);
