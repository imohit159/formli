"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import Link from "next/link"
import { toast } from "sonner"
import { useSignup } from "~/hooks/api/auth"
import { cn } from "~/lib/utils"
import { Button } from "~/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field"
import { Input } from "~/components/ui/input"

type SignupFormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { createUserWithEmailAndPasswordAsync, isPending } = useSignup();
  const [signupSuccess, setSignupSuccess] = useState<{ email: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: SignupFormValues) => {
    try {
      const { id } = await createUserWithEmailAndPasswordAsync({
        email: values.email,
        fullName: values.name,
        password: values.password,
      });
      if (id) {
        setSignupSuccess({ email: values.email });
        toast.success("Please verify your email to continue");
      } else {
        toast.error("Failed to create user");
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to create user");
    }
  };

  if (signupSuccess) {
    return (
      <div className={cn("flex w-full flex-col gap-6", className)} {...props}>
        <Card className="w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-xl">Account created</CardTitle>
            <CardDescription>
              Please verify your email before signing in.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div
              role="status"
              className="rounded-md border border-amber-500/40 bg-amber-500/10 p-4 text-center text-sm"
            >
              <p className="font-medium text-amber-950 dark:text-amber-50">
                We sent a verification link to{" "}
                <span className="font-semibold">{signupSuccess.email}</span>.
              </p>
              <p className="mt-2 text-muted-foreground">
                Check your inbox and click the link to activate your account.
              </p>
            </div>
            <FieldGroup className="mt-6">
              <Button asChild className="w-full">
                <Link href="/login">Go to sign in</Link>
              </Button>
              <FieldDescription className="text-center">
                Didn&apos;t receive the email?{" "}
                <Link
                  href={`/resend-verification?email=${encodeURIComponent(signupSuccess.email)}`}
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Resend verification email
                </Link>
              </FieldDescription>
            </FieldGroup>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Create your account</CardTitle>
          <CardDescription>
            Enter your email below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Full Name</FieldLabel>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  {...register("name", { required: "Full name is required" })}
                />
                {errors.name && (
                  <FieldDescription className="text-destructive">
                    {errors.name.message}
                  </FieldDescription>
                )}
              </Field>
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
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input
                      id="password"
                      type="password"
                      {...register("password", {
                        required: "Password is required",
                        minLength: { value: 8, message: "Must be at least 8 characters" },
                      })}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="confirmPassword">
                      Confirm Password
                    </FieldLabel>
                    <Input
                      id="confirmPassword"
                      type="password"
                      {...register("confirmPassword", {
                        required: "Please confirm your password",
                      })}
                    />
                  </Field>
                </Field>
                <FieldDescription>
                  Must be at least 8 characters long.
                </FieldDescription>
                {errors.password && (
                  <FieldDescription className="text-destructive">
                    {errors.password.message}
                  </FieldDescription>
                )}
                {errors.confirmPassword && (
                  <FieldDescription className="text-destructive">
                    {errors.confirmPassword.message}
                  </FieldDescription>
                )}
              </Field>
              <Field>
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Creating account…" : "Create Account"}
                </Button>
                <FieldDescription className="text-center">
                  Already have an account?{" "}
                  <Link href="/login" className="underline-offset-4 hover:underline">
                    Sign in
                  </Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  )
}
