import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "~/components/ui/button";
import { FormsList } from "~/components/forms/forms-list";

export const metadata = {
  title: "Dashboard | Formli",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex items-center justify-between px-2">
        <div className="grid gap-1">
          <h1 className="text-3xl font-bold tracking-tight">Forms</h1>
          <p className="text-muted-foreground">Manage your forms and view responses.</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/forms/new">
            <Plus className="mr-2 h-4 w-4" />
            New Form
          </Link>
        </Button>
      </div>
      <FormsList />
    </div>
  );
}
