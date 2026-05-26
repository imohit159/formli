import { and, db, desc, eq, ne } from "@repo/database";
import { formsTable, type SelectForm } from "@repo/database/schema";
import { generatePasswordHash } from "../utils/hash";
import type { FormStatus, FormVisibilityMode } from "./constants";
import type { CreateFormInputType, UpdateFormInputType } from "./model";
import { appendSlugSuffix, slugifyTitle } from "./utils/slug";

import FieldService from "../field";
import ThemeService from "../theme";

/**
 * Form service class to handle form lifecycle and configuration
 */
class FormService {
  constructor(private readonly fieldService: FieldService, private readonly themeService: ThemeService) {
  }

  private buildFormInsertValues(
    userId: string,
    payload: {
      title: string;
      description?: string | null;
      slug: string;
      visibility: FormVisibilityMode;
      themeId: string;
      isMultiPage?: boolean;
      oneResponsePerIp?: boolean;
      settings?: CreateFormInputType["settings"];
      startsAt?: Date;
      endsAt?: Date;
      maxResponses?: number;
      passwordHash?: string | null;
    },
  ) {
    return {
      userId,
      title: payload.title,
      description: payload.description ?? null,
      slug: payload.slug,
      visibility: payload.visibility,
      status: "draft" as const,
      themeId: payload.themeId,
      isMultiPage: payload.isMultiPage ?? false,
      oneResponsePerIp: payload.oneResponsePerIp ?? false,
      settings: payload.settings ?? null,
      startsAt: payload.startsAt ?? null,
      endsAt: payload.endsAt ?? null,
      maxResponses: payload.maxResponses ?? null,
      passwordHash: payload.passwordHash ?? null,
    };
  }

  private async buildFormSummary(existingForm: SelectForm, fieldCount: number) {
    const themeTypesById =
      existingForm.themeId != null
        ? await this.themeService.getThemesTypeMap([existingForm.themeId])
        : new Map<string, import("../theme/model").ThemeType>();

    return {
      id: existingForm.id,
      title: existingForm.title,
      description: existingForm.description,
      slug: existingForm.slug,
      visibility: existingForm.visibility,
      status: existingForm.status,
      fieldCount,
      themeId: existingForm.themeId,
      usesCustomTheme:
        existingForm.themeId != null && themeTypesById.get(existingForm.themeId) === "custom",
      isMultiPage: existingForm.isMultiPage,
      oneResponsePerIp: existingForm.oneResponsePerIp,
      startsAt: existingForm.startsAt,
      endsAt: existingForm.endsAt,
      maxResponses: existingForm.maxResponses,
      hasPassword: Boolean(existingForm.passwordHash),
      publishedAt: existingForm.publishedAt,
      createdAt: existingForm.createdAt,
      updatedAt: existingForm.updatedAt ?? null,
    };
  }

  /**
   * Get form by user id and form id
   */
  private async getFormByUserIdAndFormId(userId: string, formId: string) {
    const result = await db
      .select()
      .from(formsTable)
      .where(and(eq(formsTable.id, formId), eq(formsTable.userId, userId)));

    if (!result || result.length === 0) {
      throw new Error("Form not found");
    }

    return result[0]!;
  }

  /**
   * Resolve a unique slug for a user
   */
  private async resolveUniqueSlugForUser(
    userId: string,
    preferredSlug: string,
    excludeFormId?: string,
  ) {
    let candidateSlug = preferredSlug;
    let slugSuffix = 1;

    while (true) {
      const slugConditions = [eq(formsTable.userId, userId), eq(formsTable.slug, candidateSlug)];
      if (excludeFormId) {
        slugConditions.push(ne(formsTable.id, excludeFormId));
      }

      const existingForms = await db
        .select({ id: formsTable.id })
        .from(formsTable)
        .where(and(...slugConditions));

      if (!existingForms.length) {
        return candidateSlug;
      }

      slugSuffix += 1;
      candidateSlug = appendSlugSuffix(preferredSlug, slugSuffix);
    }
  }

  /**
   * Create a new form with fields and optional custom theme
   */
  public async createForm(userId: string, payload: CreateFormInputType) {
    const { title, description, visibility, fields } = payload;
    const normalizedFormFields = this.fieldService.normalizeFormFields(fields);
    const baseSlug = payload.slug ?? slugifyTitle(title);
    const uniqueSlug = await this.resolveUniqueSlugForUser(userId, baseSlug);
    this.themeService.assertExclusiveThemeInput(payload.themeId, payload.customTheme);
    const defaultThemeId = await this.themeService.getDefaultThemeId();
    const passwordHash = payload.password ? await generatePasswordHash(payload.password) : null;

    const createdFormId = await db.transaction(async (tx) => {
      const resolvedThemeId = await this.themeService.resolveFormThemeId(
        userId,
        {
          themeId: payload.themeId,
          customTheme: payload.customTheme,
          defaultThemeId,
        },
        tx,
      );

      const [createdForm] = await tx
        .insert(formsTable)
        .values(
          this.buildFormInsertValues(userId, {
            title,
            description,
            slug: uniqueSlug,
            visibility,
            themeId: resolvedThemeId,
            isMultiPage: payload.isMultiPage,
            oneResponsePerIp: payload.oneResponsePerIp,
            settings: payload.settings,
            startsAt: payload.startsAt,
            endsAt: payload.endsAt,
            maxResponses: payload.maxResponses,
            passwordHash,
          }),
        )
        .returning({ id: formsTable.id });

      if (!createdForm) {
        throw new Error("Failed to create form");
      }

      await this.fieldService.insertFieldsForForm(createdForm.id, normalizedFormFields, tx);
      return createdForm.id;
    });

    return { id: createdFormId };
  }

  /**
   * List forms for a user with optional filters
   */
  public async listForms(
    userId: string,
    options?: { status?: FormStatus; includeArchived?: boolean },
  ) {
    const formConditions = [eq(formsTable.userId, userId)];

    if (options?.status) {
      formConditions.push(eq(formsTable.status, options.status));
    } else if (!options?.includeArchived) {
      formConditions.push(ne(formsTable.status, "archived"));
    }

    const userForms = await db
      .select()
      .from(formsTable)
      .where(and(...formConditions))
      .orderBy(desc(formsTable.updatedAt), desc(formsTable.createdAt));

    const fieldCountsByFormId = await this.fieldService.getFieldCountsByFormIds(
      userForms.map((form) => form.id),
    );

    return {
      forms: await Promise.all(
        userForms.map((form) =>
          this.buildFormSummary(form, fieldCountsByFormId.get(form.id) ?? 0),
        ),
      ),
    };
  }

  /**
   * Get form by id for a user (includes fields and theme)
   */
  public async getFormById(userId: string, formId: string) {
    const existingForm = await this.getFormByUserIdAndFormId(userId, formId);
    const formFields = await this.fieldService.getFieldsByFormId(formId);
    const formTheme = existingForm.themeId
      ? await this.themeService.getThemeSummaryById(existingForm.themeId)
      : null;

    return {
      ...(await this.buildFormSummary(existingForm, formFields.length)),
      fields: formFields,
      settings: existingForm.settings ?? undefined,
      theme: formTheme,
    };
  }

  /**
   * Update form metadata and/or fields
   */
  public async updateForm(userId: string, payload: UpdateFormInputType) {
    const {
      formId,
      title,
      description,
      slug,
      visibility,
      fields,
      themeId,
      customTheme,
      isMultiPage,
      settings,
      startsAt,
      endsAt,
      maxResponses,
      password,
    } = payload;

    const existingForm = await this.getFormByUserIdAndFormId(userId, formId);

    if (existingForm.status === "archived") {
      throw new Error("Archived forms cannot be edited. Restore by duplicating or contact support.");
    }

    const formUpdates: Partial<typeof formsTable.$inferInsert> = {};
    let hasFieldChanges = false;

    if (title !== undefined) formUpdates.title = title;
    if (description !== undefined) formUpdates.description = description;
    if (visibility !== undefined) formUpdates.visibility = visibility;
    if (isMultiPage !== undefined) formUpdates.isMultiPage = isMultiPage;
    if (payload.oneResponsePerIp !== undefined) {
      formUpdates.oneResponsePerIp = payload.oneResponsePerIp;
    }
    if (settings !== undefined) formUpdates.settings = settings;
    if (startsAt !== undefined) formUpdates.startsAt = startsAt;
    if (endsAt !== undefined) formUpdates.endsAt = endsAt;
    if (maxResponses !== undefined) formUpdates.maxResponses = maxResponses;

    if (password !== undefined) {
      formUpdates.passwordHash =
        password === null ? null : await generatePasswordHash(password);
    }

    if (fields !== undefined) {
      if (existingForm.status === "published" && fields.length === 0) {
        throw new Error("Published forms must have at least one field");
      }
      hasFieldChanges = true;
    }

    if (slug !== undefined) {
      formUpdates.slug = await this.resolveUniqueSlugForUser(userId, slug, formId);
    }

    await db.transaction(async (tx) => {
      const resolvedThemeId = await this.themeService.applyFormThemeUpdate(
        userId,
        existingForm.themeId,
        { themeId, customTheme },
        tx,
      );

      if (resolvedThemeId !== undefined) {
        formUpdates.themeId = resolvedThemeId;
      }

      if (Object.keys(formUpdates).length > 0) {
        await tx.update(formsTable).set(formUpdates).where(eq(formsTable.id, formId));
      }
      if (hasFieldChanges) {
        await this.fieldService.syncFieldsForForm(
          formId,
          this.fieldService.normalizeFormFields(fields!),
          tx,
        );
      }
    });

    return { id: formId };
  }

  /**
   * Delete a form owned by the user
   */
  public async deleteForm(userId: string, formId: string) {
    await this.getFormByUserIdAndFormId(userId, formId);
    await db.delete(formsTable).where(and(eq(formsTable.id, formId), eq(formsTable.userId, userId)));
    return { deleted: true as const };
  }

  /**
   * Publish a form
   */
  public async publishForm(userId: string, formId: string) {
    const existingForm = await this.getFormByUserIdAndFormId(userId, formId);

    if (existingForm.status === "archived") {
      throw new Error("Archived forms cannot be published");
    }

    const formFieldCount = await this.fieldService.getFieldCountByFormId(formId);
    if (formFieldCount === 0) {
      throw new Error("Add at least one field before publishing");
    }

    const [publishedForm] = await db
      .update(formsTable)
      .set({
        status: "published",
        publishedAt: existingForm.publishedAt ?? new Date(),
      })
      .where(eq(formsTable.id, formId))
      .returning({ id: formsTable.id, status: formsTable.status });

    if (!publishedForm) {
      throw new Error("Failed to publish form");
    }
    return { id: publishedForm.id, status: publishedForm.status };
  }

  /**
   * Unpublish a form
   */
  public async unpublishForm(userId: string, formId: string) {
    const existingForm = await this.getFormByUserIdAndFormId(userId, formId);

    if (existingForm.status !== "published") {
      throw new Error("Only published forms can be unpublished");
    }

    const [unpublishedForm] = await db
      .update(formsTable)
      .set({ status: "draft" })
      .where(eq(formsTable.id, formId))
      .returning({ id: formsTable.id, status: formsTable.status });

    if (!unpublishedForm) {
      throw new Error("Failed to unpublish form");
    }
    return { id: unpublishedForm.id, status: unpublishedForm.status };
  }

  /**
   * Archive a form
   */
  public async archiveForm(userId: string, formId: string) {
    await this.getFormByUserIdAndFormId(userId, formId);

    const [archivedForm] = await db
      .update(formsTable)
      .set({ status: "archived" })
      .where(eq(formsTable.id, formId))
      .returning({ id: formsTable.id, status: formsTable.status });

      if (!archivedForm) {
        throw new Error("Failed to archive form");
      }
    return { id: archivedForm.id, status: archivedForm.status };
  }

  /**
   * Duplicate a form as a new draft
   */
  public async duplicateForm(userId: string, formId: string) {
    const existingForm = await this.getFormByUserIdAndFormId(userId, formId);
    const sourceFormFields = await this.fieldService.getFieldsByFormId(formId);
    const duplicatedFormFields = this.fieldService.cloneFormFieldsWithNewIds(sourceFormFields);
    const baseSlug = appendSlugSuffix(existingForm.slug, 1);
    const uniqueSlug = await this.resolveUniqueSlugForUser(userId, baseSlug);

    const duplicatedFormId = await db.transaction(async (tx) => {
      const [duplicatedForm] = await tx
        .insert(formsTable)
        .values({
          userId,
          title: `${existingForm.title} (Copy)`,
          description: existingForm.description,
          slug: uniqueSlug,
          visibility: existingForm.visibility,
          status: "draft",
          themeId: existingForm.themeId,
          isMultiPage: existingForm.isMultiPage,
          oneResponsePerIp: existingForm.oneResponsePerIp,
          settings: existingForm.settings,
          startsAt: existingForm.startsAt,
          endsAt: existingForm.endsAt,
          maxResponses: existingForm.maxResponses,
          passwordHash: existingForm.passwordHash,
          publishedAt: null,
        })
        .returning({ id: formsTable.id });

      if (!duplicatedForm) {
        throw new Error("Failed to duplicate form");
      }

      await this.fieldService.insertFieldsForForm(duplicatedForm.id, duplicatedFormFields, tx);
      return duplicatedForm.id;
    });

    return { id: duplicatedFormId };
  }
}

export default FormService;
