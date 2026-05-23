import { trpc } from "~/trpc/client";

export const useSignup = () => {
  const { mutateAsync: createUserWithEmailAndPasswordAsync, isPending } =
    trpc.auth.createUserWithEmailAndPassword.useMutation();

  return { createUserWithEmailAndPasswordAsync, isPending };
};

export const useLogin = () => {
  const { mutateAsync: signInUserWithEmailAndPasswordAsync, isPending } =
    trpc.auth.signInUserWithEmailAndPassword.useMutation();

  return { signInUserWithEmailAndPasswordAsync, isPending };
};

export const useVerifyEmail = () => {
  const { mutateAsync: verifyEmailWithTokenAsync, isPending } =
    trpc.auth.verifyEmailWithToken.useMutation();

  return { verifyEmailWithTokenAsync, isPending };
};

export const useResendVerificationEmail = () => {
  const { mutateAsync: resendVerificationEmailAsync, isPending } =
    trpc.auth.resendVerificationEmail.useMutation();

  return { resendVerificationEmailAsync, isPending };
};

export const useRequestPasswordReset = () => {
  const { mutateAsync: requestPasswordResetAsync, isPending } =
    trpc.auth.requestPasswordReset.useMutation();

  return { requestPasswordResetAsync, isPending };
};

export const useResetPassword = () => {
  const { mutateAsync: resetPasswordWithTokenAsync, isPending } =
    trpc.auth.resetPasswordWithToken.useMutation();

  return { resetPasswordWithTokenAsync, isPending };
};
