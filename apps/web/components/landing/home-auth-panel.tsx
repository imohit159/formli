"use client";

import Link from "next/link";

import { useLogout, useUser } from "~/hooks/api/auth";

export function HomeAuthPanel() {
  const { user, isLoading, isAuthenticated, error } = useUser();
  const { logout, isPending } = useLogout();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      {!isAuthenticated ? (
        <Link href="/login">Login</Link>
      ) : (
        <>
          <button type="button" onClick={() => logout()} disabled={isPending}>
            {isPending ? "Logging out..." : "Logout"}
          </button>
          <pre>{JSON.stringify(user, null, 2)}</pre>
        </>
      )}
      {error && !isAuthenticated && (
        <pre>{JSON.stringify({ message: error.message }, null, 2)}</pre>
      )}
    </div>
  );
}
