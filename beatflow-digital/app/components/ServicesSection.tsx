"use client";

import { useEffect, useRef } from "react";

const SERVICES = [
  {
    id: "01",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L14.5 8H21L15.5 11.8L17.5 18L12 14.2L6.5 18L8.5 11.8L3 8H9.5L12 2Z"
          stroke="#3b82f6" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    title: "DSGVO-Ready Development",
    subtitle: "Full GDPR Compliance",
    desc: "Every solution we build meets German and EU data protection law by design. Proper cookie consent management, zero external data leaks, server-side rendering to minimize client exposure, and full legal documentation.",
    tags: ["Cookie Management", "Server-Side Rendering", "Zero External Leaks", "Legal Documentation"],
  },
  {
    id: "02",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M13 2L4.09 12.11C3.69 12.59 3.48 12.83 3.48 13.11C3.48 13.39 3.6 13.62 3.83 13.79C4.07 13.96 4.38 13.96 5 13.96H12L11 22L19.91 11.89C20.31 11.41 20.52 11.17 20.52 10.89C20.52 10.61 20.4 10.38 20.17 10.21C19.93 10.04 19.62 10.04 19 10.04H12L13 2Z"
          stroke="#3b82f6" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Extreme Performance Engineering",
    subtitle: "Next.js SSR Optimization",
    desc: "Server-side rendering, edge delivery, and meticulous bundle optimization ensure blistering load times. We consistently achieve 100/100 Lighthouse scores — a direct driver of SEO ranking and user conversion.",
    tags: ["Lighthouse 100/100", "SSR + Edge Network", "SEO Ranking Lift", "Sub-1s Load Times"],
  },
  {
    id: "03",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="#3b82f6" strokeWidth="1.5"/>
        <path d="M3 9H21M9 21V9" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 14L17 17M17 14L14 17" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Legacy Website Redesign",
    subtitle: "Modernisation & Automation",
    desc: "We transform outdated, slow German company websites into modern, automated web applications. Full stack migration to Next.js, clean architecture, and measurable performance gains — zero downtime, zero compromise.",
    tags: ["Full Stack Migration", "Zero Downtime", "Automated Pipelines", "Modern UX Overhaul"],
  },
  {
    id: "04",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22Z"
          stroke="#3b82f6" strokeWidth="1.5"/>
        <path d="M2 12H22M12 2C9.33 7.33 9.33 16.67 12 22C14.67 16.67 14.67 7.33 12 2Z"
          stroke="#3b82f6" strokeWidth="1.5"/>
      </svg>
    ),
    title: "Turnkey Web Solutions",
    subtitle: "Schlüsselfertiges Webprojekt",
    desc: "End-to-end project delivery — from initial strategy and UI/UX design to database engineering (Prisma/PostgreSQL), deployment on Vercel edge, and handover documentation. One partner, zero gaps.",
    tags: ["Strategy to Deployment", "Prisma + PostgreSQL", "Vercel Edge", "Full Documentation"],
  },
];

export default function ServicesSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll<HTMLElement>(".svc-card").forEach((el, i) => {
          setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          }, i * 110);
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={ref} style={{ padding: "6rem 0" }}>
      <div className="container-xl">
        {/* Divider */}
        <div className="divider" style={{ marginBottom: "6rem" }} />

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div className="section-label" style={{ marginBottom: "1.25rem" }}>Our Services</div>
          <h2 style={{
            fontFamily: "'Inter', sans-serif", fontSize: "clamp(1.85rem, 3.5vw, 3rem)",
            fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.04em",
            lineHeight: 1.1, marginBottom: "1rem",
          }}>
            What We{" "}
            <span className="text-blue-gradient">Deliver</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.65, maxWidth: "480px", margin: "0 auto" }}>
            Every engagement is grounded in measurable outcomes. We do not do boilerplate — every solution is engineered to specification.
          </p>
        </div>

        {/* 2-col grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 500px), 1fr))",
          gap: "1.25rem",
        }}>
          {SERVICES.map((s) => (
            <div key={s.id} className="card svc-card" style={{
              opacity: 0, transform: "translateY(28px)",
              transition: "opacity 0.55s ease, transform 0.55s ease, border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease",
              padding: "2.25rem",
            }}>
              {/* Card header */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.375rem" }}>
                <div style={{
                  width: "48px", height: "48px", borderRadius: "10px",
                  background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.18)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}>
                  {s.icon}
                </div>
                <span style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", fontWeight: 700,
                  color: "var(--border-mid)", letterSpacing: "0.1em",
                }}>
                  {s.id}
                </span>
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: "'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 700,
                color: "var(--text-primary)", letterSpacing: "-0.025em",
                lineHeight: 1.25, marginBottom: "0.2rem",
              }}>
                {s.title}
              </h3>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontStyle: "italic", marginBottom: "0.875rem" }}>
                {s.subtitle}
              </p>

              {/* Description */}
              <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.68, marginBottom: "1.5rem" }}>
                {s.desc}
              </p>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {s.tags.map((t) => (
                  <span key={t} style={{
                    fontSize: "0.72rem", fontWeight: 500, padding: "0.28rem 0.7rem",
                    borderRadius: "4px", background: "rgba(37,99,235,0.07)",
                    border: "1px solid rgba(37,99,235,0.18)", color: "var(--blue-400)",
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
