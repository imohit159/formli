"use client";

import React, { useState } from "react";

export function VintageLivePreview() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const handleReset = () => {
    setEmail("");
    setSubmitted(false);
    setError("");
  };

  return (
    <section className="py-28 md:py-36 relative overflow-hidden bg-[#201007] text-[#f5f0e1]">
      
      {/* Stone Chamber Alcove Background */}
      <div className="absolute inset-0 stone-alcove pointer-events-none -z-10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-stretch justify-between">
          
          {/* Left Column: Meditating Stone Relief & Section Copy */}
          <div className="w-full lg:w-[28%] flex flex-col justify-between p-6 rounded bg-black/20 border border-white/5 backdrop-blur-sm relative">
            
            {/* Meditating Stone Relief Photo Asset */}
            <div className="mb-8 w-full aspect-[4/3] relative flex items-center justify-center border border-white/10 rounded overflow-hidden shadow-inner bg-black/40">
              <img src="/sandstone_buddha_relief.png" alt="Meditating Stone Relief" className="w-full h-full object-cover opacity-75 hover:opacity-100 transition-opacity duration-500" />
              {/* Soft warm side-lighting on relief carving */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(251,146,60,0.2)_0%,rgba(0,0,0,0)_60%)] pointer-events-none" />
            </div>

            <div>
              <span className="inline-block px-3 py-1 border border-[#c15c2a]/30 bg-[#c15c2a]/10 text-[#c15c2a] text-[10px] font-bold uppercase tracking-[0.25em] mb-4">
                Live preview
              </span>
              
              <h2 className="text-3xl font-serif font-bold text-white mb-4 italic leading-tight">
                See how your form <br /> feels to users.
              </h2>
              
              <p className="text-sm text-white/60 mb-8 leading-relaxed font-medium">
                This is not a screenshot. <br />
                It's a live, working form. Try it out.
              </p>

              {/* Hand-drawn styled curved SVG arrow pointing towards the center card */}
              <div className="hidden lg:block absolute right-[-50px] bottom-[15%] w-24 h-16 pointer-events-none text-[#c15c2a] opacity-60">
                <svg viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3">
                  <path d="M5 10 Q 50 0 85 45" />
                  <path d="M85 45 L76 43 M85 45 L80 36" strokeWidth="2" fill="none" />
                </svg>
              </div>
            </div>

          </div>

          {/* Center Column: The Floating Interactive Form Card */}
          <div className="flex-1 max-w-xl flex items-center justify-center relative">
            
            {/* Soft backdrop glow behind card */}
            <div className="absolute w-[80%] h-[80%] bg-[#c15c2a]/10 rounded-full filter blur-[50px] pointer-events-none -z-10" />

            <div className="w-full paper-shadow bg-[#fdfaf4] p-8 md:p-12 text-[#2d1b0f] relative overflow-hidden shadow-2xl rounded-sm">
              {/* Paper overlay grain */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/p6.png')]" />

              <div className="relative z-10 min-h-[220px] flex flex-col justify-center">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="w-full space-y-6">
                    <span className="text-[10px] font-bold text-[#c15c2a] uppercase tracking-[0.2em]">1 of 4</span>
                    
                    <h3 className="text-2xl md:text-3xl font-serif font-extrabold text-[#2d1b0f] leading-snug">
                      What's the best email <br />
                      to reach you?
                    </h3>
                    
                    <p className="text-xs text-[#5d4037]/60 font-semibold">
                      We'll send the response there. We respect your privacy.
                    </p>

                    <div className="space-y-2">
                      <input
                        type="email"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full h-12 px-4 bg-white/70 border-2 border-[#3d2b1f]/10 rounded-none text-sm font-semibold focus:outline-none focus:border-[#c15c2a] focus:bg-white transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]"
                      />
                      {error && (
                        <p className="text-[10px] font-bold uppercase tracking-wider text-red-600 animate-pulse">
                          ⚠ {error}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                      <button
                        type="submit"
                        className="h-12 px-8 bg-[#3d2b1f] hover:bg-[#201007] text-white text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow shadow-[#3d2b1f]/20 hover:shadow-lg"
                      >
                        Continue
                      </button>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#3d2b1f]/45 hidden sm:inline-block">
                        Press <span className="font-mono">Enter ↵</span>
                      </span>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-8 space-y-6 animate-fade-in">
                    <div className="size-16 rounded-full bg-[#c15c2a]/10 border-2 border-[#c15c2a]/30 mx-auto flex items-center justify-center shadow-inner">
                      <span className="text-2xl text-[#c15c2a]">✓</span>
                    </div>

                    <h3 className="text-3xl font-serif font-bold text-[#2d1b0f] italic">
                      Response Collected!
                    </h3>

                    <p className="text-xs text-[#5d4037]/75 font-semibold max-w-sm mx-auto leading-relaxed">
                      You entered: <span className="underline font-mono text-[#c15c2a]">{email}</span>. <br />
                      This live conversational preview demonstrates how smooth and responsive the actual form experience feels to your respondents.
                    </p>

                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 border border-[#3d2b1f]/35 hover:border-[#3d2b1f] text-[#3d2b1f] text-[10px] font-bold uppercase tracking-wider transition-colors hover:bg-black/5"
                    >
                      Try again
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>

          {/* Right Column: Sunset Temple Window Backdrop Image */}
          <div className="w-full lg:w-[28%] flex items-center justify-center rounded border border-white/5 relative overflow-hidden min-h-[320px] lg:min-h-auto shadow-2xl bg-black/40">
            
            {/* Arched Window Frame Layout overlay */}
            <div className="absolute inset-0 z-10 border-[16px] border-[#201007] rounded-t-[140px] pointer-events-none" />
            <div className="absolute inset-[15px] z-10 border border-white/10 rounded-t-[125px] pointer-events-none" />
            
            <img src="/hampi_temple_sunset.png" alt="Hampi Temple Sunset backdrop" className="absolute inset-0 w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[4s]" />

            {/* Sun rays glowing highlight */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_75%,rgba(253,186,116,0.35)_0%,rgba(0,0,0,0.4)_70%)] pointer-events-none z-20 animate-flame-pulse" />
          </div>

        </div>
      </div>
    </section>
  );
}
