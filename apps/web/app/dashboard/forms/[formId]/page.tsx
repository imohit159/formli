import Link from "next/link";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { Button } from "~/components/ui/button";
import { FormEditor } from "~/components/forms/form-editor";

export const metadata = {
  title: "Edit Form | Formli",
};

interface EditFormPageProps {
  params: Promise<{
    formId: string;
  }>;
}

export default async function EditFormPage({ params }: EditFormPageProps) {
  const { formId } = await params;

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2">
        <div>
          <Button variant="ghost" size="sm" asChild className="mb-4 -ml-2">
            <Link href="/dashboard">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to dashboard
            </Link>
          </Button>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">Edit Form</h1>
          </div>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" asChild>
            <Link href={`/dashboard/forms/${formId}/responses`}>
              View Responses
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={`/f/${formId}`} target="_blank">
              <ExternalLink className="mr-2 h-4 w-4" />
              Preview
            </Link>
          </Button>
        </div>
      </div>
      
      <FormEditor formId={formId} />
    </div>
  );
}
