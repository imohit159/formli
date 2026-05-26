import { trpc } from "~/trpc/client";

export const useSignup = () => {
  const utils = trpc.useUtils();

  const { mutateAsync: createUserWithEmailAndPasswordAsync, isPending } =
    trpc.auth.createUserWithEmailAndPassword.useMutation({
      onSuccess: async () => {
        // cache invalidation
        await utils.auth.getMe.invalidate();
      },
    });

  return { createUserWithEmailAndPasswordAsync, isPending };
};

export const useLogin = () => {
  const utils = trpc.useUtils();

  const { mutateAsync: signInUserWithEmailAndPasswordAsync, isPending } =
    trpc.auth.signInUserWithEmailAndPassword.useMutation({
      onSuccess: async () => {
        await utils.auth.getMe.invalidate();
      },
    });

  return { signInUserWithEmailAndPasswordAsync, isPending };
};

export const useVerifyEmail = () => {
  const utils = trpc.useUtils();

  const { mutateAsync: verifyEmailWithTokenAsync, isPending } =
    trpc.auth.verifyEmailWithToken.useMutation({
      onSuccess: async () => {
        await utils.auth.getMe.invalidate();
      },
    });

  return { verifyEmailWithTokenAsync, isPending };
};

export const useResendVerificationEmail = () => {
  const { mutateAsync: resendVerificationEmailAsync, isPending } =
    trpc.auth.resendVerificationEmail.useMutation();
    // no invalidation needed — doesn't change user state

  return { resendVerificationEmailAsync, isPending };
};

export const useRequestPasswordReset = () => {
  const { mutateAsync: requestPasswordResetAsync, isPending } =
    trpc.auth.requestPasswordReset.useMutation();
    // no invalidation needed — just sends an email

  return { requestPasswordResetAsync, isPending };
};

export const useResetPassword = () => {
  const utils = trpc.useUtils();

  const { mutateAsync: resetPasswordWithTokenAsync, isPending } =
    trpc.auth.resetPasswordWithToken.useMutation({
      onSuccess: async () => {
        await utils.auth.getMe.invalidate();
      },
    });

  return { resetPasswordWithTokenAsync, isPending };
};

export const useUser = () => {
  const { data: user, isLoading, error } = trpc.auth.getMe.useQuery();

  return { user, isLoading, error };
};
