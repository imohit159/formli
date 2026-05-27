import React from "react";

export function SiteFooter() {
  return (
    <footer className="py-20 border-t border-[#3d2b1f]/10 bg-[#fbf8f0] relative overflow-hidden text-[#5d4037]">
      {/* Texture Grain */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/p6.png')]" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Footnotes Top Content */}
        <div className="flex flex-col lg:flex-row justify-between gap-16 mb-16 pb-16 border-b border-[#3d2b1f]/10">
          
          {/* Logo & Headline */}
          <div className="flex-1 max-w-sm space-y-6">
            <div className="flex items-center gap-3">
              {/* Detailed Terracotta Lotus logo */}
              <div className="text-[#c15c2a] size-8 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-7">
                  <path d="M12 21C16 18 19 14 19 10C19 6 16 3 12 3C8 3 5 6 5 10C5 14 8 18 12 21Z" />
                  <path d="M12 21C14 18 15 14 15 10C15 6 14 3 12 3C10 3 9 6 9 10C9 14 10 18 12 21Z" />
                  <path d="M5 10C8 10 10 8 12 3C14 8 16 10 19 10" />
                </svg>
              </div>
              <span className="font-serif font-extrabold text-2xl tracking-tight text-[#2d1b0f]">
                Formly
              </span>
            </div>
            
            <p className="text-sm leading-relaxed opacity-85 font-medium">
              Forms that feel <span className="italic font-serif text-[#c15c2a]">real.</span> <br />
              Responses that drive <span className="underline decoration-[#c15c2a] decoration-2 underline-offset-4">impact</span>.
            </p>

            <div className="flex gap-4 text-xs font-bold uppercase tracking-wider text-[#3d2b1f]/50">
              <span className="hover:text-[#c15c2a] cursor-pointer transition-colors">Privacy</span>
              <span>•</span>
              <span className="hover:text-[#c15c2a] cursor-pointer transition-colors">Terms</span>
              <span>•</span>
              <span className="hover:text-[#c15c2a] cursor-pointer transition-colors">Security</span>
            </div>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 md:gap-16">
            
            {/* Column 1: Product */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#3d2b1f]/50">Product</h4>
              <ul className="space-y-2.5 text-sm font-semibold">
                {["Features", "Templates", "Pricing", "Integrations"].map((link) => (
                  <li key={link} className="hover:text-[#c15c2a] cursor-pointer transition-colors">
                    {link}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Resources */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#3d2b1f]/50">Resources</h4>
              <ul className="space-y-2.5 text-sm font-semibold">
                {["Documentation", "API Reference", "Changelog", "System Status"].map((link) => (
                  <li key={link} className="hover:text-[#c15c2a] cursor-pointer transition-colors">
                    {link}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Company */}
            <div className="space-y-4 col-span-2 sm:col-span-1">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#3d2b1f]/50">Company</h4>
              <ul className="space-y-2.5 text-sm font-semibold">
                {["About us", "Careers", "Contact", "Press kit"].map((link) => (
                  <li key={link} className="hover:text-[#c15c2a] cursor-pointer transition-colors">
                    {link}
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        {/* Bottom copyright ledge */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 text-xs font-bold uppercase tracking-widest text-[#3d2b1f]/40 text-center sm:text-left">
          <p>© 2026 Formly Inc. All rights reserved.</p>
          
          <div className="flex items-center gap-2">
            <span>Made by builders, for builders</span>
            <div className="size-3.5 text-[#c15c2a] rotate-45">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-full h-full">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2 L12 22 M2 12 L22 12" />
              </svg>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
