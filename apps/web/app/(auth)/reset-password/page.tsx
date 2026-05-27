import { Suspense } from "react";
import { Logo } from "~/components/logo";
import { ResetPasswordForm } from "~/components/auth/reset-password-form";

export default function ResetPasswordPage() {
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
          <ResetPasswordForm className="w-full" />
        </Suspense>
      </div>
    </div>
  );
}
