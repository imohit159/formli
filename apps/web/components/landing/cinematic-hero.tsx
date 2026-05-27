"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* ─────────────────────────────────────────────────────────
   CinematicHero
   Apple × A24 × Interstellar aesthetic
   Warm earth tones · vast landscape · editorial typography
───────────────────────────────────────────────────────── */

export function CinematicHero() {
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const parallaxY = scrollY * 0.25;
  const fadeOpacity = Math.max(0, 1 - scrollY / 600);

  return (
    <>
      {/* ── Google Fonts ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Inter:wght@300;400;500;600&display=swap');

        .font-editorial { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-sans-clean { font-family: 'Inter', system-ui, sans-serif; }

        @keyframes breathe {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.06); opacity: 0.6; }
        }
        @keyframes drift-up {
          0% { transform: translateY(12px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.55; }
        }
        @keyframes card-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .animate-breathe { animation: breathe 8s ease-in-out infinite; }
        .animate-drift-up { animation: drift-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-glow { animation: glow-pulse 4s ease-in-out infinite; }
        .animate-card-float { animation: card-float 5s ease-in-out infinite; }

        .hero-text-shadow {
          text-shadow: 0 2px 40px rgba(0,0,0,0.12), 0 1px 4px rgba(0,0,0,0.08);
        }
        .cta-primary {
          background: rgba(20, 14, 8, 0.92);
          color: #f5f0e8;
          border: 1px solid rgba(255,255,255,0.12);
          backdrop-filter: blur(12px);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .cta-primary:hover {
          background: rgba(20, 14, 8, 1);
          transform: translateY(-1px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.25);
        }
        .cta-secondary {
          background: rgba(245, 240, 232, 0.12);
          color: rgba(245, 240, 232, 0.85);
          border: 1px solid rgba(245, 240, 232, 0.2);
          backdrop-filter: blur(12px);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .cta-secondary:hover {
          background: rgba(245, 240, 232, 0.2);
          color: rgba(245, 240, 232, 1);
          transform: translateY(-1px);
        }
        .glass-card {
          background: rgba(250, 247, 240, 0.1);
          backdrop-filter: blur(24px) saturate(140%);
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow:
            0 1px 0 rgba(255,255,255,0.15) inset,
            0 24px 64px rgba(0,0,0,0.18),
            0 4px 16px rgba(0,0,0,0.1);
        }
        .nav-glass {
          background: rgba(250, 247, 240, 0.06);
          backdrop-filter: blur(20px) saturate(120%);
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .horizon-glow {
          background: radial-gradient(ellipse 60% 20% at 50% 100%, rgba(255, 205, 120, 0.35) 0%, transparent 70%);
        }
        .vignette {
          background: radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(10, 7, 4, 0.55) 100%);
        }
        .grain-overlay {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E");
          opacity: 0.035;
          mix-blend-mode: overlay;
        }
      `}</style>

      {/* ════════════════════════════════
          SECTION: Fullscreen Hero
      ════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative w-full overflow-hidden"
        style={{ height: "100svh", minHeight: "700px", maxHeight: "1000px" }}
      >
        {/* ── Cinematic Background ── */}
        <div className="absolute inset-0 z-0">
          <div
            style={{
              position: "absolute",
              inset: "-8% 0",
              transform: `translateY(${parallaxY}px)`,
              transition: "transform 0.05s linear",
            }}
          >
            <Image
              src="/hero-landscape.png"
              alt="Vast cinematic landscape — formli"
              fill
              priority
              quality={92}
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>

          {/* Cinematic color grade overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,12,6,0.28) 0%, rgba(18,12,6,0.05) 35%, rgba(18,12,6,0.12) 60%, rgba(18,12,6,0.72) 100%)",
            }}
          />

          {/* Warm horizon atmospheric glow */}
          <div className="absolute inset-0 horizon-glow" />

          {/* Left vignette — creates space for text */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(12,8,4,0.72) 0%, rgba(12,8,4,0.35) 40%, transparent 70%)",
            }}
          />

          {/* Cinematic vignette corners */}
          <div className="absolute inset-0 vignette pointer-events-none" />

          {/* Film grain */}
          <div className="absolute inset-0 grain-overlay pointer-events-none" />
        </div>

        {/* ── Navigation ── */}
        <nav
          className="relative z-30 nav-glass"
          style={{ opacity: mounted ? fadeOpacity : 1 }}
        >
          <div
            className="mx-auto flex items-center justify-between px-8 md:px-12 lg:px-16"
            style={{ height: "64px", maxWidth: "1400px" }}
          >
            {/* Logo */}
            <Link
              href="/"
              className="font-sans-clean font-semibold text-[17px] tracking-[-0.02em] text-[#f5f0e8]"
              style={{ letterSpacing: "-0.3px" }}
            >
              formli
            </Link>

            {/* Nav links */}
            <div className="hidden md:flex items-center gap-8">
              {["Features", "Templates", "Explore", "Pricing", "Docs"].map(
                (item) => (
                  <Link
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="font-sans-clean text-[13px] font-medium text-[rgba(245,240,232,0.65)] hover:text-[rgba(245,240,232,0.95)] transition-colors duration-200 tracking-[0.01em]"
                  >
                    {item}
                  </Link>
                )
              )}
            </div>

            {/* CTAs */}
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="font-sans-clean text-[13px] font-medium text-[rgba(245,240,232,0.65)] hover:text-[rgba(245,240,232,0.95)] transition-colors duration-200 hidden sm:block"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="cta-primary font-sans-clean text-[13px] font-medium px-5 h-9 inline-flex items-center rounded-full"
              >
                Start for free
              </Link>
            </div>
          </div>
        </nav>

        {/* ── Hero Content ── */}
        <div
          className="relative z-20 flex h-full"
          style={{ paddingTop: "64px" }}
        >
          <div
            className="mx-auto w-full px-8 md:px-12 lg:px-16 flex items-end pb-20 md:pb-28"
            style={{ maxWidth: "1400px" }}
          >
            {/* Left column — typography */}
            <div
              className="max-w-[620px] w-full"
              style={{
                opacity: mounted ? 1 : 0,
                animation: mounted ? "drift-up 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards" : "none",
              }}
            >
              {/* Overline */}
              <p
                className="font-sans-clean text-[11px] font-medium uppercase tracking-[0.22em] text-[rgba(245,240,232,0.45)] mb-6"
              >
                Trusted by creators worldwide
              </p>

              {/* Headline */}
              <h1
                className="font-editorial text-[clamp(3rem,6vw,5.5rem)] leading-[1.03] font-light text-[#f5f0e8] mb-6 hero-text-shadow"
                style={{ letterSpacing: "-0.02em" }}
              >
                Build forms that
                <br />
                belong to{" "}
                <em
                  className="font-editorial italic"
                  style={{ color: "rgba(255,215,150,0.95)" }}
                >
                  your world.
                </em>
              </h1>

              {/* Subheadline */}
              <p
                className="font-sans-clean text-[16px] md:text-[17px] font-light leading-[1.65] text-[rgba(245,240,232,0.6)] mb-10 max-w-[480px]"
                style={{ animationDelay: "0.1s" }}
              >
                From startup operations to anime fandoms —{" "}
                turn workflows into immersive experiences.
              </p>

              {/* CTAs */}
              <div className="flex items-center gap-4 flex-wrap mb-14">
                <Link
                  href="/signup"
                  className="cta-primary font-sans-clean text-[14px] font-medium px-7 h-12 inline-flex items-center rounded-full gap-2"
                >
                  Start for free
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7H11.5M11.5 7L8 3.5M11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
                <Link
                  href="#templates"
                  className="cta-secondary font-sans-clean text-[14px] font-medium px-7 h-12 inline-flex items-center rounded-full"
                >
                  Explore templates
                </Link>
              </div>

              {/* Trust bar */}
              <div
                className="flex items-center gap-7 flex-wrap"
              >
                {[
                  { stat: "Dynamic Schemas", icon: "◈" },
                  { stat: "Analytics", icon: "◉" },
                  { stat: "Public & Unlisted", icon: "◎" },
                  { stat: "Smart Logic", icon: "⊕" },
                  { stat: "Embeddable", icon: "◊" },
                ].map((item) => (
                  <div
                    key={item.stat}
                    className="flex items-center gap-2"
                  >
                    <span
                      className="font-sans-clean text-[11px]"
                      style={{ color: "rgba(255,210,120,0.6)" }}
                    >
                      {item.icon}
                    </span>
                    <span
                      className="font-sans-clean text-[11px] font-medium tracking-[0.04em]"
                      style={{ color: "rgba(245,240,232,0.38)" }}
                    >
                      {item.stat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating form preview card — right side */}
          <div
            className="absolute right-[5%] lg:right-[8%] xl:right-[10%] animate-card-float"
            style={{
              bottom: "12%",
              opacity: mounted ? 1 : 0,
              animation: mounted
                ? "drift-up 1.6s 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards, card-float 5s 2s ease-in-out infinite"
                : "none",
              display: "none",
            }}
          >
            {/* We reveal this on lg+ only */}
          </div>

          {/* Floating preview card — visible lg+ */}
          <div
            className="hidden lg:block absolute animate-card-float"
            style={{
              right: "clamp(40px, 8%, 140px)",
              bottom: "clamp(60px, 10%, 130px)",
              opacity: mounted ? 1 : 0,
              animation: mounted
                ? "card-float 5s ease-in-out infinite"
                : "none",
            }}
          >
            <div
              className="glass-card rounded-2xl overflow-hidden w-[320px]"
            >
              {/* Card header */}
              <div
                className="flex items-center justify-between px-4 py-3 border-b"
                style={{ borderColor: "rgba(255,255,255,0.08)" }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="size-5 rounded-md flex items-center justify-center"
                    style={{ background: "rgba(255,210,120,0.18)", border: "1px solid rgba(255,210,120,0.25)" }}
                  >
                    <span className="text-[10px]" style={{ color: "rgba(255,210,120,0.9)" }}>✦</span>
                  </div>
                  <span
                    className="font-sans-clean text-[12px] font-medium"
                    style={{ color: "rgba(245,240,232,0.8)" }}
                  >
                    Anime Convention Registration
                  </span>
                </div>
                <div
                  className="text-[10px] font-sans-clean font-semibold px-2.5 py-1 rounded-full"
                  style={{
                    background: "rgba(255,210,120,0.15)",
                    color: "rgba(255,210,120,0.85)",
                    border: "1px solid rgba(255,210,120,0.2)",
                  }}
                >
                  Live
                </div>
              </div>

              {/* Card body */}
              <div className="px-4 py-4 flex flex-col gap-3">
                {/* Field 1 */}
                <div>
                  <p
                    className="font-sans-clean text-[10px] font-medium mb-1.5 tracking-[0.06em] uppercase"
                    style={{ color: "rgba(245,240,232,0.4)" }}
                  >
                    Full Name
                  </p>
                  <div
                    className="w-full h-8 rounded-lg px-3 flex items-center"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    <span
                      className="font-sans-clean text-[12px]"
                      style={{ color: "rgba(245,240,232,0.35)" }}
                    >
                      Enter your name
                    </span>
                  </div>
                </div>

                {/* Field 2 */}
                <div>
                  <p
                    className="font-sans-clean text-[10px] font-medium mb-1.5 tracking-[0.06em] uppercase"
                    style={{ color: "rgba(245,240,232,0.4)" }}
                  >
                    Favorite Anime
                  </p>
                  <div className="flex gap-1.5 flex-wrap">
                    {["Naruto", "One Piece", "AoT", "Jujutsu"].map((tag, i) => (
                      <span
                        key={tag}
                        className="font-sans-clean text-[10px] font-medium px-2.5 py-1 rounded-full"
                        style={{
                          background: i === 2
                            ? "rgba(255,210,120,0.22)"
                            : "rgba(255,255,255,0.07)",
                          border: i === 2
                            ? "1px solid rgba(255,210,120,0.35)"
                            : "1px solid rgba(255,255,255,0.1)",
                          color: i === 2
                            ? "rgba(255,210,120,0.9)"
                            : "rgba(245,240,232,0.55)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Field 3 */}
                <div>
                  <p
                    className="font-sans-clean text-[10px] font-medium mb-1.5 tracking-[0.06em] uppercase"
                    style={{ color: "rgba(245,240,232,0.4)" }}
                  >
                    Are you attending as?
                  </p>
                  <div className="flex gap-1.5">
                    {["Attendee", "Cosplayer", "Guest"].map((opt, i) => (
                      <span
                        key={opt}
                        className="font-sans-clean text-[10px] font-medium px-3 py-1.5 rounded-full"
                        style={{
                          background: i === 0
                            ? "rgba(245,240,232,0.14)"
                            : "rgba(255,255,255,0.05)",
                          border: i === 0
                            ? "1px solid rgba(255,255,255,0.22)"
                            : "1px solid rgba(255,255,255,0.07)",
                          color: i === 0
                            ? "rgba(245,240,232,0.9)"
                            : "rgba(245,240,232,0.4)",
                        }}
                      >
                        {opt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card footer */}
              <div
                className="px-4 py-3 border-t flex items-center justify-between"
                style={{ borderColor: "rgba(255,255,255,0.07)" }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="size-1.5 rounded-full"
                    style={{ background: "rgba(120,220,150,0.8)" }}
                  />
                  <span
                    className="font-sans-clean text-[10px]"
                    style={{ color: "rgba(245,240,232,0.35)" }}
                  >
                    1,248 submissions
                  </span>
                </div>
                <span
                  className="font-sans-clean text-[10px] font-semibold"
                  style={{ color: "rgba(120,220,150,0.75)" }}
                >
                  +16.5%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade to page content */}
        <div
          className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none"
          style={{
            height: "120px",
            background: "linear-gradient(0deg, var(--background) 0%, transparent 100%)",
          }}
        />
      </section>
    </>
  );
}
