import Link from "next/link";
import { api } from "~/trpc/server";
import { Button } from "~/components/ui/button";

export default async function Home() {
  const { status } = await api.health.getHealth.query();
  return (
    <h1>Status: {status}</h1>
  );
}
