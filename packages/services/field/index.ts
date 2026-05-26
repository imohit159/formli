import { randomUUID } from "node:crypto";
import { and, asc, count, db, eq, inArray } from "@repo/database";
import { fieldsTable, type SelectField } from "@repo/database/schema";
import type { FormFieldDefinitionType } from "./model";
import { formFieldsSchema } from "./model";
import {
  fromDbFieldValidation,
  normalizeFieldOptions,
  toDbFieldValidation,
} from "./mappers";

type DbExecutor = Pick<typeof db, "select" | "insert" | "update" | "delete">;

/**
 * Field service class to handle form field schema operations
 */
class FieldService {
  /**
   * Normalize and sort form fields by page and order
   */
  public normalizeFormFields(fields: FormFieldDefinitionType[]): FormFieldDefinitionType[] {
    const parsedFields = formFieldsSchema.parse(fields);
    return [...parsedFields].sort((firstField, secondField) => {
      if (firstField.pageNumber !== secondField.pageNumber) {
        return firstField.pageNumber - secondField.pageNumber;
      }
      return firstField.order - secondField.order;
    });
  }

  /**
   * Map a field definition to a database row
   */
  private mapFieldDefinitionToRow(formId: string, field: FormFieldDefinitionType) {
    return {
      id: field.id,
      formId,
      type: field.type,
      label: field.label,
      placeholder: field.placeholder ?? null,
      required: field.required,
      orderIndex: String(field.order),
      pageNumber: field.pageNumber,
      options: normalizeFieldOptions(field.options) ?? null,
      validation: toDbFieldValidation(field.validation, field.type),
    };
  }

  /**
   * Map a database row to a field definition
   */
  private mapRowToFieldDefinition(row: SelectField): FormFieldDefinitionType {
    return {
      id: row.id,
      type: row.type,
      label: row.label,
      placeholder: row.placeholder ?? undefined,
      required: row.required,
      order: Number(row.orderIndex),
      pageNumber: row.pageNumber,
      options: row.options ?? undefined,
      validation: fromDbFieldValidation(row.validation),
    };
  }

  /**
   * Get all fields for a form
   */
  public async getFieldsByFormId(
    formId: string,
    executor: DbExecutor = db,
  ): Promise<FormFieldDefinitionType[]> {
    const fieldRows = await executor
      .select()
      .from(fieldsTable)
      .where(eq(fieldsTable.formId, formId))
      .orderBy(asc(fieldsTable.pageNumber), asc(fieldsTable.orderIndex));

    return fieldRows.map((fieldRow) => this.mapRowToFieldDefinition(fieldRow));
  }

  /**
   * Get field count for a single form
   */
  public async getFieldCountByFormId(formId: string, executor: DbExecutor = db): Promise<number> {
    const [countResult] = await executor
      .select({ value: count() })
      .from(fieldsTable)
      .where(eq(fieldsTable.formId, formId));

    return Number(countResult?.value ?? 0);
  }

  /**
   * Get field counts for multiple forms
   */
  public async getFieldCountsByFormIds(
    formIds: string[],
    executor: DbExecutor = db,
  ): Promise<Map<string, number>> {
    const fieldCountsByFormId = new Map<string, number>();
    if (formIds.length === 0) {
      return fieldCountsByFormId;
    }

    const countRows = await executor
      .select({ formId: fieldsTable.formId, value: count() })
      .from(fieldsTable)
      .where(inArray(fieldsTable.formId, formIds))
      .groupBy(fieldsTable.formId);

    for (const countRow of countRows) {
      fieldCountsByFormId.set(countRow.formId, Number(countRow.value));
    }

    return fieldCountsByFormId;
  }

  /**
   * Insert fields for a form
   */
  public async insertFieldsForForm(
    formId: string,
    fields: FormFieldDefinitionType[],
    executor: DbExecutor = db,
  ): Promise<void> {
    const normalizedFields = this.normalizeFormFields(fields);
    if (normalizedFields.length === 0) {
      return;
    }

    await executor
      .insert(fieldsTable)
      .values(normalizedFields.map((field) => this.mapFieldDefinitionToRow(formId, field)));
  }

  /**
   * Sync fields for a form (insert, update, delete)
   */
  public async syncFieldsForForm(
    formId: string,
    fields: FormFieldDefinitionType[],
    executor: DbExecutor = db,
  ): Promise<void> {
    const normalizedFields = this.normalizeFormFields(fields);
    const existingFieldRows = await executor
      .select({ id: fieldsTable.id })
      .from(fieldsTable)
      .where(eq(fieldsTable.formId, formId));

    const existingFieldIds = new Set(existingFieldRows.map((row) => row.id));
    const incomingFieldIds = new Set(normalizedFields.map((field) => field.id));

    const fieldIdsToDelete = [...existingFieldIds].filter((id) => !incomingFieldIds.has(id));
    if (fieldIdsToDelete.length > 0) {
      await executor
        .delete(fieldsTable)
        .where(and(eq(fieldsTable.formId, formId), inArray(fieldsTable.id, fieldIdsToDelete)));
    }

    for (const field of normalizedFields) {
      const fieldRow = this.mapFieldDefinitionToRow(formId, field);
      if (existingFieldIds.has(field.id)) {
        await executor
          .update(fieldsTable)
          .set({
            type: fieldRow.type,
            label: fieldRow.label,
            placeholder: fieldRow.placeholder,
            required: fieldRow.required,
            orderIndex: fieldRow.orderIndex,
            pageNumber: fieldRow.pageNumber,
            options: fieldRow.options,
            validation: fieldRow.validation,
          })
          .where(and(eq(fieldsTable.id, field.id), eq(fieldsTable.formId, formId)));
      } else {
        await executor.insert(fieldsTable).values(fieldRow);
      }
    }
  }

  /**
   * Clone fields with new IDs (used when duplicating a form)
   */
  public cloneFormFieldsWithNewIds(
    fields: FormFieldDefinitionType[],
  ): FormFieldDefinitionType[] {
    return this.normalizeFormFields(fields).map((field) => ({
      ...field,
      id: randomUUID(),
    }));
  }
}

export default FieldService;
