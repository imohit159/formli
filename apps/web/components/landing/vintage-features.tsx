import React from "react";

// 1. Detailed Lotus SVG
function LotusIcon() {
  return (
    <svg className="size-8 text-[#c15c2a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21C16 18 19 14 19 10C19 6 16 3 12 3C8 3 5 6 5 10C5 14 8 18 12 21Z" />
      <path d="M12 21C14 18 15 14 15 10C15 6 14 3 12 3C10 3 9 6 9 10C9 14 10 18 12 21Z" />
      <path d="M5 10C8 10 10 8 12 3C14 8 16 10 19 10" />
      <path d="M7 14C10 16 12 17 12 17C12 17 14 16 17 14" />
      <path d="M9 7C10.5 8.5 12 9 12 9C12 9 13.5 8.5 15 7" />
    </svg>
  );
}

// 2. Intricate Mandala / Chakra Spoke SVG
function MandalaIcon() {
  return (
    <svg className="size-8 text-[#c15c2a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="3" />
      {/* Radial Spokes */}
      <path d="M12 2 L12 22 M2 12 L22 12 M5 5 L19 19 M5 19 L19 5" />
      {/* Decorative inner spoke links */}
      <path d="M12 5 L19 12 L12 19 L5 12 Z" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

// 3. Historic Temple Dome / Shikhara Outline SVG
function TempleDomeIcon() {
  return (
    <svg className="size-8 text-[#c15c2a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      {/* Main Dome Arch */}
      <path d="M12 2 C10 6 6 10 6 14 C6 18 8 20 12 20 C16 20 18 18 18 14 C18 10 14 6 12 2 Z" />
      {/* Dome Top Spire */}
      <path d="M12 2 L12 0" />
      {/* Inner Rib Arches */}
      <path d="M12 2 C11 6 9 10 9 14 C9 17 10.5 19 12 19 C13.5 19 15 17 15 14 C15 10 13 6 12 2 Z" />
      {/* Base Foundation Ledge */}
      <path d="M3 20 L21 20 M2 22 L22 22" />
      {/* Pillar details */}
      <path d="M7 20 L7 22 M17 20 L17 22 M12 20 L12 22" />
    </svg>
  );
}

// 4. Ornate Medallion Shield SVG
function ShieldIcon() {
  return (
    <svg className="size-8 text-[#c15c2a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 22 C18 20 20 14 20 9 C20 4 15 2 12 2 C9 2 4 4 4 9 C4 14 6 20 12 22 Z" />
      <path d="M12 20 C16.5 18.5 18 13.5 18 9 C18 5 14.5 3.5 12 3.5 C9.5 3.5 6 5 6 9 C6 13.5 7.5 18.5 12 20 Z" fill="currentColor" fillOpacity="0.05" />
      {/* Inner floral/star element */}
      <path d="M12 7 L13.5 10.5 L17 12 L13.5 13.5 L12 17 L10.5 13.5 L7 12 L10.5 10.5 Z" />
    </svg>
  );
}

export function VintageFeatures() {
  const features = [
    {
      title: "Conversational Forms",
      description: "Create one question at a time experiences that convert better.",
      icon: LotusIcon,
      preview: (
        <div className="p-5 border border-[#3d2b1f]/10 bg-white/60 rounded flex flex-col justify-center h-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
          <span className="text-[10px] font-bold text-[#c15c2a] uppercase tracking-wider">What's your role?</span>
          <div className="mt-4 border-b-2 border-[#3d2b1f]/20 flex items-center justify-between pb-2">
            <span className="text-xs text-[#3d2b1f]/50 font-medium">Type your answer here...</span>
            <div className="size-7 bg-[#3d2b1f] hover:bg-[#201007] rounded flex items-center justify-center cursor-pointer transition-colors shadow shadow-black/10">
              <span className="text-[10px] font-bold text-white">→</span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Powerful Logic",
      description: "Show the right questions to the right people dynamically.",
      icon: MandalaIcon,
      preview: (
        <div className="p-4 border border-[#3d2b1f]/10 bg-white/60 rounded flex flex-col justify-center h-full gap-2.5 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
          {/* Conditional Branch Widget */}
          <div className="p-2 border border-[#3d2b1f]/10 bg-white rounded-sm flex items-center gap-2 shadow-sm">
            <div className="px-2 py-0.5 bg-[#c15c2a]/10 text-[#c15c2a] text-[8px] font-bold uppercase rounded-sm border border-[#c15c2a]/20">
              IF
            </div>
            <span className="text-[9.5px] font-semibold text-[#3d2b1f]">Company size is 50+</span>
          </div>
          
          <div className="ml-5 pl-4 border-l-2 border-[#c15c2a]/40 py-0.5 relative">
            {/* Arrow connecting logic */}
            <div className="absolute top-1/2 left-0 w-3 h-px bg-[#c15c2a]/40" />
            <div className="p-2 border border-[#3d2b1f]/10 bg-white rounded-sm shadow-sm">
              <span className="text-[9.5px] font-semibold text-[#3d2b1f]/75">Show question: <span className="italic text-[#c15c2a]">Department</span></span>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Collect Anything",
      description: "Text, files, payments, signatures, ratings, and more.",
      icon: TempleDomeIcon,
      preview: (
        <div className="p-4 border border-[#3d2b1f]/10 bg-white/60 rounded h-full grid grid-cols-4 gap-2 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
          {[
            { label: "Text", glyph: "T" },
            { label: "Mail", glyph: "✉" },
            { label: "Date", glyph: "📅" },
            { label: "File", glyph: "⇡" },
            { label: "Sign", glyph: "✍" },
            { label: "Rate", glyph: "★" },
            { label: "Pay", glyph: "$" },
            { label: "Num", glyph: "#" }
          ].map((item, idx) => (
            <div key={idx} className="aspect-square border border-[#3d2b1f]/10 bg-white rounded-sm flex flex-col items-center justify-center gap-0.5 hover:border-[#c15c2a] cursor-pointer transition-all shadow-sm group">
              <span className="text-xs text-[#c15c2a] group-hover:scale-110 transition-transform">{item.glyph}</span>
              <span className="text-[7.5px] font-bold text-[#3d2b1f]/40 uppercase tracking-tighter">{item.label}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Workflows & Integrations",
      description: "Send data where it needs to go instantly. Automatically.",
      icon: ShieldIcon,
      preview: (
        <div className="p-4 border border-[#3d2b1f]/10 bg-white/60 rounded h-full grid grid-cols-4 gap-2.5 items-center justify-center shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
          {[
            { name: "Slack", color: "bg-[#4a154b]/5 text-[#4a154b]", logo: "💬" },
            { name: "Notion", color: "bg-black/5 text-black", logo: "🖿" },
            { name: "Sheets", color: "bg-[#0f9d58]/5 text-[#0f9d58]", logo: "📊" },
            { name: "Zapier", color: "bg-[#ff4f00]/5 text-[#ff4f00]", logo: "🗲" },
            { name: "Hubspot", color: "bg-[#ff7a59]/5 text-[#ff7a59]", logo: "◈" },
            { name: "Airtable", color: "bg-[#18bfff]/5 text-[#18bfff]", logo: "⊞" },
            { name: "Github", color: "bg-slate-900/5 text-slate-900", logo: "🐙" },
            { name: "Custom", color: "bg-[#3d2b1f]/5 text-[#3d2b1f]", logo: "⚙" }
          ].map((item, idx) => (
            <div key={idx} className={`aspect-square rounded ${item.color} border border-[#3d2b1f]/5 flex flex-col items-center justify-center gap-0.5 hover:shadow-md cursor-pointer transition-all`}>
              <span className="text-sm">{item.logo}</span>
              <span className="text-[7px] font-bold uppercase tracking-tighter opacity-60">{item.name}</span>
            </div>
          ))}
        </div>
      )
    }
  ];

  return (
    <section className="py-28 md:py-36 relative overflow-hidden bg-parchment">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/p6.png')]" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Features Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="paper-shadow bg-[#fdfaf4] p-6 rounded flex flex-col hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 transform">
              
              {/* Feature Icon Container */}
              <div className="size-16 rounded-xl bg-[#c15c2a]/5 border border-[#c15c2a]/10 flex items-center justify-center mb-8 shadow-sm">
                <f.icon />
              </div>
              
              {/* Feature Copy */}
              <h3 className="text-2xl font-serif font-extrabold text-[#2d1b0f] mb-4 italic tracking-tight">
                {f.title}
              </h3>
              
              <p className="text-sm text-[#5d4037]/80 leading-relaxed mb-8 font-medium">
                {f.description}
              </p>
              
              {/* Feature Simulated Viewport */}
              <div className="flex-1 bg-[#3d2b1f]/5 rounded border border-[#3d2b1f]/5 p-3 min-h-[190px] flex flex-col justify-between">
                {f.preview}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
