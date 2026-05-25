import { z } from "zod";
import {
  THEME_CATEGORIES,
  THEME_PATTERNS,
  THEME_TYPES,
} from "@repo/database/schema";

/** Inline definition used when creating a new custom theme row */
export const customThemeSchema = z.object({
  name: z.string().min(1).max(120).optional(),
  category: z.enum(THEME_CATEGORIES).optional(),
  bgColor: z.string().min(1),
  primaryColor: z.string().min(1),
  textColor: z.string().min(1),
  borderColor: z.string().min(1),
  fontFamily: z.string().min(1),
  inputBgColor: z.string().min(1),
  inputTextColor: z.string().min(1),
  borderRadius: z.string().min(1),
  pattern: z.enum(THEME_PATTERNS),
  coverImageUrl: z.string().nullable().optional(),
});

export const themeSummarySchema = z.object({
  id: z.uuid(),
  type: z.enum(THEME_TYPES),
  userId: z.uuid().nullable(),
  name: z.string(),
  category: z.enum(THEME_CATEGORIES),
  bgColor: z.string(),
  primaryColor: z.string(),
  textColor: z.string(),
  borderColor: z.string(),
  fontFamily: z.string(),
  inputBgColor: z.string(),
  inputTextColor: z.string(),
  borderRadius: z.string(),
  pattern: z.enum(THEME_PATTERNS),
  coverImageUrl: z.string().nullable(),
});

export const listThemesOutputSchema = z.object({
  themes: z.array(themeSummarySchema),
});

export type CustomThemeInput = z.infer<typeof customThemeSchema>;
export type ThemeSummary = z.infer<typeof themeSummarySchema>;

export {
  THEME_CATEGORIES,
  THEME_PATTERNS,
  THEME_TYPES,
  type ThemeCategory,
  type ThemePattern,
  type ThemeType,
} from "@repo/database/schema";
