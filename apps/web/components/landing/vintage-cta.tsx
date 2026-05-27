import { Button } from "~/components/ui/button";

export function VintageCTA() {
  return (
    <section className="py-28 md:py-36 bg-parchment relative overflow-hidden border-t border-foreground/5">
      
      {/* Background Texture Grain */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/p6.png')]" />

      {/* Decorative Faded Lotus - Bottom Left Corner */}
      <div className="absolute left-[-50px] bottom-[-50px] w-64 h-64 text-[#3d2b1f]/5 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M50 100 C60 80 70 70 85 70 C100 70 100 85 100 100 Z" />
          <path d="M50 100 C40 80 30 70 15 70 C0 70 0 85 0 100 Z" />
          <path d="M50 100 C50 65 60 50 75 50 C90 50 95 70 100 100 Z" />
          <path d="M50 100 C50 65 40 50 25 50 C10 50 5 70 0 100 Z" />
          <path d="M50 100 C50 50 50 30 50 30 C50 30 65 40 70 60 C75 80 75 100 75 100 Z" />
          <path d="M50 100 C50 50 50 30 50 30 C50 30 35 40 30 60 C25 80 25 100 25 100 Z" />
        </svg>
      </div>

      {/* Decorative Faded Lotus - Bottom Right Corner */}
      <div className="absolute right-[-50px] bottom-[-50px] w-64 h-64 text-[#3d2b1f]/5 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" className="transform scale-x-[-1]">
          <path d="M50 100 C60 80 70 70 85 70 C100 70 100 85 100 100 Z" />
          <path d="M50 100 C40 80 30 70 15 70 C0 70 0 85 0 100 Z" />
          <path d="M50 100 C50 65 60 50 75 50 C90 50 95 70 100 100 Z" />
          <path d="M50 100 C50 65 40 50 25 50 C10 50 5 70 0 100 Z" />
          <path d="M50 100 C50 50 50 30 50 30 C50 30 65 40 70 60 C75 80 75 100 75 100 Z" />
          <path d="M50 100 C50 50 50 30 50 30 C50 30 35 40 30 60 C25 80 25 100 25 100 Z" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
           
           {/* Center Concentric Diamond Medallion */}
           <div className="size-24 mx-auto mb-10 rotate-45 border border-[#3d2b1f]/10 flex items-center justify-center bg-[#fdfaf4] shadow-sm hover:rotate-[225deg] transition-transform duration-[1500ms] ease-in-out cursor-pointer group">
              <div className="size-16 border border-[#3d2b1f]/20 flex items-center justify-center">
                 <div className="size-10 border border-[#c15c2a]/40 flex items-center justify-center">
                    <div className="size-4 bg-[#c15c2a] group-hover:scale-125 transition-transform" />
                 </div>
              </div>
           </div>
           
           <h2 className="text-4xl md:text-6xl font-serif text-[#2d1b0f] font-extrabold mb-8 italic tracking-tight leading-tight">
              Ready to build forms <br />
              <span className="text-[#cbbba0] font-normal not-italic">people love?</span>
           </h2>
           
           <p className="text-lg md:text-xl text-[#5d4037] mb-12 opacity-85 max-w-2xl mx-auto leading-relaxed font-medium">
              Join thousands of teams using Formli to collect better data and build better products.
           </p>
           
           <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" className="h-14 px-10 text-xs font-bold uppercase tracking-widest rounded-none bg-[#3d2b1f] hover:bg-[#201007] text-white shadow-xl shadow-[#2d1b0f]/20 transition-all transform hover:-translate-y-0.5 duration-300">
                Get started free
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 text-xs font-bold uppercase tracking-widest rounded-none border-2 border-[#3d2b1f]/30 hover:border-[#3d2b1f] text-[#3d2b1f] hover:bg-[#3d2b1f]/5 transition-all duration-300">
                Book a demo
              </Button>
           </div>
           
           <p className="mt-12 text-[10px] font-bold uppercase tracking-[0.25em] text-[#3d2b1f]/45">
              No credit card required • 14-day free trial
           </p>
        </div>
      </div>
    </section>
  );
}
