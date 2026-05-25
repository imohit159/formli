import Link from "next/link";
import { DashboardShell } from "~/components/dashboard/dashboard-shell";
import { FormsList } from "~/components/forms/forms-list";
import { Button } from "~/components/ui/button";

export default function DashboardPage() {
  return (
    <DashboardShell
      title="Your forms"
      actions={
        <Button asChild>
          <Link href="/dashboard/forms/new">New form</Link>
        </Button>
      }
    >
      <FormsList />
    </DashboardShell>
  );
}
