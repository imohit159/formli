import "dotenv/config";
import { db } from "../index";
import { themesTable } from "../schema";

const THEME_PRESETS = [
  {
    name: "Minimal Light",
    category: "minimal" as const,
    bgColor: "#ffffff",
    primaryColor: "#18181b",
    textColor: "#18181b",
    borderColor: "#e4e4e7",
    fontFamily: "Inter",
    inputBgColor: "#fafafa",
    inputTextColor: "#18181b",
    borderRadius: "8px",
    pattern: "none" as const,
  },
  {
    name: "Tokyo Night",
    category: "anime" as const,
    bgColor: "#0f0f14",
    primaryColor: "#7c3aed",
    textColor: "#e2e8f0",
    borderColor: "#2d2d3d",
    fontFamily: "Inter",
    inputBgColor: "#1a1a24",
    inputTextColor: "#e2e8f0",
    borderRadius: "10px",
    pattern: "grid" as const,
  },
  {
    name: "Matrix Terminal",
    category: "gaming" as const,
    bgColor: "#0a0f0a",
    primaryColor: "#22c55e",
    textColor: "#86efac",
    borderColor: "#14532d",
    fontFamily: "JetBrains Mono",
    inputBgColor: "#052e16",
    inputTextColor: "#bbf7d0",
    borderRadius: "4px",
    pattern: "noise" as const,
  },
  {
    name: "Startup Slate",
    category: "startup" as const,
    bgColor: "#f8fafc",
    primaryColor: "#2563eb",
    textColor: "#0f172a",
    borderColor: "#cbd5e1",
    fontFamily: "Inter",
    inputBgColor: "#ffffff",
    inputTextColor: "#0f172a",
    borderRadius: "12px",
    pattern: "dots" as const,
  },
  {
    name: "Win Classic",
    category: "os" as const,
    bgColor: "#008080",
    primaryColor: "#000080",
    textColor: "#000000",
    borderColor: "#c0c0c0",
    fontFamily: "Tahoma",
    inputBgColor: "#ffffff",
    inputTextColor: "#000000",
    borderRadius: "0px",
    pattern: "none" as const,
  },
  {
    name: "Community Warm",
    category: "community" as const,
    bgColor: "#fff7ed",
    primaryColor: "#ea580c",
    textColor: "#431407",
    borderColor: "#fed7aa",
    fontFamily: "Inter",
    inputBgColor: "#ffffff",
    inputTextColor: "#431407",
    borderRadius: "16px",
    pattern: "waves" as const,
  },
  {
    name: "Obsidian",
    category: "dark" as const,
    bgColor: "#09090b",
    primaryColor: "#fafafa",
    textColor: "#fafafa",
    borderColor: "#27272a",
    fontFamily: "Inter",
    inputBgColor: "#18181b",
    inputTextColor: "#fafafa",
    borderRadius: "8px",
    pattern: "stripes" as const,
  },
  {
    name: "Forest Calm",
    category: "nature" as const,
    bgColor: "#f0fdf4",
    primaryColor: "#15803d",
    textColor: "#14532d",
    borderColor: "#bbf7d0",
    fontFamily: "Inter",
    inputBgColor: "#ffffff",
    inputTextColor: "#14532d",
    borderRadius: "12px",
    pattern: "dots" as const,
  },
] as const;

export const DEFAULT_THEME_NAME = "Minimal Light";

async function seedThemes() {
  const existing = await db.select({ id: themesTable.id }).from(themesTable).limit(1);
  if (existing.length > 0) {
    console.log("Themes already seeded — skipping");
    return;
  }

  for (const preset of THEME_PRESETS) {
    await db.insert(themesTable).values({
      userId: null,
      type: "preset",
      name: preset.name,
      category: preset.category,
      isPublic: true,
      bgColor: preset.bgColor,
      primaryColor: preset.primaryColor,
      textColor: preset.textColor,
      borderColor: preset.borderColor,
      fontFamily: preset.fontFamily,
      inputBgColor: preset.inputBgColor,
      inputTextColor: preset.inputTextColor,
      borderRadius: preset.borderRadius,
      pattern: preset.pattern,
    });
  }

  console.log(`Seeded ${THEME_PRESETS.length} themes (default: ${DEFAULT_THEME_NAME})`);
}

seedThemes()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
