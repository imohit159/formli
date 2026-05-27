import { Button } from "~/components/ui/button";

export function VintageDevSection() {
  const tabs = ["cURL", "JavaScript", "Python", "Webhooks"];
  
  return (
    <section className="py-28 md:py-36 relative overflow-hidden bg-gradient-to-br from-[#2d1e15] via-[#1c110a] to-[#120803] text-white">
      {/* Stone Chamber Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.12] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]" />

      {/* Decorative side carvings on dev section edges */}
      <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-b from-[#c15c2a] via-[#8c3510] to-[#c15c2a] opacity-20 hidden md:block" />
      <div className="absolute right-0 top-0 bottom-0 w-3 bg-gradient-to-b from-[#c15c2a] via-[#8c3510] to-[#c15c2a] opacity-20 hidden md:block" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Content info */}
          <div className="flex-1 max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#c15c2a] mb-6 block">
              Built for developers
            </span>
            
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight italic font-extrabold text-[#fdfaf4]">
              Everything you need. <br />
              <span className="text-[#cbbba0] font-normal not-italic">Nothing you don't.</span>
            </h2>
            
            <p className="text-base md:text-lg text-white/70 mb-10 leading-relaxed font-medium">
              Integrate deeply with our API, use our SDKs, or self-host with our open source project.
            </p>
            
            {/* Custom bullet checklist */}
            <ul className="space-y-6 mb-12">
              {[
                {
                  title: "REST API & Webhooks",
                  desc: "Full programmatic access to your forms and responses."
                },
                {
                  title: "JavaScript SDK",
                  desc: "Track events, identify users, and trigger popups."
                },
                {
                  title: "Self-hosted & Open source",
                  desc: "Host it yourself under the Apache-2.0 license."
                }
              ].map((item) => (
                <li key={item.title} className="flex gap-4 items-start group">
                  {/* Custom Ornate Spoke Bullet Icon */}
                  <div className="size-6 rounded-full border border-[#c15c2a]/45 flex items-center justify-center shrink-0 mt-1 text-[#c15c2a] group-hover:rotate-180 transition-transform duration-700 bg-black/20">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-3">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 2 L12 22 M2 12 L22 12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-[#fdfaf4] mb-1 italic text-base">
                      {item.title}
                    </h4>
                    <p className="text-sm text-white/50 font-medium">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <Button variant="outline" className="border-white/20 hover:border-white hover:bg-white/10 text-white rounded-none font-bold uppercase tracking-widest text-[10px] h-11 px-8 transition-colors">
                View docs
              </Button>
              <Button variant="outline" className="border-[#c15c2a]/30 hover:border-[#c15c2a] hover:bg-[#c15c2a]/10 text-[#fdfaf4] rounded-none font-bold uppercase tracking-widest text-[10px] h-11 px-8 flex gap-3 transition-colors">
                <span>Star on GitHub</span>
                <span className="bg-[#c15c2a]/20 border border-[#c15c2a]/30 px-1.5 py-0.5 rounded text-[8.5px] text-[#c15c2a] font-mono">21k</span>
              </Button>
            </div>
          </div>

          {/* Right Column: Slate Code Tablet */}
          <div className="flex-1 w-full lg:w-auto">
            <div className="rounded border border-white/10 bg-black/40 overflow-hidden shadow-2xl relative">
              {/* Soft interior stone glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,146,60,0.06)_0%,rgba(0,0,0,0)_50%)] pointer-events-none" />
              
              {/* Editor Tabs Header Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-black/30">
                <div className="flex gap-6">
                  {tabs.map((tab, idx) => (
                    <div key={tab} className="relative py-1 cursor-pointer group">
                      <span className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${idx === 0 ? 'text-[#c15c2a]' : 'text-white/40 hover:text-white/60'}`}>
                        {tab}
                      </span>
                      {idx === 0 && (
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 size-1 rounded-full bg-[#c15c2a]" />
                      )}
                    </div>
                  ))}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-white/45 cursor-pointer transition-colors flex items-center gap-1.5">
                  📁 Copy code
                </span>
              </div>
              
              {/* Code Monospace Text Container */}
              <div className="p-8 font-mono text-sm leading-relaxed overflow-x-auto bg-[#130b05]/60">
                {[
                  { num: "1", text: <span className="text-white/60"><span className="text-[#c15c2a] font-bold">curl</span> -X POST https://api.formli.dev/v1/forms \</span> },
                  { num: "2", text: <span className="text-white/60">  -H <span className="text-[#cbbba0]">"Authorization: Bearer YOUR_API_KEY"</span> \</span> },
                  { num: "3", text: <span className="text-white/60">  -H <span className="text-[#cbbba0]">"Content-Type: application/json"</span> \</span> },
                  { num: "4", text: <span className="text-white/60">  -d <span className="text-[#fed7aa]">{"'{"}</span></span> },
                  { num: "5", text: <span className="text-white/60">    <span className="text-[#cbbba0]">"title"</span>: <span className="text-[#fed7aa]">"Customer Feedback"</span>,</span> },
                  { num: "6", text: <span className="text-white/60">    <span className="text-[#cbbba0]">"questions"</span>: [</span> },
                  { num: "7", text: <span className="text-white/60">      {"{ "} <span className="text-[#cbbba0]">"type"</span>: <span className="text-[#fed7aa]">"short_text"</span>, <span className="text-[#cbbba0]">"title"</span>: <span className="text-[#fed7aa]">"What's your name?"</span> {"}"}</span> },
                  { num: "8", text: <span className="text-white/60">    ]</span> },
                  { num: "9", text: <span className="text-[#fed7aa]">{"'}'"}</span> }
                ].map((line) => (
                  <div key={line.num} className="flex gap-6 hover:bg-white/5 px-2 py-0.5 rounded transition-colors group">
                    <span className="text-white/10 group-hover:text-white/35 select-none w-4 text-right font-semibold">{line.num}</span>
                    {line.text}
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
