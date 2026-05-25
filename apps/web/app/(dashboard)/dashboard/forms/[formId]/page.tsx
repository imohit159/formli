import { DashboardShell } from "~/components/dashboard/dashboard-shell";
import { FormEditor } from "~/components/forms/form-editor";

export default async function EditFormPage({
  params,
}: {
  params: Promise<{ formId: string }>;
}) {
  const { formId } = await params;

  return (
    <DashboardShell title="Edit form">
      <FormEditor formId={formId} />
    </DashboardShell>
  );
}
