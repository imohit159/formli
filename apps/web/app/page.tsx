import Link from "next/link";
import { api } from "~/trpc/server";
import { Button } from "~/components/ui/button";
import { MadhubaniHeroVisual } from "~/components/madhubani-hero-visual";

export default async function Home() {
  const { status } = await api.health.getHealth.query();
  return (
    <main className="flex min-h-screen flex-col items-center bg-[#FDF8E1] px-4 py-20 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#E63946]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#2A9D8F]/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-5xl text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-sm font-bold tracking-widest text-[#4A3728] uppercase bg-[#F1C40F]/30 rounded-lg border-2 border-[#4A3728]/20 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#E63946] animate-pulse"></span>
          Immersive Workflow Infrastructure
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-[#4A3728] mb-8 leading-[0.9]">
          FORMLI — <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E63946] via-[#4A3728] to-[#2A9D8F]">
            BORN IN BIHAR.
          </span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-xl md:text-2xl text-[#4A3728]/70 leading-relaxed mb-12 font-medium italic">
          "Forms are not documents. They are structured business interactions." <br />
          Experience the first immersive form platform designed with the soul of Madhubani art.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button size="lg" className="bg-[#4A3728] hover:bg-[#32251B] text-white px-10 h-16 text-xl font-bold rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95" asChild>
            <Link href="/dashboard">Enter Creator Dashboard</Link>
          </Button>
          <Button size="lg" variant="outline" className="border-4 border-[#4A3728] text-[#4A3728] px-10 h-16 text-xl font-bold rounded-2xl hover:bg-[#4A3728] hover:text-white transition-all shadow-lg" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </div>

      {/* The Immersive Visual */}
      <div className="w-full max-w-7xl px-4 relative z-10">
        <MadhubaniHeroVisual />
      </div>

      {/* Footer / Status */}
      <div className="mt-32 text-center relative z-10">
        <div className="flex flex-wrap justify-center gap-12 items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
           <div className="flex flex-col items-center">
              <span className="text-4xl font-black text-[#4A3728]">MITHILA</span>
              <span className="text-xs tracking-[0.4em] font-bold text-[#E63946]">OPERATIONS</span>
           </div>
           <div className="flex flex-col items-center">
              <span className="text-4xl font-black text-[#4A3728]">MAGADH</span>
              <span className="text-xs tracking-[0.4em] font-bold text-[#2A9D8F]">WORKFLOWS</span>
           </div>
           <div className="flex flex-col items-center">
              <span className="text-4xl font-black text-[#4A3728]">BIHAR</span>
              <span className="text-xs tracking-[0.4em] font-bold text-[#F1C40F]">TECH HUB</span>
           </div>
        </div>
        
        <div className="mt-16 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/50 border border-[#4A3728]/10 text-[10px] font-bold tracking-widest text-[#4A3728]/50 uppercase">
           System Status: {status} • Build 2026.05.25
        </div>
      </div>

      {/* Decorative Side Borders (Mobile Hidden) */}
      <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-4 bg-[#4A3728] opacity-10"></div>
      <div className="hidden lg:block fixed right-0 top-0 bottom-0 w-4 bg-[#4A3728] opacity-10"></div>
    </main>
  );
}
