import Link from "next/link";
import { Logo } from "~/components/logo";
import { Button } from "~/components/ui/button";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Forms" },
] as const;

export function DashboardShell({
  children,
  title,
  actions,
}: {
  children: React.ReactNode;
  title?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-6">
            <Logo href="/dashboard" />
            <nav className="hidden items-center gap-1 sm:flex">
              {NAV_ITEMS.map((item) => (
                <Button key={item.href} variant="ghost" size="sm" asChild>
                  <Link href={item.href}>{item.label}</Link>
                </Button>
              ))}
            </nav>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/">Home</Link>
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        {(title || actions) && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            {title ? <h1 className="text-2xl font-semibold tracking-tight">{title}</h1> : <div />}
            {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
