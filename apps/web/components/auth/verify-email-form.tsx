"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useVerifyEmail } from "~/hooks/api/auth";
import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Field, FieldDescription, FieldGroup } from "~/components/ui/field";

type VerifyState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success" }
  | { status: "error"; message: string };

export function VerifyEmailForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");
  const { verifyEmailWithTokenAsync } = useVerifyEmail();
  const [verifyState, setVerifyState] = useState<VerifyState>({ status: "idle" });

  useEffect(() => {
    if (!token) return;

    let cancelled = false;

    void (async () => {
      setVerifyState({ status: "loading" });
      try {
        await verifyEmailWithTokenAsync({ token });
        if (cancelled) return;
        setVerifyState({ status: "success" });
        toast.success("Email verified successfully");
        router.replace("/login");
      } catch (error: unknown) {
        if (cancelled) return;
        const message =
          error instanceof Error ? error.message : "Failed to verify email";
        setVerifyState({ status: "error", message });
        toast.error(message);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token, verifyEmailWithTokenAsync, router]);

  if (!token) {
    return (
      <div className={cn("flex w-full flex-col gap-6", className)} {...props}>
        <Card className="w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-xl">Invalid verification link</CardTitle>
            <CardDescription>
              This link is missing a verification token. Request a new email or sign in.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Button asChild className="w-full">
                <Link href="/login">Go to sign in</Link>
              </Button>
            </FieldGroup>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isLoading = verifyState.status === "loading" || verifyState.status === "idle";
  const isError = verifyState.status === "error";
  const isSuccess = verifyState.status === "success";

  return (
    <div className={cn("flex w-full flex-col gap-6", className)} {...props}>
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">
            {isError
              ? "Verification failed"
              : isSuccess
                ? "Email verified"
                : "Verifying your email"}
          </CardTitle>
          <CardDescription>
            {isLoading && (
              <span className="inline-flex items-center justify-center gap-2">
                <Loader2 className="size-4 animate-spin" />
                Please wait while we confirm your email address…
              </span>
            )}
            {isSuccess && "Redirecting you to sign in…"}
            {isError && verifyState.message}
            {!isLoading && !isSuccess && !isError &&
              "If you are not redirected, you can sign in below."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            {isError && (
              <Field>
                <Button asChild className="w-full" variant="default">
                  <Link href="/resend-verification">
                    Resend verification email
                  </Link>
                </Button>
              </Field>
            )}
            <Field>
              <Button asChild className="w-full" variant={isError ? "outline" : "outline"}>
                <Link href="/login">Go to sign in</Link>
              </Button>
            </Field>
            <FieldDescription className="text-center">
              Already verified?{" "}
              <Link href="/login" className="underline-offset-4 hover:underline">
                Sign in
              </Link>
            </FieldDescription>
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  );
}
