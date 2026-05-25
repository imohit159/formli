"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateForm, useThemesList } from "~/hooks/api/forms";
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
import { Textarea } from "~/components/ui/textarea";
import { Spinner } from "~/components/ui/spinner";
import {
  FORM_VISIBILITY_MODES,
  type FormVisibilityMode,
} from "~/lib/form-constants";

type CreateFormValues = {
  title: string;
  description: string;
  slug: string;
  visibility: FormVisibilityMode;
  themeId: string;
};

export function CreateFormForm() {
  const router = useRouter();
  const { createFormAsync, isPending } = useCreateForm();
  const { data: themesData, isLoading: themesLoading } = useThemesList();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CreateFormValues>({
    defaultValues: {
      title: "",
      description: "",
      slug: "",
      visibility: "unlisted",
      themeId: "",
    },
  });

  const visibility = watch("visibility");
  const themeId = watch("themeId");
  const themes = themesData?.themes ?? [];

  const onSubmit = async (values: CreateFormValues) => {
    try {
      const { id } = await createFormAsync({
        title: values.title,
        description: values.description || undefined,
        slug: values.slug || undefined,
        visibility: values.visibility,
        themeId: values.themeId || undefined,
        fields: [
          {
            id: crypto.randomUUID(),
            type: "short_text",
            label: "Your answer",
            required: true,
            order: 0,
            pageNumber: 1,
          },
        ],
      });
      toast.success("Form created");
      router.push(`/dashboard/forms/${id}`);
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Failed to create form");
    }
  };

  if (themesLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner className="size-8" />
      </div>
    );
  }

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>New form</CardTitle>
        <CardDescription>
          Start with a draft. You can add fields, publish, and share the link from the editor.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="title">Title</FieldLabel>
              <Input id="title" placeholder="Customer feedback" {...register("title", { required: "Title is required" })} />
              {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
            </Field>
            <Field>
              <FieldLabel htmlFor="description">Description</FieldLabel>
              <Textarea id="description" placeholder="Optional context for respondents" {...register("description")} />
            </Field>
            <Field>
              <FieldLabel htmlFor="slug">Custom slug (optional)</FieldLabel>
              <Input id="slug" placeholder="customer-feedback" {...register("slug")} />
              <p className="text-xs text-muted-foreground">Lowercase letters, numbers, and hyphens only.</p>
            </Field>
            <Field>
              <FieldLabel>Theme</FieldLabel>
              <Select
                value={themeId || themes[0]?.id}
                onValueChange={(value) => setValue("themeId", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a theme" />
                </SelectTrigger>
                <SelectContent>
                  {themes.map((theme) => (
                    <SelectItem key={theme.id} value={theme.id}>
                      {theme.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>Visibility</FieldLabel>
              <Select
                value={visibility}
                onValueChange={(value: FormVisibilityMode) => setValue("visibility", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FORM_VISIBILITY_MODES.map((mode) => (
                    <SelectItem key={mode} value={mode}>
                      {mode === "public"
                        ? "Public — discoverable later"
                        : "Unlisted — link only"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Creating…" : "Create form"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
