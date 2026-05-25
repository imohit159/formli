import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Button } from "~/components/ui/button";
import { CreateFormForm } from "~/components/forms/create-form-form";

export const metadata = {
  title: "New Form | Formli",
};

export default function NewFormPage() {
  return (
    <div className="flex flex-col gap-6 py-8">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-4 -ml-2">
          <Link href="/dashboard">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to dashboard
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Create new form</h1>
      </div>
      <CreateFormForm />
    </div>
  );
}
