"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work",     href: "#work" },
  { label: "Process",  href: "#process" },
  { label: "Contact",  href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header className={`navbar${scrolled ? " scrolled" : ""}`} role="banner">
      <div className="container-xl" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "2rem" }}>

        {/* ── Logo ── */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          style={{ display: "flex", alignItems: "center", gap: "0.625rem", textDecoration: "none", flexShrink: 0 }}
          aria-label="NEXIS Digital Home"
        >
          {/* Mark */}
          <div style={{
            width: "30px", height: "30px",
            borderRadius: "5px",
            background: "linear-gradient(135deg, #2563eb, #3b82f6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 16px rgba(37,99,235,0.4)",
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 3H8V8H3V3Z" fill="white" opacity="0.9" />
              <path d="M8 8H13V13H8V8Z" fill="white" opacity="0.5" />
              <path d="M8 3H13V8H8V3Z" fill="white" opacity="0.7" />
            </svg>
          </div>
          {/* Wordmark */}
          <span style={{
            fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "0.95rem",
            color: "#f1f5f9", letterSpacing: "-0.02em",
          }}>
            NEXIS<span style={{ color: "#3b82f6", marginLeft: "0.2em", fontWeight: 500 }}>Digital</span>
          </span>
        </a>

        {/* ── Desktop Nav ── */}
        <nav aria-label="Main navigation" style={{ display: "flex", alignItems: "center", gap: "0.125rem" }} className="desktop-nav">
          {NAV_LINKS.map((l) => (
            <button key={l.label} onClick={() => scrollTo(l.href)} className="btn-ghost">
              {l.label}
            </button>
          ))}
        </nav>

        {/* ── CTA + Hamburger ── */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <a
            href="#contact"
            id="navbar-contact-cta"
            className="btn-outline"
            onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
            style={{ padding: "0.55rem 1.25rem", fontSize: "0.82rem", borderRadius: "5px" }}
          >
            Contact Us
          </a>

          <button
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="hamburger-btn"
            style={{
              background: "none", border: "1px solid var(--border-subtle)",
              borderRadius: "5px", padding: "0.45rem 0.5rem",
              cursor: "pointer", display: "none", color: "var(--text-secondary)",
            }}
          >
            {mobileOpen
              ? <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              : <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 5H15M3 9H15M3 13H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            }
          </button>
        </div>
      </div>

      {/* ── Mobile Dropdown ── */}
      {mobileOpen && (
        <div style={{
          background: "rgba(11,15,25,0.97)", backdropFilter: "blur(20px)",
          borderTop: "1px solid var(--border-subtle)", padding: "1rem 1.5rem 1.5rem",
        }}>
          {NAV_LINKS.map((l) => (
            <button key={l.label} onClick={() => scrollTo(l.href)} style={{
              display: "block", width: "100%", textAlign: "left",
              background: "none", border: "none", borderBottom: "1px solid var(--border-subtle)",
              color: "var(--text-secondary)", fontSize: "0.95rem", fontWeight: 500,
              fontFamily: "'Inter', sans-serif", cursor: "pointer",
              padding: "0.8rem 0", transition: "color 0.2s",
            }}>
              {l.label}
            </button>
          ))}
        </div>
      )}

      <style jsx>{`
        @media (max-width: 768px) { .desktop-nav { display: none !important; } }
        @media (max-width: 768px) { .hamburger-btn { display: flex !important; } }
      `}</style>
    </header>
  );
}
