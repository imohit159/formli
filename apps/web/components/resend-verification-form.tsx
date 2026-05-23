"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useResendVerificationEmail } from "~/hooks/api/auth";
import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field";
import { Input } from "~/components/ui/input";

type ResendVerificationFormValues = {
  email: string;
};

export function ResendVerificationForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const searchParams = useSearchParams();
  const emailFromQuery = searchParams.get("email") ?? "";
  const isPostSignup = searchParams.get("sent") === "1";

  const { resendVerificationEmailAsync, isPending } = useResendVerificationEmail();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResendVerificationFormValues>({
    defaultValues: {
      email: emailFromQuery,
    },
  });

  const onSubmit = async (values: ResendVerificationFormValues) => {
    try {
      const { message } = await resendVerificationEmailAsync({
        email: values.email,
      });
      toast.success(message);
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to resend verification email";
      toast.error(errorMessage);
    }
  };

  return (
    <div className={cn("flex w-full flex-col gap-6", className)} {...props}>
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">
            {isPostSignup ? "Check your email" : "Resend verification email"}
          </CardTitle>
          <CardDescription>
            {isPostSignup
              ? "We sent a verification link to your email. Didn't get it? Enter your email below to send another."
              : "Enter your email and we'll send you a new verification link."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  {...register("email", { required: "Email is required" })}
                />
                {errors.email && (
                  <FieldDescription className="text-destructive">
                    {errors.email.message}
                  </FieldDescription>
                )}
              </Field>
              <Field>
                <Button type="submit" className="w-full" disabled={isPending}>
                  {isPending ? "Sending…" : "Resend verification email"}
                </Button>
                <FieldDescription className="text-center">
                  Already verified?{" "}
                  <Link href="/login" className="underline-offset-4 hover:underline">
                    Sign in
                  </Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
