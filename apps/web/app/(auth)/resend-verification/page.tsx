import { Logo } from "~/components/logo";
import { ResendVerificationForm } from "~/components/auth/resend-verification-form";

export default function ResendVerificationPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-md flex-col items-center justify-center gap-6">
        <Logo />
        <ResendVerificationForm className="w-full" />
      </div>
    </div>
  );
}
