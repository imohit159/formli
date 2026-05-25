import React from "react";

export const MadhubaniHeroVisual = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto p-4 md:p-8">
      <div className="relative aspect-[21/9] w-full overflow-hidden rounded-[2rem] border-[12px] border-[#4A3728] bg-[#FDF8E1] shadow-[0_35px_60px_-15px_rgba(74,55,40,0.5)]">
        {/* Handmade Paper Texture Overlay */}
        <div className="absolute inset-0 opacity-40 mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] pointer-events-none"></div>
        
        <svg
          viewBox="0 0 1200 514"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Traditional Double Border with Patterns */}
          <rect x="15" y="15" width="1170" height="484" stroke="#4A3728" strokeWidth="2" fill="none" />
          <rect x="30" y="30" width="1140" height="454" stroke="#4A3728" strokeWidth="6" fill="none" />
          
          {/* Border Pattern: Kachni (Line work) and Bharni (Color filling) */}
          <pattern id="borderDots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
             <circle cx="20" cy="20" r="4" fill="#E63946" stroke="#4A3728" strokeWidth="1" />
             <path d="M0 20 L40 20 M20 0 L20 40" stroke="#4A3728" strokeWidth="0.5" opacity="0.3" />
          </pattern>
          <rect x="0" y="0" width="1200" height="30" fill="url(#borderDots)" />
          <rect x="0" y="484" width="1200" height="30" fill="url(#borderDots)" />
          <rect x="0" y="0" width="30" height="514" fill="url(#borderDots)" />
          <rect x="1170" y="0" width="30" height="514" fill="url(#borderDots)" />

          {/* Central Product Representation: The "Formli" Scroll */}
          <g transform="translate(400, 80)">
             {/* The Scroll/Paper */}
             <path d="M0 0 H400 V350 Q400 370 380 370 H20 Q0 370 0 350 Z" fill="white" stroke="#4A3728" strokeWidth="4" />
             <path d="M0 20 H400" stroke="#4A3728" strokeWidth="2" />
             
             {/* Form Fields as Madhubani Symbols */}
             {/* Field 1: The Eye (Vision/Input) */}
             <g transform="translate(40, 60)">
                <path d="M0 15 C30 -10 70 -10 100 15 C70 40 30 40 0 15 Z" fill="#F1C40F" stroke="#4A3728" strokeWidth="2" />
                <circle cx="50" cy="15" r="8" fill="#4A3728" />
                <text x="120" y="20" fill="#4A3728" className="text-xs font-bold uppercase tracking-widest">Capture Intent</text>
                <line x1="0" y1="45" x2="320" y2="45" stroke="#4A3728" strokeWidth="1" strokeDasharray="4 4" />
             </g>

             {/* Field 2: The Fish (Flow/Data) */}
             <g transform="translate(40, 130)">
                <path d="M0 15 C30 0 70 0 100 15 C70 30 30 30 0 15 Z" fill="#2A9D8F" stroke="#4A3728" strokeWidth="2" />
                <path d="M100 15 L120 5 L120 25 Z" fill="#E63946" stroke="#4A3728" strokeWidth="2" />
                <text x="140" y="20" fill="#4A3728" className="text-xs font-bold uppercase tracking-widest">Route Information</text>
                <line x1="0" y1="45" x2="320" y2="45" stroke="#4A3728" strokeWidth="1" strokeDasharray="4 4" />
             </g>

             {/* Field 3: The Lotus (Growth/Results) */}
             <g transform="translate(40, 200)">
                <path d="M15 30 Q50 0 85 30" fill="none" stroke="#4A3728" strokeWidth="2" />
                <circle cx="50" cy="15" r="10" fill="#E63946" stroke="#4A3728" strokeWidth="2" />
                <text x="120" y="20" fill="#4A3728" className="text-xs font-bold uppercase tracking-widest">Act on Responses</text>
                <line x1="0" y1="45" x2="320" y2="45" stroke="#4A3728" strokeWidth="1" strokeDasharray="4 4" />
             </g>

             {/* Submit Button - Traditional Seal */}
             <rect x="125" y="280" width="150" height="40" rx="20" fill="#4A3728" />
             <text x="200" y="306" textAnchor="middle" fill="white" className="text-sm font-bold tracking-widest uppercase">Publish</text>
          </g>

          {/* Left Decorative Column: Tree of Life (Scaling/Growth) */}
          <g transform="translate(100, 450) scale(1.5)">
             <path d="M0 0 V-200" stroke="#4A3728" strokeWidth="4" />
             {[...Array(6)].map((_, i) => (
               <g key={i} transform={`translate(0, ${-30 - i * 30})`}>
                 <path d={`M0 0 Q${i % 2 === 0 ? 40 : -40} -20 ${i % 2 === 0 ? 80 : -80} 0`} stroke="#4A3728" strokeWidth="2" fill="none" />
                 <path d={`M${i % 2 === 0 ? 60 : -60} -10 L${i % 2 === 0 ? 90 : -90} -30`} stroke="#4A3728" strokeWidth="1" />
                 <circle cx={i % 2 === 0 ? 90 : -90} cy="-30" r="6" fill={i % 3 === 0 ? "#E63946" : i % 3 === 1 ? "#2A9D8F" : "#F1C40F"} stroke="#4A3728" />
               </g>
             ))}
          </g>

          {/* Right Decorative Column: The Dancing Peacock (Beauty/Identity) */}
          <g transform="translate(1050, 400) scale(2)">
             <path d="M0 0 C-20 -40 -40 -40 -20 0 C0 40 20 40 0 80" stroke="#4A3728" strokeWidth="2" fill="none" opacity="0.5" />
             <circle cx="0" cy="0" r="10" fill="#1D3557" stroke="#4A3728" strokeWidth="2" />
             <path d="M0 -10 L-5 -25 M0 -10 L0 -30 M0 -10 L5 -25" stroke="#4A3728" strokeWidth="1" />
             {/* Feathers */}
             {[...Array(8)].map((_, i) => (
               <g key={i} transform={`rotate(${i * 20 - 70}) translate(25, 0)`}>
                 <path d="M0 0 L40 0" stroke="#4A3728" strokeWidth="1.5" />
                 <circle cx="45" cy="0" r="6" fill="#E63946" stroke="#4A3728" />
                 <circle cx="45" cy="0" r="2" fill="#F1C40F" />
               </g>
             ))}
          </g>

          {/* Floating Hindi/Sanskrit Characters (Traditional Knowledge) */}
          <text x="200" y="150" fill="#4A3728" className="text-4xl font-serif opacity-20">रूपम्</text>
          <text x="950" y="250" fill="#4A3728" className="text-4xl font-serif opacity-20">कर्म</text>
          <text x="150" y="400" fill="#4A3728" className="text-4xl font-serif opacity-20">ज्ञानम्</text>
        </svg>

        {/* Traditional Border Accents */}
        <div className="absolute top-8 left-8 right-8 h-1 bg-[#4A3728] opacity-20"></div>
        <div className="absolute bottom-8 left-8 right-8 h-1 bg-[#4A3728] opacity-20"></div>
      </div>
      
      {/* Bihar-themed Floating Labels */}
      <div className="absolute -top-6 -left-6 bg-[#E63946] text-white px-6 py-2 rounded-full font-bold shadow-xl border-4 border-white transform -rotate-3 z-10">
        Designed by Bihar
      </div>
      <div className="absolute -bottom-6 -right-6 bg-[#2A9D8F] text-white px-6 py-2 rounded-full font-bold shadow-xl border-4 border-white transform rotate-3 z-10">
        Madhubani Inspired
      </div>
    </div>
  );
};
