"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  useArchiveForm,
  useDeleteForm,
  useDuplicateForm,
  useFormById,
  usePublishForm,
  useThemesList,
  useUnpublishForm,
  useUpdateForm,
} from "~/hooks/api/forms";
import {
  defaultOptionsForField,
  fieldTypeUsesOptions,
  formatOptionsAsText,
  parseOptionsFromText,
  type FieldOption,
} from "~/lib/form-field-options";
import {
  FORM_FIELD_TYPES,
  FORM_VISIBILITY_MODES,
  type FormFieldType,
  type FormVisibilityMode,
} from "~/lib/form-constants";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Spinner } from "~/components/ui/spinner";
import { Textarea } from "~/components/ui/textarea";

const FIELD_TYPE_LABELS: Record<FormFieldType, string> = {
  short_text: "Short text",
  long_text: "Long text",
  email: "Email",
  number: "Number",
  single_select: "Single select",
  multi_select: "Multi select",
  checkbox: "Checkbox",
  date: "Date",
  rating: "Rating",
  yes_no: "Yes / No",
  select: "Select",
  multiple_choice: "Multiple choice",
  ranking: "Ranking",
};

const FIELD_TYPES = FORM_FIELD_TYPES.map((value) => ({
  value,
  label: FIELD_TYPE_LABELS[value],
}));

type EditorField = {
  id: string;
  type: FormFieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  order: number;
  pageNumber: number;
  options?: FieldOption[];
};

export function FormEditor({ formId }: { formId: string }) {
  const router = useRouter();
  const { data: form, isLoading, isError } = useFormById(formId);
  const { data: themesData } = useThemesList();
  const { updateFormAsync, isPending: isSaving } = useUpdateForm();
  const { publishFormAsync, isPending: isPublishing } = usePublishForm();
  const { unpublishFormAsync, isPending: isUnpublishing } = useUnpublishForm();
  const { archiveFormAsync, isPending: isArchiving } = useArchiveForm();
  const { duplicateFormAsync, isPending: isDuplicating } = useDuplicateForm();
  const { deleteFormAsync, isPending: isDeleting } = useDeleteForm();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [slug, setSlug] = useState("");
  const [visibility, setVisibility] = useState<FormVisibilityMode>("unlisted");
  const [themeId, setThemeId] = useState("");
  const [fields, setFields] = useState<EditorField[]>([]);

  const themes = themesData?.themes ?? [];

  useEffect(() => {
    if (!form) return;
    setTitle(form.title);
    setDescription(form.description ?? "");
    setSlug(form.slug);
    setVisibility(form.visibility);
    setThemeId(form.themeId ?? themes[0]?.id ?? "");
    setFields(
      form.fields.map((field) => ({
        id: field.id,
        type: field.type,
        label: field.label,
        placeholder: field.placeholder,
        required: field.required,
        order: field.order,
        pageNumber: field.pageNumber ?? 1,
        options: field.options,
      })),
    );
  }, [form, themes]);

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (isError || !form) {
    return <p className="text-destructive">Form not found or you do not have access.</p>;
  }

  const isArchived = form.status === "archived";
  const isPublished = form.status === "published";
  const isBusy = isSaving || isPublishing || isUnpublishing || isArchiving || isDuplicating || isDeleting;

  const addField = () => {
    setFields((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        type: "short_text",
        label: `Question ${current.length + 1}`,
        required: false,
        order: current.length,
        pageNumber: 1,
      },
    ]);
  };

  const updateField = (id: string, patch: Partial<EditorField>) => {
    setFields((current) => current.map((field) => (field.id === id ? { ...field, ...patch } : field)));
  };

  const removeField = (id: string) => {
    setFields((current) =>
      current
        .filter((field) => field.id !== id)
        .map((field, index) => ({ ...field, order: index })),
    );
  };

  const buildFieldPayload = (field: EditorField, index: number) => {
    const usesOptions = fieldTypeUsesOptions(field.type);
    return {
      id: field.id,
      type: field.type,
      label: field.label,
      placeholder: field.placeholder,
      required: field.required,
      order: index,
      pageNumber: field.pageNumber,
      options: usesOptions
        ? field.options?.length
          ? field.options
          : defaultOptionsForField()
        : undefined,
    };
  };

  const saveForm = async () => {
    try {
      await updateFormAsync({
        formId,
        title,
        description: description || null,
        slug,
        visibility,
        themeId: themeId || undefined,
        fields: fields.map(buildFieldPayload),
      });
      toast.success("Form saved");
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Failed to save");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Form details</CardTitle>
            <CardDescription>Title, slug, theme, and visibility.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel>Title</FieldLabel>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} disabled={isArchived} />
              </Field>
              <Field>
                <FieldLabel>Description</FieldLabel>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={isArchived}
                />
              </Field>
              <Field>
                <FieldLabel>Slug</FieldLabel>
                <Input value={slug} onChange={(e) => setSlug(e.target.value)} disabled={isArchived} />
              </Field>
              <Field>
                <FieldLabel>Theme</FieldLabel>
                <Select
                  value={themeId}
                  onValueChange={setThemeId}
                  disabled={isArchived || themes.length === 0}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select theme" />
                  </SelectTrigger>
                  <SelectContent>
                    {themes.map((theme) => (
                      <SelectItem key={theme.id} value={theme.id}>
                        {theme.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.theme && (
                  <p className="text-xs text-muted-foreground">
                    Active: {form.theme.name} ({form.theme.category})
                  </p>
                )}
              </Field>
              <Field>
                <FieldLabel>Visibility</FieldLabel>
                <Select
                  value={visibility}
                  onValueChange={(value: FormVisibilityMode) => setVisibility(value)}
                  disabled={isArchived}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {FORM_VISIBILITY_MODES.map((mode) => (
                      <SelectItem key={mode} value={mode}>
                        {mode === "public" ? "Public" : "Unlisted"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between gap-2">
            <div>
              <CardTitle>Fields</CardTitle>
              <CardDescription>Each field is stored in the fields table with a stable id.</CardDescription>
            </div>
            {!isArchived && (
              <Button type="button" variant="outline" size="sm" onClick={addField}>
                Add field
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {fields.map((field, index) => (
              <div key={field.id} className="space-y-3 rounded-lg border p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-muted-foreground">Field {index + 1}</span>
                  {!isArchived && (
                    <Button type="button" variant="ghost" size="sm" onClick={() => removeField(field.id)}>
                      Remove
                    </Button>
                  )}
                </div>
                <Field>
                  <FieldLabel>Label</FieldLabel>
                  <Input
                    value={field.label}
                    onChange={(e) => updateField(field.id, { label: e.target.value })}
                    disabled={isArchived}
                  />
                </Field>
                <Field>
                  <FieldLabel>Type</FieldLabel>
                  <Select
                    value={field.type}
                    onValueChange={(value: FormFieldType) => updateField(field.id, { type: value })}
                    disabled={isArchived}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FIELD_TYPES.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                {fieldTypeUsesOptions(field.type) && (
                  <Field>
                    <FieldLabel>Options (comma-separated labels)</FieldLabel>
                    <Input
                      value={formatOptionsAsText(field.options)}
                      onChange={(e) =>
                        updateField(field.id, {
                          options: parseOptionsFromText(e.target.value),
                        })
                      }
                      disabled={isArchived}
                    />
                  </Field>
                )}
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={field.required}
                    onChange={(e) => updateField(field.id, { required: e.target.checked })}
                    disabled={isArchived}
                  />
                  Required
                </label>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-4 lg:self-start">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Status</CardTitle>
            <Badge variant={isPublished ? "default" : "secondary"}>{form.status}</Badge>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {!isArchived && (
              <Button onClick={() => void saveForm()} disabled={isBusy}>
                {isSaving ? "Saving…" : "Save changes"}
              </Button>
            )}
            {!isArchived && !isPublished && (
              <Button
                variant="default"
                disabled={isBusy}
                onClick={async () => {
                  try {
                    await saveForm();
                    await publishFormAsync({ formId });
                    toast.success("Form published");
                  } catch (error: unknown) {
                    toast.error(error instanceof Error ? error.message : "Failed to publish");
                  }
                }}
              >
                {isPublishing ? "Publishing…" : "Publish"}
              </Button>
            )}
            {isPublished && (
              <Button
                variant="outline"
                disabled={isBusy}
                onClick={async () => {
                  try {
                    await unpublishFormAsync({ formId });
                    toast.success("Form unpublished");
                  } catch (error: unknown) {
                    toast.error(error instanceof Error ? error.message : "Failed to unpublish");
                  }
                }}
              >
                {isUnpublishing ? "Unpublishing…" : "Unpublish"}
              </Button>
            )}
            {!isArchived && (
              <Button
                variant="outline"
                disabled={isBusy}
                onClick={async () => {
                  try {
                    await archiveFormAsync({ formId });
                    toast.success("Form archived");
                  } catch (error: unknown) {
                    toast.error(error instanceof Error ? error.message : "Failed to archive");
                  }
                }}
              >
                Archive
              </Button>
            )}
            <Button
              variant="outline"
              disabled={isBusy}
              onClick={async () => {
                try {
                  const { id } = await duplicateFormAsync({ formId });
                  toast.success("Duplicated");
                  router.push(`/dashboard/forms/${id}`);
                } catch (error: unknown) {
                  toast.error(error instanceof Error ? error.message : "Failed to duplicate");
                }
              }}
            >
              Duplicate
            </Button>
            <Button
              variant="destructive"
              disabled={isBusy}
              onClick={async () => {
                if (!confirm("Delete this form permanently?")) return;
                try {
                  await deleteFormAsync({ formId });
                  toast.success("Deleted");
                  router.push("/dashboard");
                } catch (error: unknown) {
                  toast.error(error instanceof Error ? error.message : "Failed to delete");
                }
              }}
            >
              Delete
            </Button>
          </CardContent>
        </Card>
        {isPublished && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Share link</CardTitle>
              <CardDescription>Public respondent route comes next.</CardDescription>
            </CardHeader>
            <CardContent>
              <code className="block break-all rounded bg-muted px-2 py-1 text-xs">/f/{slug}</code>
            </CardContent>
          </Card>
        )}
      </aside>
    </div>
  );
}
