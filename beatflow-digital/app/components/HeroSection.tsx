"use client";

import { useEffect, useRef } from "react";

const STATS = [
  { value: "50+",   label: "Projects Delivered" },
  { value: "100%",  label: "Lighthouse Score" },
  { value: "DSGVO", label: "Fully Compliant" },
  { value: "∞",     label: "Attention to Detail" },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = containerRef.current?.querySelectorAll<HTMLElement>(".hero-item");
    els?.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(26px)";
      setTimeout(() => {
        el.style.transition = "opacity 0.65s ease, transform 0.65s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 120 + i * 110);
    });
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        paddingTop: "110px",
        paddingBottom: "80px",
        overflow: "hidden",
      }}
    >
      {/* Radial accent glow */}
      <div aria-hidden="true" style={{
        position: "absolute", top: "22%", left: "50%", transform: "translateX(-50%)",
        width: "860px", height: "480px",
        background: "radial-gradient(ellipse at center, rgba(37,99,235,0.09) 0%, transparent 68%)",
        pointerEvents: "none", zIndex: 0,
      }} />
      <div aria-hidden="true" style={{
        position: "absolute", bottom: "8%", right: "8%",
        width: "360px", height: "360px",
        background: "radial-gradient(ellipse at center, rgba(37,99,235,0.05) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0,
      }} />

      {/* Content */}
      <div ref={containerRef} className="container-xl" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>

        {/* Status badge */}
        <div className="hero-item section-label" style={{ marginBottom: "2.25rem", display: "inline-flex" }}>
          <span style={{
            width: "6px", height: "6px", background: "#3b82f6", borderRadius: "50%",
            animation: "pulseBlue 2.2s ease-in-out infinite",
          }} />
          Available for New Mandates
        </div>

        {/* Headline */}
        <h1
          className="hero-item"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "clamp(2.5rem, 6.5vw, 5.25rem)",
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
            color: "var(--text-primary)",
            maxWidth: "860px",
            margin: "0 auto 1.5rem",
          }}
        >
          PREMIUM WEB<br />
          DEVELOPMENT &amp;{" "}
          <span className="text-blue-gradient">RE-ENGINEERING.</span>
        </h1>

        {/* Subheadline */}
        <p
          className="hero-item"
          style={{
            fontSize: "clamp(0.95rem, 1.75vw, 1.1rem)",
            color: "var(--text-secondary)",
            lineHeight: 1.7,
            maxWidth: "580px",
            margin: "0 auto 2.75rem",
            fontWeight: 400,
          }}
        >
          We design and engineer high-performance, custom digital solutions
          &ldquo;under the key&rdquo; and execute flawless modern redesigns for{" "}
          <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>German businesses</span>.{" "}
          Scalable, secure, and conversion-driven.
        </p>

        {/* CTA Row */}
        <div
          className="hero-item"
          style={{
            display: "flex", flexWrap: "wrap",
            alignItems: "center", justifyContent: "center",
            gap: "0.875rem", marginBottom: "4.5rem",
          }}
        >
          <a
            href="#contact"
            id="hero-cta-primary"
            className="btn-primary"
            onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
          >
            Schedule a Briefing
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M2.5 7.5H12.5M8.5 3.5L12.5 7.5L8.5 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="#work"
            id="hero-cta-secondary"
            className="btn-outline"
            onClick={(e) => { e.preventDefault(); scrollTo("#work"); }}
          >
            View Our Work
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M2.5 7.5H12.5M8.5 3.5L12.5 7.5L8.5 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* Stats Grid */}
        <div
          className="hero-item"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "12px",
            background: "rgba(15,23,42,0.55)",
            backdropFilter: "blur(12px)",
            overflow: "hidden",
            maxWidth: "680px",
            margin: "0 auto",
          }}
          id="stats-grid"
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              style={{
                padding: "1.5rem 1rem",
                textAlign: "center",
                borderRight: i < STATS.length - 1 ? "1px solid var(--border-subtle)" : "none",
              }}
            >
              <div className="stat-number">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", opacity: 0.4,
      }}>
        <span style={{ fontSize: "0.62rem", letterSpacing: "0.2em", color: "var(--text-muted)", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: "1px", height: "48px", background: "linear-gradient(to bottom, transparent, var(--blue-600))" }} className="scroll-caret" />
      </div>

      <style jsx>{`
        @media (max-width: 560px) {
          #stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          #stats-grid > div:nth-child(2) { border-right: none !important; }
          #stats-grid > div:nth-child(1),
          #stats-grid > div:nth-child(2) { border-bottom: 1px solid var(--border-subtle); }
        }
      `}</style>
    </section>
  );
}
