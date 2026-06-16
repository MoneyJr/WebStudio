"use client";

import { useEffect, useRef, useState } from "react";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [nameFocused, setNameFocused] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll<HTMLElement>(".cta-item").forEach((el, i) => {
          setTimeout(() => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; }, i * 130);
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) setSubmitted(true);
  };

  const inputStyle = (focused: boolean) => ({
    width: "100%",
    padding: "0.8rem 1.125rem",
    background: "rgba(15,23,42,0.8)",
    border: `1px solid ${focused ? "rgba(37,99,235,0.55)" : "var(--border-subtle)"}`,
    borderRadius: "6px",
    color: "var(--text-primary)",
    fontSize: "0.875rem",
    fontFamily: "'Inter', sans-serif",
    outline: "none",
    transition: "border-color 0.25s ease, box-shadow 0.25s ease",
    boxShadow: focused ? "0 0 0 3px rgba(37,99,235,0.12)" : "none",
  });

  return (
    <section id="contact" ref={ref} style={{ padding: "6rem 0", overflow: "hidden", position: "relative" }}>
      {/* Glow */}
      <div aria-hidden="true" style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
        width: "700px", height: "350px",
        background: "radial-gradient(ellipse at center, rgba(37,99,235,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="container-xl" style={{ position: "relative", zIndex: 1 }}>
        <div className="divider" style={{ marginBottom: "6rem" }} />

        {/* Two-col layout: headline left, form right */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "flex-start" }} className="cta-grid">

          {/* Left */}
          <div>
            <div className="cta-item section-label" style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.6s ease", marginBottom: "1.5rem" }}>
              Let&apos;s Work Together
            </div>

            <h2 className="cta-item" style={{
              opacity: 0, transform: "translateY(22px)", transition: "all 0.65s ease",
              fontFamily: "'Inter', sans-serif", fontSize: "clamp(2rem, 4vw, 3.5rem)",
              fontWeight: 700, color: "var(--text-primary)", letterSpacing: "-0.04em",
              lineHeight: 1.05, marginBottom: "1.375rem",
            }}>
              READY TO TRANSFORM YOUR<br />
              <span className="text-blue-gradient">DIGITAL PRESENCE?</span>
            </h2>

            <p className="cta-item" style={{
              opacity: 0, transform: "translateY(18px)", transition: "all 0.6s ease",
              color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.7,
              marginBottom: "2.5rem", maxWidth: "400px",
            }}>
              Have a legacy site that needs a reboot? Building a new digital product from the ground up?
              Schedule a no-obligation briefing call and we will assess your situation within 24 hours.
            </p>

            {/* Trust signals */}
            <div className="cta-item" style={{ opacity: 0, transform: "translateY(18px)", transition: "all 0.6s ease" }}>
              {[
                "DSGVO-compliant from day one",
                "Fixed-price project agreements",
                "German & English communication",
                "Response guaranteed within 24h",
              ].map((t) => (
                <div key={t} style={{
                  display: "flex", alignItems: "center", gap: "0.65rem",
                  marginBottom: "0.7rem", fontSize: "0.85rem", color: "var(--text-secondary)",
                }}>
                  <div style={{
                    width: "18px", height: "18px", borderRadius: "50%",
                    background: "rgba(37,99,235,0.12)", border: "1px solid rgba(37,99,235,0.25)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5L4 7L8 3" stroke="#3b82f6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="cta-item" style={{ opacity: 0, transform: "translateY(22px)", transition: "all 0.65s ease" }}>
            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                style={{
                  background: "rgba(15,23,42,0.6)", border: "1px solid var(--border-subtle)",
                  borderRadius: "14px", padding: "2.25rem", backdropFilter: "blur(14px)",
                }}
              >
                <h3 style={{
                  fontFamily: "'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 700,
                  color: "var(--text-primary)", marginBottom: "0.35rem",
                }}>
                  Schedule a Briefing
                </h3>
                <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "1.75rem" }}>
                  No commitment required — introductory consultation at no cost.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div>
                    <label htmlFor="contact-name" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.4rem" }}>
                      Full Name / Company
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onFocus={() => setNameFocused(true)}
                      onBlur={() => setNameFocused(false)}
                      placeholder="Max Mustermann / Mustermann GmbH"
                      style={inputStyle(nameFocused)}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.4rem" }}>
                      Business E-Mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setEmailFocused(true)}
                      onBlur={() => setEmailFocused(false)}
                      placeholder="m.mustermann@unternehmen.de"
                      style={inputStyle(emailFocused)}
                    />
                  </div>

                  <button
                    type="submit"
                    id="contact-submit"
                    className="btn-primary"
                    style={{ width: "100%", justifyContent: "center", marginTop: "0.25rem" }}
                  >
                    Schedule a Briefing
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7H12M8 3L12 7L8 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>

                <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "1.125rem", lineHeight: 1.55, textAlign: "center" }}>
                  By submitting, you agree to our{" "}
                  <a href="#" style={{ color: "var(--blue-400)", textDecoration: "none" }}>Privacy Policy</a>{" "}
                  (DSGVO-konform). No spam, ever.
                </p>
              </form>
            ) : (
              <div style={{
                background: "rgba(15,23,42,0.6)", border: "1px solid rgba(37,99,235,0.3)",
                borderRadius: "14px", padding: "3rem 2.25rem",
                backdropFilter: "blur(14px)", textAlign: "center",
              }}>
                <div style={{
                  width: "52px", height: "52px", borderRadius: "50%",
                  background: "rgba(37,99,235,0.12)", border: "1px solid rgba(37,99,235,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 1.25rem",
                }}>
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <path d="M4 11L9 16L18 7" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>
                  Anfrage erhalten.
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.6 }}>
                  Thank you, <strong style={{ color: "var(--text-primary)" }}>{name}</strong>.{" "}
                  We will contact <strong style={{ color: "var(--text-primary)" }}>{email}</strong> within 24 hours to arrange a briefing call.
                </p>
              </div>
            )}

            {/* Direct contacts */}
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem", flexWrap: "wrap" }}>
              {[
                { label: "hello@nexisdigital.de", icon: "✉", href: "mailto:hello@nexisdigital.de" },
                { label: "Telegram", icon: "⊕", href: "https://t.me/nexisdigital" },
              ].map((c) => (
                <a key={c.label} href={c.href}
                  style={{
                    display: "flex", alignItems: "center", gap: "0.5rem", flex: "1",
                    padding: "0.65rem 1rem", border: "1px solid var(--border-subtle)",
                    borderRadius: "6px", color: "var(--text-muted)", textDecoration: "none",
                    fontSize: "0.8rem", fontFamily: "'Inter', sans-serif",
                    justifyContent: "center", transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(37,99,235,0.35)";
                    (e.currentTarget as HTMLElement).style.color = "var(--blue-400)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
                    (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                  }}
                >
                  <span>{c.icon}</span> {c.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 860px) { .cta-grid { grid-template-columns: 1fr !important; gap: 3rem !important; } }
      `}</style>
    </section>
  );
}
