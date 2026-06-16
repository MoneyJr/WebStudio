"use client";

import { useEffect, useRef } from "react";

const STACK = [
  { name: "Next.js",     desc: "App Router + SSR",   icon: "▲",  },
  { name: "React",       desc: "Component Layer",    icon: "⚛",  },
  { name: "TypeScript",  desc: "Type-Safe Codebase", icon: "TS", },
  { name: "Prisma",      desc: "Type-Safe ORM",      icon: "◆",  },
  { name: "PostgreSQL",  desc: "Relational Database", icon: "🐘", },
  { name: "Vercel",      desc: "Edge Deployment",    icon: "△",  },
  { name: "Tailwind",    desc: "Utility-First CSS",  icon: "◈",  },
  { name: "Git",         desc: "CI/CD Pipelines",    icon: "⌥",  },
];

const PILLARS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2L12.5 7H18L13.5 10.5L15 15.5L10 12.5L5 15.5L6.5 10.5L2 7H7.5L10 2Z"
          stroke="#3b82f6" strokeWidth="1.4" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Lighthouse 100 — Always",
    desc: "Performance is not a goal, it is a baseline requirement. Every project ships with a perfect score.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 10C4 6.69 6.69 4 10 4C13.31 4 16 6.69 16 10C16 13.31 13.31 16 10 16C6.69 16 4 13.31 4 10Z"
          stroke="#3b82f6" strokeWidth="1.4"/>
        <path d="M10 7V10L12 12" stroke="#3b82f6" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    title: "On-Schedule Delivery",
    desc: "Structured sprints, milestone reviews, and weekly status reports. No surprises, no delays.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="3" width="14" height="14" rx="3" stroke="#3b82f6" strokeWidth="1.4"/>
        <path d="M7 10L9 12L13 8" stroke="#3b82f6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Clean, Documented Code",
    desc: "Modular architecture and inline documentation ensure your in-house team can take over seamlessly.",
  },
];

export default function TechStackSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll<HTMLElement>(".tech-anim").forEach((el, i) => {
          setTimeout(() => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; }, i * 70);
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" ref={ref} style={{ padding: "6rem 0" }}>
      <div className="container-xl">
        <div className="divider" style={{ marginBottom: "6rem" }} />

        {/* Two-column header */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "flex-start",
          marginBottom: "4rem",
        }} className="tech-grid-header">

          {/* Left: headline */}
          <div>
            <div className="section-label" style={{ marginBottom: "1.25rem" }}>Technology</div>
            <h2 style={{
              fontFamily: "'Inter', sans-serif", fontSize: "clamp(1.85rem, 3.5vw, 3rem)",
              fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.04em",
              lineHeight: 1.1, marginBottom: "1.125rem",
            }}>
              Built on the{" "}
              <span className="text-blue-gradient">fastest</span>{" "}
              stack available.
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.68, maxWidth: "400px" }}>
              Our technology choices are deliberate and production-proven. No trend-chasing —
              only tools that deliver measurable performance and long-term maintainability for German enterprises.
            </p>
          </div>

          {/* Right: pillars */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {PILLARS.map((p) => (
              <div key={p.title} className="card tech-anim" style={{
                opacity: 0, transform: "translateY(18px)",
                transition: "opacity 0.5s ease, transform 0.5s ease, border-color 0.35s ease, box-shadow 0.35s ease",
                padding: "1.25rem 1.5rem",
                display: "flex", gap: "1rem", alignItems: "flex-start",
              }}>
                <div style={{
                  flexShrink: 0, width: "38px", height: "38px", borderRadius: "8px",
                  background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.18)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {p.icon}
                </div>
                <div>
                  <h4 style={{
                    fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.9rem",
                    color: "var(--text-primary)", marginBottom: "0.25rem",
                  }}>
                    {p.title}
                  </h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.82rem", lineHeight: 1.55 }}>
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stack badges */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
          gap: "0.875rem",
        }}>
          {STACK.map((tech, i) => (
            <div key={tech.name} className="tech-anim" style={{
              opacity: 0, transform: "translateY(16px)",
              transition: `opacity 0.45s ease ${i * 55}ms, transform 0.45s ease ${i * 55}ms`,
              display: "flex", alignItems: "center", gap: "0.875rem",
              padding: "1rem 1.25rem",
              border: "1px solid var(--border-subtle)", borderRadius: "8px",
              background: "rgba(15,23,42,0.5)", cursor: "default",
            }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(37,99,235,0.3)";
                (e.currentTarget as HTMLElement).style.background = "rgba(37,99,235,0.04)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
                (e.currentTarget as HTMLElement).style.background = "rgba(15,23,42,0.5)";
              }}
            >
              <div style={{
                width: "36px", height: "36px", borderRadius: "7px",
                background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: tech.icon.length <= 2 ? "0.8rem" : "1.1rem",
                fontWeight: 700, color: "var(--blue-400)",
                fontFamily: "'Inter', monospace", flexShrink: 0,
              }}>
                {tech.icon}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--text-primary)", marginBottom: "0.1rem" }}>
                  {tech.name}
                </div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                  {tech.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) { .tech-grid-header { grid-template-columns: 1fr !important; gap: 2rem !important; } }
      `}</style>
    </section>
  );
}
