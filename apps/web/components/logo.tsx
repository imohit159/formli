import Link from "next/link";
import { cn } from "~/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 font-bold text-xl tracking-tight", className)}
    >
      <div className="flex size-7 items-center justify-center rounded-sm bg-primary text-primary-foreground text-sm leading-none">
        <span>F</span>
      </div>
      <span className="leading-none mt-0.5">formli</span>
    </Link>
  );
}
