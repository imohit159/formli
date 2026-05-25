"use client";

import Link from "next/link";
import { toast } from "sonner";
import { useArchiveForm, useDeleteForm, useDuplicateForm, useFormsList } from "~/hooks/api/forms";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "~/components/ui/empty";
import { Spinner } from "~/components/ui/spinner";

function statusVariant(status: string): "default" | "secondary" | "outline" {
  if (status === "published") return "default";
  if (status === "archived") return "outline";
  return "secondary";
}

export function FormsList() {
  const { data, isLoading, isError, refetch } = useFormsList();
  const { duplicateFormAsync, isPending: isDuplicating } = useDuplicateForm();
  const { archiveFormAsync, isPending: isArchiving } = useArchiveForm();
  const { deleteFormAsync, isPending: isDeleting } = useDeleteForm();

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (isError) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Could not load forms</EmptyTitle>
          <EmptyDescription>Check your connection and try again.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button onClick={() => void refetch()}>Retry</Button>
        </EmptyContent>
      </Empty>
    );
  }

  const forms = data?.forms ?? [];

  if (forms.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>No forms yet</EmptyTitle>
          <EmptyDescription>Create your first form to start collecting responses.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button asChild>
            <Link href="/dashboard/forms/new">Create form</Link>
          </Button>
        </EmptyContent>
      </Empty>
    );
  }

  const isBusy = isDuplicating || isArchiving || isDeleting;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {forms.map((form) => (
        <Card key={form.id}>
          <CardHeader className="gap-2">
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="line-clamp-1 text-lg">
                <Link href={`/dashboard/forms/${form.id}`} className="hover:underline">
                  {form.title}
                </Link>
              </CardTitle>
              <Badge variant={statusVariant(form.status)}>{form.status}</Badge>
            </div>
            <CardDescription className="line-clamp-2">
              {form.description || "No description"} · /{form.slug} · {form.fieldCount} fields
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" asChild>
              <Link href={`/dashboard/forms/${form.id}`}>Edit</Link>
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={isBusy}
              onClick={async () => {
                try {
                  const { id } = await duplicateFormAsync({ formId: form.id });
                  toast.success("Form duplicated");
                  window.location.href = `/dashboard/forms/${id}`;
                } catch (error: unknown) {
                  toast.error(error instanceof Error ? error.message : "Failed to duplicate");
                }
              }}
            >
              Duplicate
            </Button>
            {form.status !== "archived" && (
              <Button
                size="sm"
                variant="outline"
                disabled={isBusy}
                onClick={async () => {
                  try {
                    await archiveFormAsync({ formId: form.id });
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
              size="sm"
              variant="destructive"
              disabled={isBusy}
              onClick={async () => {
                if (!confirm("Delete this form permanently?")) return;
                try {
                  await deleteFormAsync({ formId: form.id });
                  toast.success("Form deleted");
                } catch (error: unknown) {
                  toast.error(error instanceof Error ? error.message : "Failed to delete");
                }
              }}
            >
              Delete
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
