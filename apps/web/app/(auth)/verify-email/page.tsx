import { Suspense } from "react";
import { Logo } from "~/components/logo";
import { VerifyEmailForm } from "~/components/auth/verify-email-form";

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-md flex-col items-center justify-center gap-6">
        <Logo />
        <Suspense
          fallback={
            <div className="flex w-full items-center justify-center py-12 text-muted-foreground">
              Loading…
            </div>
          }
        >
          <VerifyEmailForm className="w-full" />
        </Suspense>
      </div>
    </div>
  );
}
