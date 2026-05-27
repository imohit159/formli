import { useRouter } from "next/navigation";

import { trpc } from "~/trpc/client";

/**
 * Hook to handle user registration with email and password.
 * 
 * @returns {object} An object containing:
 * - `createUserWithEmailAndPasswordAsync`: Function to trigger the signup mutation.
 * - `isPending`: Boolean indicating if the mutation is currently in progress.
 */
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

/**
 * Hook to handle user login with email and password.
 * 
 * @returns {object} An object containing:
 * - `signInUserWithEmailAndPasswordAsync`: Function to trigger the login mutation.
 * - `isPending`: Boolean indicating if the mutation is currently in progress.
 */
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

/**
 * Hook to handle email verification using a token.
 * 
 * @returns {object} An object containing:
 * - `verifyEmailWithTokenAsync`: Function to trigger the email verification mutation.
 * - `isPending`: Boolean indicating if the mutation is currently in progress.
 */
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

/**
 * Hook to handle resending the verification email.
 * 
 * @returns {object} An object containing:
 * - `resendVerificationEmailAsync`: Function to trigger the resend mutation.
 * - `isPending`: Boolean indicating if the mutation is currently in progress.
 */
export const useResendVerificationEmail = () => {
  const { mutateAsync: resendVerificationEmailAsync, isPending } =
    trpc.auth.resendVerificationEmail.useMutation();
    // no invalidation needed — doesn't change user state

  return { resendVerificationEmailAsync, isPending };
};

/**
 * Hook to request a password reset email.
 * 
 * @returns {object} An object containing:
 * - `requestPasswordResetAsync`: Function to trigger the password reset request.
 * - `isPending`: Boolean indicating if the mutation is currently in progress.
 */
export const useRequestPasswordReset = () => {
  const { mutateAsync: requestPasswordResetAsync, isPending } =
    trpc.auth.requestPasswordReset.useMutation();
    // no invalidation needed — just sends an email

  return { requestPasswordResetAsync, isPending };
};

/**
 * Hook to handle resetting a user's password using a token.
 * 
 * @returns {object} An object containing:
 * - `resetPasswordWithTokenAsync`: Function to trigger the password reset mutation.
 * - `isPending`: Boolean indicating if the mutation is currently in progress.
 */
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

/**
 * Hook to fetch the currently authenticated user's data.
 * 
 * @returns {object} An object containing:
 * - `user`: The user data if authenticated, otherwise undefined.
 * - `isLoading`: Boolean indicating if the query is currently fetching.
 * - `isAuthenticated`: Boolean indicating if a user is logged in.
 * - `error`: Any error encountered during fetching.
 */
export const useUser = () => {
  const { data: user, isLoading, error } = trpc.auth.getMe.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
  });

  return { user, isLoading, isAuthenticated: !!user, error };
};

/**
 * Hook to handle user logout and session revocation.
 * 
 * @returns {object} An object containing:
 * - `logout`: Function to perform the logout operation.
 * - `isPending`: Boolean indicating if the logout mutation is in progress.
 */
export const useLogout = () => {
  const utils = trpc.useUtils();
  const router = useRouter();

  const { mutateAsync: revokeSessionAsync, isPending } =
    trpc.sessions.revoke.useMutation({
      onSuccess: async () => {
        await utils.auth.getMe.invalidate();
        await utils.sessions.list.invalidate();
        router.push("/");
      },
    });

  const logout = async () => {
    const sessions = await utils.sessions.list.fetch();
    const current = sessions.find((s) => s.isCurrent);

    if (!current) {
      await utils.auth.getMe.invalidate();
      router.push("/");
      return;
    }

    await revokeSessionAsync({ sessionId: current.id });
  };

  return { logout, isPending };
};
