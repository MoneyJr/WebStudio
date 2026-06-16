"use client";

import { useEffect, useRef, useState } from "react";

const PROJECTS = [
  {
    id: "01",
    category: "E-Commerce — Retail",
    title: "MöbelHaus Brenner — B2C Online Shop",
    tech: ["Next.js", "Prisma", "Stripe", "PostgreSQL"],
    desc: "Full-stack e-commerce rebuild for a traditional German furniture retailer. Replaced WooCommerce with a custom Next.js storefront, achieving a 98/100 Lighthouse score and 240% increase in online conversion rate.",
    metric: "↑ 240% Conversion",
  },
  {
    id: "02",
    category: "SaaS — B2B",
    title: "LogiTrack GmbH — Analytics Dashboard",
    tech: ["React", "TypeScript", "PostgreSQL", "Vercel"],
    desc: "Real-time logistics analytics platform for a mid-size Hamburg-based freight company. Multi-tenant auth, custom visualisation layer, DSGVO-compliant data processing with German data centre hosting.",
    metric: "↑ 3s → 0.4s Load",
  },
  {
    id: "03",
    category: "Legacy Redesign — Agency",
    title: "Kanzlei Dietrich — Law Firm Modernisation",
    tech: ["Next.js", "Sanity CMS", "Tailwind"],
    desc: "Complete digital overhaul of a 2012-era law firm website. Migrated from legacy WordPress to a headless CMS architecture, DSGVO-hardened, and redesigned for trust and conversion. Load time reduced from 11s to 0.8s.",
    metric: "↑ 65% Lead Volume",
  },
  {
    id: "04",
    category: "Corporate — Manufacturing",
    title: "Metallbau Schäfer — Corporate Webpräsenz",
    tech: ["Next.js", "TypeScript", "Vercel"],
    desc: "New corporate presence for a 40-year-old precision metalworking company in Bavaria. Built from scratch — multilingual (DE/EN), accessible, fully DSGVO-compliant, and optimised for B2B lead generation.",
    metric: "↑ 100 PageSpeed",
  },
];

export default function WorkSection() {
  const [active, setActive] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll<HTMLElement>(".work-row").forEach((el, i) => {
          setTimeout(() => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; }, i * 90);
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" ref={ref} style={{ padding: "6rem 0" }}>
      <div className="container-xl">
        <div className="divider" style={{ marginBottom: "6rem" }} />

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div className="section-label" style={{ marginBottom: "1.25rem" }}>Selected Work</div>
          <h2 style={{
            fontFamily: "'Inter', sans-serif", fontSize: "clamp(1.85rem, 3.5vw, 3rem)",
            fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.04em",
            lineHeight: 1.1, marginBottom: "1rem",
          }}>
            Recent{" "}
            <span className="text-blue-gradient">Client Projects</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", maxWidth: "420px", margin: "0 auto", lineHeight: 1.65 }}>
            A curated selection of recent German B2B and B2C engagements, delivered on time and to specification.
          </p>
        </div>

        {/* Accordion list */}
        <div>
          {PROJECTS.map((p, i) => (
            <div key={p.id} className="work-row" style={{ opacity: 0, transform: "translateY(18px)", transition: "opacity 0.5s ease, transform 0.5s ease" }}>
              <button
                onClick={() => setActive(active === i ? null : i)}
                aria-expanded={active === i}
                style={{
                  width: "100%", background: "none", border: "none",
                  borderTop: "1px solid var(--border-subtle)",
                  cursor: "pointer", padding: "1.75rem 0",
                  display: "grid", gridTemplateColumns: "auto 1fr auto",
                  gap: "1.5rem", alignItems: "center", textAlign: "left",
                  transition: "background 0.2s ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(37,99,235,0.025)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "none"; }}
              >
                {/* Number */}
                <span style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 700,
                  color: active === i ? "var(--blue-400)" : "var(--text-faint)",
                  letterSpacing: "0.08em", minWidth: "1.75rem",
                  transition: "color 0.3s ease",
                }}>
                  {p.id}
                </span>

                {/* Meta */}
                <div>
                  <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.25rem" }}>
                    {p.category}
                  </div>
                  <h3 style={{
                    fontFamily: "'Inter', sans-serif", fontSize: "clamp(0.95rem, 1.8vw, 1.2rem)",
                    fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.02em",
                  }}>
                    {p.title}
                  </h3>
                </div>

                {/* Right: metric + toggle */}
                <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexShrink: 0 }}>
                  <span style={{
                    fontSize: "0.78rem", fontWeight: 600, color: "var(--blue-400)",
                    whiteSpace: "nowrap",
                  }}>
                    {p.metric}
                  </span>
                  <div style={{
                    width: "26px", height: "26px",
                    border: `1px solid ${active === i ? "rgba(37,99,235,0.45)" : "var(--border-subtle)"}`,
                    borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "transform 0.3s ease, border-color 0.3s ease",
                    transform: active === i ? "rotate(45deg)" : "rotate(0)",
                  }}>
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M5.5 1.5V9.5M1.5 5.5H9.5" stroke="var(--text-secondary)" strokeWidth="1.4" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </button>

              {/* Expanded */}
              <div style={{
                maxHeight: active === i ? "260px" : "0",
                overflow: "hidden", transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1)",
              }}>
                <div style={{
                  padding: "0.25rem 0 2rem 3.25rem",
                  display: "grid", gridTemplateColumns: "1fr auto", gap: "2rem", alignItems: "flex-start",
                }} className="work-exp-grid">
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.7, maxWidth: "540px" }}>
                    {p.desc}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", justifyContent: "flex-end" }}>
                    {p.tech.map((t) => (
                      <span key={t} style={{
                        fontSize: "0.72rem", fontWeight: 500, padding: "0.28rem 0.7rem",
                        borderRadius: "4px", background: "rgba(37,99,235,0.07)",
                        border: "1px solid rgba(37,99,235,0.18)", color: "var(--blue-400)", whiteSpace: "nowrap",
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--border-subtle)" }} />
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 560px) {
          .work-exp-grid { grid-template-columns: 1fr !important; padding-left: 0 !important; }
        }
      `}</style>
    </section>
  );
}
