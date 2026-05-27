export function VintageTrustBar() {
  const partners = [
    "Linear", "Vercel", "Framer", "Supabase", "Raycast", "Lemon Squeezy"
  ];

  return (
    <section className="py-14 border-y border-[#3d2b1f]/10 bg-[#f5f0e1]/40 relative">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/p6.png')]" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Ornate trust heading with decorative horizontal arrows */}
        <div className="flex items-center justify-center gap-6 mb-12">
          {/* Left Decorative Arrow */}
          <div className="hidden sm:flex items-center gap-1 opacity-30 text-[#3d2b1f]">
            <div className="h-px w-20 bg-current" />
            <span className="text-xs">⇾</span>
          </div>

          <p className="text-center text-[11px] font-bold uppercase tracking-[0.35em] text-[#3d2b1f]/50 flex items-center justify-center gap-3">
            <span className="text-[#c15c2a]">❖</span>
            Trusted by modern teams
            <span className="text-[#c15c2a]">❖</span>
          </p>

          {/* Right Decorative Arrow */}
          <div className="hidden sm:flex items-center gap-1 opacity-30 text-[#3d2b1f]">
            <span className="text-xs">⇽</span>
            <div className="h-px w-20 bg-current" />
          </div>
        </div>

        {/* Partners Row */}
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 md:gap-x-20 opacity-70 hover:opacity-90 transition-opacity duration-500">
          {partners.map((p, idx) => (
            <div key={p} className="flex items-center gap-3 group cursor-default">
              
              {/* Custom Mini-Mandala Spoke Spacer */}
              <div className="size-4 flex items-center justify-center text-[#c15c2a] group-hover:rotate-90 transition-transform duration-500">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-3.5">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2 L12 22 M2 12 L22 12 M5 5 L19 19 M5 19 L19 5" />
                </svg>
              </div>

              {/* Stylized Partner Text */}
              <span className="font-serif font-extrabold text-xl tracking-tight text-[#3d2b1f] hover:text-[#c15c2a] transition-colors duration-300">
                {p}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
