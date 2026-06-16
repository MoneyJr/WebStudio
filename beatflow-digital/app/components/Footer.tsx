"use client";

const FOOTER_NAV = {
  Agency: ["About", "Services", "Work", "Process"],
  Legal: ["Impressum", "Datenschutz (DSGVO)", "AGB", "Cookie-Einstellungen"],
  Contact: ["hello@nexisdigital.de", "Telegram", "LinkedIn", "GitHub"],
};

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/nexisdigital",
    icon: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <path d="M2 2h3v11H2V2zm1.5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM7 2h3v1.5S10.5 2 13 2c2 0 2 2 2 3v8h-3V7c0-1 0-2-1.5-2S9 6 9 7v6H7V2z"
          fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/nexisdigital",
    icon: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <path fillRule="evenodd" clipRule="evenodd"
          d="M7.5 0C3.36 0 0 3.36 0 7.5c0 3.32 2.15 6.13 5.14 7.12.38.07.52-.16.52-.36V12.9c-2.1.45-2.54-1.01-2.54-1.01-.34-.87-.84-1.1-.84-1.1-.69-.47.05-.46.05-.46.76.05 1.16.78 1.16.78.67 1.15 1.76.82 2.19.63.07-.49.26-.82.47-1.01-1.67-.19-3.43-.84-3.43-3.72 0-.82.29-1.49.78-2.02-.08-.19-.34-.96.07-2 0 0 .64-.2 2.09.78.61-.17 1.26-.25 1.91-.25.65 0 1.3.08 1.91.25 1.45-.99 2.09-.78 2.09-.78.41 1.04.15 1.81.07 2 .49.53.78 1.2.78 2.02 0 2.9-1.77 3.53-3.45 3.72.27.23.51.69.51 1.39v2.06c0 .2.13.43.52.36A7.501 7.501 0 0 0 15 7.5C15 3.36 11.64 0 7.5 0z"
          fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: "Xing",
    href: "https://xing.com/company/nexisdigital",
    icon: (
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <path d="M8.5 7.5L11 3H9L6.5 7.5 8.5 12H10.5L8.5 7.5ZM4.5 5H2.5L4 7.5 2 11H4L6 7.5 4.5 5Z" fill="currentColor"/>
      </svg>
    ),
  },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const map: Record<string, string> = {
      Services: "#services", Work: "#work", Process: "#process", About: "#hero",
    };
    const a = map[href];
    if (a) document.querySelector(a)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ borderTop: "1px solid var(--border-subtle)", background: "var(--bg-base)" }}>
      {/* Main footer body */}
      <div className="container-xl" style={{ padding: "4.5rem 2rem 3.5rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: "3rem",
        }} className="footer-grid">

          {/* Brand */}
          <div>
            {/* Logo mark */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1.125rem" }}>
              <div style={{
                width: "28px", height: "28px", borderRadius: "5px",
                background: "linear-gradient(135deg, #2563eb, #3b82f6)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 2H7V7H2V2Z" fill="white" opacity="0.9"/>
                  <path d="M7 7H12V12H7V7Z" fill="white" opacity="0.5"/>
                  <path d="M7 2H12V7H7V2Z" fill="white" opacity="0.7"/>
                </svg>
              </div>
              <span style={{
                fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "0.9rem",
                color: "var(--text-primary)", letterSpacing: "-0.02em",
              }}>
                NEXIS<span style={{ color: "var(--blue-400)", marginLeft: "0.2em", fontWeight: 500 }}>Digital</span>
              </span>
            </div>

            <p style={{
              color: "var(--text-muted)", fontSize: "0.82rem", lineHeight: 1.65,
              maxWidth: "280px", marginBottom: "1.75rem",
            }}>
              Premium web development and re-engineering for German businesses. DSGVO-compliant, performance-obsessed, and built to convert.
            </p>

            {/* Social row */}
            <div style={{ display: "flex", gap: "0.6rem" }}>
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    width: "32px", height: "32px", borderRadius: "6px",
                    border: "1px solid var(--border-subtle)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--text-muted)", textDecoration: "none",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(37,99,235,0.4)";
                    (e.currentTarget as HTMLElement).style.color = "var(--blue-400)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(37,99,235,0.06)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
                    (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(FOOTER_NAV).map(([cat, links]) => (
            <div key={cat}>
              <h4 style={{
                fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", fontWeight: 700,
                color: "var(--text-secondary)", letterSpacing: "0.15em",
                textTransform: "uppercase", marginBottom: "1.125rem",
              }}>
                {cat}
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {links.map((link) => (
                  <li key={link}>
                    <button onClick={() => scrollTo(link)} style={{
                      background: "none", border: "none",
                      color: "var(--text-muted)", fontSize: "0.82rem",
                      cursor: "pointer", padding: 0,
                      fontFamily: "'Inter', sans-serif",
                      transition: "color 0.2s ease", textAlign: "left",
                    }}
                      onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.color = "var(--text-secondary)"; }}
                      onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.color = "var(--text-muted)"; }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid var(--border-subtle)" }}>
        <div className="container-xl" style={{
          display: "flex", alignItems: "center",
          justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem",
          padding: "1.25rem 2rem",
        }}>
          <p style={{ fontSize: "0.75rem", color: "var(--text-faint)", fontFamily: "'Inter', sans-serif" }}>
            © {new Date().getFullYear()} NEXIS Digital GmbH. Alle Rechte vorbehalten.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{
              width: "6px", height: "6px", borderRadius: "50%", background: "#3b82f6",
              animation: "pulseBlue 2.5s ease-in-out infinite",
            }} />
            <span style={{ fontSize: "0.72rem", color: "var(--text-faint)", fontFamily: "'Inter', sans-serif", letterSpacing: "0.04em" }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 520px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
}
