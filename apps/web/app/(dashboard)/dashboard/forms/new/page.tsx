import { DashboardShell } from "~/components/dashboard/dashboard-shell";
import { CreateFormForm } from "~/components/forms/create-form-form";

export default function NewFormPage() {
  return (
    <DashboardShell title="Create form">
      <CreateFormForm />
    </DashboardShell>
  );
}
