import Link from "next/link";
import { Button } from "~/components/ui/button";
import { Logo } from "~/components/logo";

export function VintageHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-foreground/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Logo className="scale-110" />
        
        <nav className="hidden lg:flex items-center gap-10 text-[13px] font-bold uppercase tracking-widest opacity-80">
          <Link href="#product" className="hover:text-primary transition-colors">Product</Link>
          <Link href="#templates" className="hover:text-primary transition-colors">Templates</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
          <Link href="#docs" className="hover:text-primary transition-colors">Docs</Link>
          <Link href="#changelog" className="hover:text-primary transition-colors">Changelog</Link>
        </nav>

        <div className="flex items-center gap-6">
          <Link href="/login" className="text-xs font-bold uppercase tracking-widest opacity-80 hover:opacity-100 transition-opacity">Sign in</Link>
          <Button variant="outline" className="hidden sm:flex border-2 border-foreground/20 rounded-none font-bold uppercase tracking-widest text-[10px] h-10 px-6">
            Book a demo
          </Button>
          <Button className="bg-[#3d2b1f] hover:bg-[#2d1b0f] text-white rounded-none font-bold uppercase tracking-widest text-[10px] h-10 px-6 shadow-lg shadow-black/20">
            Get started free
          </Button>
        </div>
      </div>
    </header>
  );
}
