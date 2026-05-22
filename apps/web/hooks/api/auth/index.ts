import { trpc } from "~/trpc/client";

export const useSignup = () => {
  const {
    mutateAsync: createUserWithEmailAndPasswordAsync,
    mutate: createUserWithEmailAndPassword,
    error,
    failureCount,
    isError,
    isSuccess,
    isIdle,
    status,
  } = trpc.auth.createUserWithEmailAndPassword.useMutation();

  return {
    createUserWithEmailAndPasswordAsync,
    createUserWithEmailAndPassword,
    error,
    failureCount,
    isError,
    isSuccess,
    isIdle,
    status,
  };
};
export const useLogin = () => {
  const {
    mutateAsync: loginUserWithEmailAndPasswordAsync,
    mutate: loginUserWithEmailAndPassword,
    error,
    failureCount,
    isError,
    isSuccess,
    isIdle,
    status,
  } = trpc.auth.loginUserWithEmailAndPassword.useMutation();

  return {
    loginUserWithEmailAndPasswordAsync,
    loginUserWithEmailAndPassword,
    error,
    failureCount,
    isError,
    isSuccess,
    isIdle,
    status,
  };
};
