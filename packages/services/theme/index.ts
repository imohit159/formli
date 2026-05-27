import { and, db, eq, inArray, or } from "@repo/database";
import { DEFAULT_THEME_NAME } from "@repo/database/schema";
import { themesTable, type SelectTheme } from "@repo/database/schema";
import type { CustomThemeInput, ThemeSummary, ThemeType } from "./model";

type DbExecutor = Pick<typeof db, "select" | "insert" | "update" | "delete">;

/**
 * Theme service class to handle all theme-related operations including presets and custom user themes.
 */
 class ThemeService {
  /**
   * Enforces that only one type of theme input is provided.
   * @param themeId Optional ID of an existing theme
   * @param customTheme Optional custom theme definition
   * @throws {Error} If both or neither are provided in a context where one is required
   */
  public assertExclusiveThemeInput(themeId?: string | null, customTheme?: CustomThemeInput) {
    if (themeId && customTheme) {
      throw new Error("Use either themeId (existing theme) or customTheme (new custom theme), not both");
    }
  }

  /**
   * Maps a raw database theme row to a clean ThemeSummary object for the API.
   * @param theme The database theme record
   * @returns {ThemeSummary} The formatted theme summary
   */
  public toThemeSummary(theme: SelectTheme): ThemeSummary {
    return {
      id: theme.id,
      type: theme.type,
      userId: theme.userId,
      name: theme.name,
      category: theme.category ?? "minimal",
      bgColor: theme.bgColor,
      primaryColor: theme.primaryColor,
      textColor: theme.textColor,
      borderColor: theme.borderColor,
      fontFamily: theme.fontFamily,
      inputBgColor: theme.inputBgColor,
      inputTextColor: theme.inputTextColor,
      borderRadius: theme.borderRadius,
      pattern: theme.pattern,
      coverImageUrl: theme.coverImageUrl,
    };
  }

  /**
   * Prepares a theme definition for database insertion.
   * @param userId The ID of the owner
   * @param definition The custom theme configuration
   * @param name Optional display name for the theme
   * @returns The values to be inserted into the database
   */
  private mapCustomThemeDefinitionToInsert(
    userId: string,
    definition: CustomThemeInput,
    name = "Custom",
  ) {
    return {
      userId,
      type: "custom" as const,
      name,
      category: definition.category ?? "minimal",
      isPublic: false,
      bgColor: definition.bgColor,
      primaryColor: definition.primaryColor,
      textColor: definition.textColor,
      borderColor: definition.borderColor,
      fontFamily: definition.fontFamily,
      inputBgColor: definition.inputBgColor,
      inputTextColor: definition.inputTextColor,
      borderRadius: definition.borderRadius,
      pattern: definition.pattern,
      coverImageUrl: definition.coverImageUrl ?? null,
    };
  }

  /**
   * Verifies that a theme can be modified by the specified user.
   * @param theme The theme to check
   * @param userId The user ID requesting the modification
   * @throws {Error} If the theme is a preset or doesn't belong to the user
   */
  public assertThemeIsMutableByUser(theme: SelectTheme, userId: string) {
    if (theme.type === "preset") {
      throw new Error("Cannot modify preset themes");
    }
    if (theme.userId !== userId) {
      throw new Error("Not your theme");
    }
  }

  /**
   * Retrieves a theme by its ID.
   * @param themeId The unique identifier of the theme
   * @returns {Promise<SelectTheme | null>} The theme record or null if not found
   */
  public async getThemeById(themeId: string): Promise<SelectTheme | null> {
    const result = await db.select().from(themesTable).where(eq(themesTable.id, themeId)).limit(1);
    return result[0] ?? null;
  }

  /**
   * Verifies that a theme is accessible and selectable by the specified user.
   * @param themeId The ID of the theme to check
   * @param userId The user ID requesting the theme
   * @returns {Promise<SelectTheme>} The validated theme record
   * @throws {Error} If the theme is not found or not accessible
   */
  public async assertThemeSelectableByUser(themeId: string, userId: string) {
    const theme = await this.getThemeById(themeId);
    if (!theme) {
      throw new Error("Theme not found");
    }
    if (theme.type === "preset") {
      return theme;
    }
    if (theme.userId !== userId) {
      throw new Error("Theme not available");
    }
    return theme;
  }

  /**
   * Gets the ID of the default system theme.
   * @returns {Promise<string>} The UUID of the default preset theme
   * @throws {Error} If the default theme is not found in the database
   */
  public async getDefaultThemeId(): Promise<string> {
    const result = await db
      .select({ id: themesTable.id })
      .from(themesTable)
      .where(and(eq(themesTable.name, DEFAULT_THEME_NAME), eq(themesTable.type, "preset")))
      .limit(1);

    if (!result[0]) {
      throw new Error(
        `Default preset "${DEFAULT_THEME_NAME}" not found. Run pnpm db:seed:themes in packages/database.`,
      );
    }

    return result[0].id;
  }

  /**
   * Lists all themes available to a user (all presets + user's custom themes).
   * @param userId The ID of the user
   * @returns {Promise<ThemeSummary[]>} Array of theme summaries
   */
  public async listThemesForUser(userId: string): Promise<ThemeSummary[]> {
    const rows = await db
      .select()
      .from(themesTable)
      .where(
        or(
          eq(themesTable.type, "preset"),
          and(eq(themesTable.type, "custom"), eq(themesTable.userId, userId)),
        ),
      );

    return rows.map((t) => this.toThemeSummary(t));
  }

  /**
   * Lists only the global preset themes.
   * @returns {Promise<ThemeSummary[]>} Array of preset theme summaries
   */
  public async listPresetThemes(): Promise<ThemeSummary[]> {
    const rows = await db.select().from(themesTable).where(eq(themesTable.type, "preset"));
    return rows.map((t) => this.toThemeSummary(t));
  }

  /**
   * Gets a formatted theme summary by ID.
   * @param themeId The unique identifier of the theme
   * @returns {Promise<ThemeSummary | null>} The theme summary or null
   */
  public async getThemeSummaryById(themeId: string): Promise<ThemeSummary | null> {
    const theme = await this.getThemeById(themeId);
    return theme ? this.toThemeSummary(theme) : null;
  }

  /**
   * Creates a new custom theme record.
   * @param userId The owner's user ID
   * @param definition The custom theme configuration
   * @param executor Optional database executor (for transactions)
   * @returns {Promise<string>} The ID of the newly created theme
   */
  public async createCustomThemeRow(
    userId: string,
    definition: CustomThemeInput,
    executor: DbExecutor = db,
  ): Promise<string> {
    const [row] = await executor
      .insert(themesTable)
      .values(this.mapCustomThemeDefinitionToInsert(userId, definition))
      .returning({ id: themesTable.id });

    if (!row) {
      throw new Error("Failed to create custom theme");
    }

    return row.id;
  }

  /**
   * Updates an existing custom theme record.
   * @param themeId The ID of the theme to update
   * @param userId The requester's user ID
   * @param definition The new theme configuration
   * @param executor Optional database executor
   */
  public async updateCustomThemeRow(
    themeId: string,
    userId: string,
    definition: CustomThemeInput,
    executor: DbExecutor = db,
  ) {
    const theme = await this.getThemeById(themeId);
    if (!theme) {
      throw new Error("Theme not found");
    }
    this.assertThemeIsMutableByUser(theme, userId);

    await executor
      .update(themesTable)
      .set(this.mapCustomThemeDefinitionToInsert(userId, definition, theme.name))
      .where(eq(themesTable.id, themeId));
  }

  /**
   * Deletes a custom theme record.
   * @param themeId The ID of the theme to delete
   * @param userId The owner's user ID
   */
  public async deleteCustomTheme(themeId: string, userId: string) {
    const theme = await this.getThemeById(themeId);
    if (!theme) {
      throw new Error("Theme not found");
    }
    this.assertThemeIsMutableByUser(theme, userId);
    await db.delete(themesTable).where(eq(themesTable.id, themeId));
  }

  /**
   * Resolves which theme ID to use for a new form.
   * @param userId The owner's user ID
   * @param input Object containing theme selection parameters
   * @param executor Optional database executor
   * @returns {Promise<string>} The resolved theme UUID
   */
  public async resolveFormThemeId(
    userId: string,
    input: {
      themeId?: string | null;
      customTheme?: CustomThemeInput;
      defaultThemeId: string;
    },
    executor: DbExecutor = db,
  ): Promise<string> {
    this.assertExclusiveThemeInput(input.themeId ?? undefined, input.customTheme);

    if (input.customTheme) {
      return await this.createCustomThemeRow(userId, input.customTheme, executor);
    }

    if (input.themeId) {
      await this.assertThemeSelectableByUser(input.themeId, userId);
      return input.themeId;
    }

    return input.defaultThemeId;
  }

  /**
   * Applies an update to a form's theme, potentially creating or updating custom themes.
   * @param userId The user ID requesting the update
   * @param existingThemeId The current theme ID on the form
   * @param input Object containing the desired theme changes
   * @param executor Optional database executor
   * @returns {Promise<string | undefined>} The new theme ID if changed, or undefined
   */
  public async applyFormThemeUpdate(
    userId: string,
    existingThemeId: string | null,
    input: { themeId?: string | null; customTheme?: CustomThemeInput },
    executor: DbExecutor = db,
  ): Promise<string | undefined> {
    const { themeId, customTheme } = input;

    if (themeId === undefined && customTheme === undefined) {
      return undefined;
    }

    this.assertExclusiveThemeInput(
      themeId === undefined ? existingThemeId ?? undefined : themeId,
      customTheme,
    );

    if (customTheme) {
      if (existingThemeId) {
        const existing = await this.getThemeById(existingThemeId);
        if (existing?.type === "custom" && existing.userId === userId) {
          await this.updateCustomThemeRow(existingThemeId, userId, customTheme, executor);
          return existingThemeId;
        }
      }
      return await this.createCustomThemeRow(userId, customTheme, executor);
    }

    if (themeId) {
      await this.assertThemeSelectableByUser(themeId, userId);
      return themeId;
    }

    return undefined;
  }

  /**
   * Retrieves a map of theme IDs to their respective types (PRESET/CUSTOM).
   * @param themeIds Array of theme IDs to look up
   * @returns {Promise<Map<string, ThemeType>>} Map of theme ID to its type
   */
  public async getThemesTypeMap(
    themeIds: Array<string | null>,
  ): Promise<Map<string, ThemeType>> {
    const ids = [...new Set(themeIds.filter((id): id is string => Boolean(id)))];
    const map = new Map<string, ThemeType>();
    if (ids.length === 0) {
      return map;
    }

    const rows = await db
      .select({ id: themesTable.id, type: themesTable.type })
      .from(themesTable)
      .where(inArray(themesTable.id, ids));

    for (const row of rows) {
      map.set(row.id, row.type);
    }

    return map;
  }
}

export default ThemeService;
