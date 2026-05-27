import { Button } from "~/components/ui/button";

export function VintageHero() {
  return (
    <section className="relative pt-24 pb-28 md:pt-36 md:pb-44 bg-parchment overflow-hidden border-b border-foreground/5">
      {/* Historic Background Watermark / Motif */}
      <div className="absolute top-12 right-[-10%] w-[600px] h-[600px] opacity-[0.04] pointer-events-none -z-10 select-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-[#3d2b1f] w-full h-full">
          {/* Detailed Shikhara / Temple Dome Sketch */}
          <path d="M50 5 L55 15 L45 15 Z" />
          <path d="M45 15 C45 15 35 45 35 60 C35 75 35 95 35 95 L65 95 C65 95 65 75 65 60 C65 45 55 15 55 15 Z" />
          <path d="M35 35 L65 35 M35 50 L65 50 M35 65 L65 65 M35 80 L65 80" />
          <circle cx="50" cy="25" r="4" />
          <circle cx="50" cy="42" r="6" />
          <circle cx="50" cy="58" r="8" />
          {/* Lotus flower base */}
          <path d="M25 95 C35 90 40 85 50 85 C60 85 65 90 75 95" />
        </svg>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Heading and copy */}
          <div className="flex-1 max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 border border-[#3d2b1f]/20 bg-[#3d2b1f]/5 text-[#3d2b1f] text-[11px] font-bold uppercase tracking-[0.25em] rounded-sm">
              <span className="text-[#c15c2a]">❖</span>
              Developer friendly. Production ready.
              <span className="text-[#c15c2a]">❖</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-[#2d1b0f] leading-[1.05] mb-8 font-extrabold tracking-tight">
              Forms that feel <span className="italic font-serif font-normal text-[#c15c2a]">real.</span> <br />
              Responses that drive <span className="underline decoration-[#c15c2a] decoration-4 underline-offset-8">impact</span><span className="text-[#c15c2a]">.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#5d4037] mb-12 leading-relaxed opacity-95 max-w-xl font-medium">
              Create conversational forms, collect real data, and automate workflows — all in one powerful platform.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <Button size="lg" className="h-14 px-10 text-xs font-bold uppercase tracking-widest rounded-none bg-[#3d2b1f] hover:bg-[#201007] text-white shadow-xl shadow-[#2d1b0f]/20 transition-all duration-300 transform hover:-translate-y-0.5">
                Get started free
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-10 text-xs font-bold uppercase tracking-widest rounded-none border-2 border-[#3d2b1f]/30 hover:border-[#3d2b1f] hover:bg-[#3d2b1f]/5 text-[#3d2b1f] transition-all duration-300">
                View templates
              </Button>
            </div>

            {/* Badges / Stats under Hero */}
            <div className="mt-20 flex flex-wrap gap-x-12 gap-y-6">
              
              {/* Badge 1: Trial */}
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full border border-[#3d2b1f]/10 bg-[#f5f5dc] flex items-center justify-center text-[#c15c2a]">
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    {/* Organic Lotus Flower Icon */}
                    <path d="M12 21C16 18 19 14 19 10C19 6 16 3 12 3C8 3 5 6 5 10C5 14 8 18 12 21Z" />
                    <path d="M12 21C14 18 15 14 15 10C15 6 14 3 12 3C10 3 9 6 9 10C9 14 10 18 12 21Z" />
                    <path d="M5 10C8 10 10 8 12 3C14 8 16 10 19 10" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#3d2b1f]">14-day free trial</span>
                  <span className="text-[11px] text-[#5d4037]/75">No credit card required</span>
                </div>
              </div>

              {/* Badge 2: Loved by builders */}
              <div className="flex items-center gap-4 border-l border-[#3d2b1f]/10 pl-0 md:pl-12">
                <div className="size-10 rounded-full border border-[#3d2b1f]/10 bg-[#f5f5dc] flex items-center justify-center text-[#c15c2a]">
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    {/* Concentric spoke chakra wheel */}
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 3 L12 21 M3 12 L21 12 M5.6 5.6 L18.4 18.4 M5.6 18.4 L18.4 5.6" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#3d2b1f]">Loved by builders</span>
                  <span className="text-[11px] text-[#5d4037]/75">4.9/5 from 1200+ users</span>
                </div>
              </div>

              {/* Badge 3: Developer first */}
              <div className="flex items-center gap-4 border-l border-[#3d2b1f]/10 pl-0 md:pl-12">
                <div className="size-10 rounded-full border border-[#3d2b1f]/10 bg-[#f5f5dc] flex items-center justify-center text-[#c15c2a] font-serif text-sm font-bold">
                  {"{ }"}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#3d2b1f]">Developer first</span>
                  <span className="text-[11px] text-[#5d4037]/75">API, SDKs, Webhooks</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Carved Stone Preview Frame */}
          <div className="flex-1 w-full lg:w-auto relative">
            
            {/* The Thick Stone Window Frame */}
            <div className="stone-frame rounded-md bg-[#eee7db] min-h-[520px] overflow-hidden flex flex-col shadow-2xl">
              
              {/* Dynamic warm radial ambient light overlay matching the Diya lamp's glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(251,146,60,0.18)_0%,rgba(251,146,60,0.02)_65%,rgba(0,0,0,0)_100%)] pointer-events-none z-20 animate-flame-pulse" />
              
              {/* Top Editor Control Bar */}
              <div className="p-4 border-b border-[#3d2b1f]/10 flex items-center justify-between bg-white/40 z-10">
                <div className="flex items-center gap-4">
                  <div className="size-5 rounded-sm bg-[#c15c2a]/20 border border-[#c15c2a]/40 flex items-center justify-center">
                    <span className="text-[10px] text-[#c15c2a] font-bold">❖</span>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#3d2b1f]">Feedback Form</span>
                  <span className="text-[9px] bg-[#3d2b1f]/10 text-[#3d2b1f] px-2 py-0.5 rounded font-bold uppercase tracking-widest">Draft</span>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="size-6 rounded bg-black/5 hover:bg-black/10 flex items-center justify-center cursor-pointer transition-colors">
                    <svg className="size-3 text-[#3d2b1f]/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                  <div className="h-7 px-3 bg-[#3d2b1f] hover:bg-[#201007] text-white rounded text-[10px] font-bold uppercase tracking-widest flex items-center cursor-pointer transition-colors shadow-md">
                    Publish
                  </div>
                </div>
              </div>
              
              {/* Form Editor Compartment Layout */}
              <div className="flex-1 flex z-10">
                {/* Editor Sidebar */}
                <div className="w-48 border-r border-[#3d2b1f]/10 p-4 hidden sm:flex flex-col gap-5 bg-white/20">
                  <div className="h-8 w-full border border-[#3d2b1f]/20 bg-[#3d2b1f] text-white flex items-center justify-center text-[10px] font-bold uppercase tracking-wider shadow-sm cursor-pointer hover:bg-[#201007] transition-all">
                    + Add block
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#3d2b1f]/40 mb-1">Blocks</span>
                    {[
                      { name: "Welcome screen", icon: "❖" },
                      { name: "Short text", icon: "T" },
                      { name: "Multiple choice", icon: "⁘" },
                      { name: "Email", icon: "✉" },
                      { name: "Rating", icon: "★" },
                      { name: "File upload", icon: "⇡" },
                      { name: "Thank you screen", icon: "✓" }
                    ].map((block, idx) => (
                      <div key={block.name} className={`flex items-center justify-between p-2 rounded text-[11px] font-medium transition-colors cursor-pointer ${idx === 2 ? 'bg-[#3d2b1f]/10 text-[#3d2b1f] font-bold border-l-2 border-[#c15c2a]' : 'text-[#3d2b1f]/75 hover:bg-black/5'}`}>
                        <div className="flex items-center gap-2">
                          <span className="text-[#c15c2a] w-3 text-center">{block.icon}</span>
                          <span>{block.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Main Interactive Form Body */}
                <div className="flex-1 p-6 md:p-10 flex flex-col justify-center bg-[#fdfaf4]/50">
                  <div className="max-w-md mx-auto w-full flex flex-col">
                    <div className="size-12 rounded-lg bg-[#c15c2a]/10 border border-[#c15c2a]/20 mb-6 flex items-center justify-center shadow-inner">
                      <span className="text-xl text-[#c15c2a]">❖</span>
                    </div>
                    
                    <h4 className="text-2xl font-serif text-[#2d1b0f] font-bold mb-2 italic">How did you hear about us?</h4>
                    <p className="text-xs text-[#5d4037]/60 mb-8 font-medium">Choose one option below to continue</p>
                    
                    <div className="w-full space-y-3">
                      {[
                        { label: "Google", key: "A" },
                        { label: "Social media", key: "B" },
                        { label: "Friend or colleague", key: "C" },
                        { label: "Other (please specify)", key: "D" }
                      ].map((opt, idx) => (
                        <div key={opt.label} className={`border-2 rounded bg-white/60 flex items-center justify-between p-3.5 text-xs font-semibold text-[#3d2b1f] cursor-pointer transition-all duration-300 group hover:bg-[#3d2b1f]/5 ${idx === 1 ? 'border-[#c15c2a] bg-white shadow-md' : 'border-[#3d2b1f]/10'}`}>
                          <div className="flex items-center">
                            <div className={`size-5 rounded-full border-2 mr-3 flex items-center justify-center transition-colors ${idx === 1 ? 'border-[#c15c2a]' : 'border-[#3d2b1f]/20 group-hover:border-[#3d2b1f]/40'}`}>
                              {idx === 1 && <div className="size-2 rounded-full bg-[#c15c2a]" />}
                            </div>
                            <span>{opt.label}</span>
                          </div>
                          <span className={`text-[9px] border rounded px-1.5 py-0.5 font-bold uppercase ${idx === 1 ? 'border-[#c15c2a] text-[#c15c2a] bg-[#c15c2a]/5' : 'border-[#3d2b1f]/10 text-[#3d2b1f]/40'}`}>
                            Key {opt.key}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Control Ledge */}
              <div className="p-4 border-t border-[#3d2b1f]/10 flex items-center justify-between bg-white/40 z-10 text-[10px] font-bold uppercase tracking-widest text-[#3d2b1f]/60">
                <div className="flex gap-5">
                  <span className="hover:text-[#c15c2a] cursor-pointer transition-colors">Logic</span>
                  <span className="hover:text-[#c15c2a] cursor-pointer transition-colors">Settings</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex gap-2 border border-[#3d2b1f]/10 rounded bg-[#f5f5dc]/50 p-0.5">
                    <span className="px-1.5 py-0.5 bg-white text-[#3d2b1f] rounded-sm text-[8px] shadow-sm">✉</span>
                    <span className="px-1.5 py-0.5 text-[#3d2b1f]/40 text-[8px]">📱</span>
                    <span className="px-1.5 py-0.5 text-[#3d2b1f]/40 text-[8px]">🖥</span>
                  </div>
                  <span className="text-[#3d2b1f]/80 bg-[#3d2b1f]/10 px-2.5 py-1 rounded cursor-pointer hover:bg-[#3d2b1f]/20 transition-all">
                    🛈 Help
                  </span>
                </div>
              </div>

            </div>

            {/* Glowing Clay Diya Lamp Placed At Bottom Right Corner */}
            <div className="absolute right-[-16px] bottom-[-22px] z-30 select-none pointer-events-none flex flex-col items-center">
              
              {/* Rising Heat Smoke Effect */}
              <div className="w-1.5 h-10 bg-gradient-to-t from-orange-400/0 via-white/10 to-transparent blur-sm rounded-full animate-smoke" />
              
              {/* Flame Layer */}
              <div className="relative w-7 h-10 -mt-2">
                {/* Outer Flame Glow */}
                <div className="absolute inset-0 bg-[#ea580c] rounded-full filter blur-[6px] opacity-40 animate-flame-pulse scale-150" />
                
                {/* Main Flickering Flame */}
                <div className="absolute bottom-0 left-[2px] w-[20px] h-[32px] bg-gradient-to-t from-[#ea580c] via-[#f97316] to-[#fde047] rounded-[50%_50%_35%_35%/_60%_60%_40%_40%] animate-diya-flame shadow-[0_0_12px_#ea580c]" />
                
                {/* Core White Hot Flame */}
                <div className="absolute bottom-1 left-[7px] w-[8px] h-[16px] bg-white rounded-full opacity-90 filter blur-[0.5px]" />
              </div>

              {/* Terracotta Clay Lamp Dish */}
              <div className="w-16 h-8 bg-gradient-to-b from-[#8c4f35] to-[#542d1c] rounded-b-[40px] rounded-t-[10px] border-t-2 border-[#a66346] shadow-[0_6px_12px_rgba(0,0,0,0.5),inset_0_1px_3px_rgba(255,255,255,0.2)] flex items-center justify-center -mt-1.5 relative">
                {/* Intricate Carved Ornament Line on Lamp */}
                <div className="absolute w-[80%] h-px bg-[#401f11] top-2 opacity-50" />
                <div className="absolute w-[50%] h-[3px] rounded-full border-b border-[#a66346] bottom-1 opacity-70" />
              </div>
              
              {/* Solid Stone Ledge Supporting the Lamp */}
              <div className="w-20 h-3 bg-gradient-to-r from-[#2c1d15] via-[#4a3629] to-[#2c1d15] border-t border-white/10 shadow-[0_4px_10px_rgba(0,0,0,0.6)] rounded-sm" />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
