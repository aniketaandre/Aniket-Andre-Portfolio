"use client";

import { useState } from "react";
import { site } from "@/config/site";
import FeedbackSection from "./FeedbackSection";

type Section = "Home" | "contact" | "about";

const NAV: { id: Section; label: string }[] = [
  { id: "Home", label: "Home" },
  { id: "contact", label: "Contact" },
  { id: "about", label: "About" },
];

// Inline icon helper for the focus cards
function FocusIcon({ name }: { name: string }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (name === "code")
    return (
      <svg {...common}>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  if (name === "lightbulb")
    return (
      <svg {...common}>
        <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z" />
      </svg>
    );
  // book
  return (
    <svg {...common}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
      <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5H6.5A2.5 2.5 0 0 0 4 19.5z" />
    </svg>
  );
}

export default function LinktreeApp() {
  const [section, setSection] = useState<Section>("Home");

  return (
    <div className="relative z-10 mx-auto flex min-h-screen max-w-xl flex-col items-center px-5 py-16 sm:py-20">
      {/* Profile (persistent across all sections) */}
      <section className="fade-in flex flex-col items-center text-center">
        <div className="profile-ring">
          <div className="profile-inner">
            {site.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={site.avatar}
                alt={site.name}
                width={120}
                height={120}
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  objectFit: "cover",
                  // Nudge the portrait so the face sits nicely in the
                  // circular frame — shows the upper portion, shifting the
                  // subject further down within the circle.
                  objectPosition: "center 12%",
                  display: "block",
                }}
              />
            ) : (
              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, var(--orange-bright), var(--orange-deep) 45%, var(--navy))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: 42,
                  fontWeight: 700,
                  letterSpacing: 1,
                }}
                aria-label={site.name}
              >
                {site.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
            )}
          </div>
        </div>

        <h1
          className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: "var(--text)" }}
        >
          {site.name}
        </h1>
        <p
          className="mt-3 max-w-sm text-sm leading-relaxed sm:text-base"
          style={{ color: "var(--text-muted)" }}
        >
          {site.bio}
        </p>
      </section>

      {/* Section nav — three pills */}
      <nav
        className="fade-in section-nav mt-7"
        style={{ animationDelay: "0.08s" }}
        aria-label="Sections"
      >
        {NAV.map((item) => (
          <button
            key={item.id}
            className={`nav-pill ${section === item.id ? "active" : ""}`}
            onClick={() => setSection(item.id)}
            aria-pressed={section === item.id}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Section content (re-keyed so the fade replays on switch) */}
      <div key={section} className="fade-in mt-8 w-full">
        {section === "Home" && <MainSection />}
        {section === "contact" && <ContactSection />}
        {section === "about" && <AboutSection />}
      </div>

      {/* Footer */}
      <footer
        className="fade-in mt-auto pt-12 text-center text-xs"
        style={{ color: "var(--text-muted)", animationDelay: "0.4s" }}
      >
        &copy; 2026 {site.name}
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN — link buttons + socials + feedback                           */
/* ------------------------------------------------------------------ */

function MainSection() {
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-3">
        {site.links.map((link, i) => (
          <a
            key={i}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-card"
          >
            <div className="flex flex-col">
              <span className="text-base font-semibold leading-tight">
                {link.title}
              </span>
              {link.subtitle && (
                <span
                  className="text-xs mt-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  {link.subtitle}
                </span>
              )}
            </div>
            <span className="link-arrow" aria-hidden>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
                strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </a>
        ))}
      </section>

      <section className="flex flex-wrap items-center justify-center gap-3">
        {site.socials.map((s, i) => (
          <a
            key={i}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label={s.name}
            title={s.name}
          >
            <svg viewBox="0 0 24 24">
              <path d={s.icon} />
            </svg>
          </a>
        ))}
      </section>

      <FeedbackSection />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CONTACT — email + phones + socials                                 */
/* ------------------------------------------------------------------ */

function ContactSection() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="about-eyebrow">Get in touch</div>
        <h2 className="section-heading">Contact</h2>
        <p className="section-subheading">
          The quickest ways to reach me — email, phone, or socials.
        </p>
      </div>

      <section className="flex flex-col gap-3">
        {/* Email */}
        <a className="contact-card" href={`mailto:${site.contact.email}`}>
          <span className="contact-card-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 5L2 7" />
            </svg>
          </span>
          <span className="contact-card-label">
            <small>Email</small>
            <span>{site.contact.emailDisplay || site.contact.email}</span>
          </span>
        </a>

        {/* Phones */}
        {site.contact.phones.map((p, i) => (
          <a key={i} className="contact-card" href={`tel:${p.tel}`}>
            <span className="contact-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <span className="contact-card-label">
              <small>{i === 0 ? "Primary" : "Alternate"}</small>
              <span>{p.display}</span>
            </span>
          </a>
        ))}
      </section>

      {/* Socials repeated for convenience */}
      <section>
        <div className="about-eyebrow">Elsewhere</div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {site.socials.map((s, i) => (
            <a
              key={i}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label={s.name}
              title={s.name}
            >
              <svg viewBox="0 0 24 24">
                <path d={s.icon} />
              </svg>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ABOUT — narrative + focus cards                                    */
/* ------------------------------------------------------------------ */

function AboutSection() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="about-eyebrow">About me</div>
        <h2 className="section-heading">A Creator</h2>
        <p className="section-subheading">
          Developer · Thinker · Reader
        </p>
      </div>

      <section>
        {site.about.paragraphs.map((p, i) => (
          <p key={i} className="about-paragraph">
            {p}
          </p>
        ))}
      </section>

      <section className="flex flex-col gap-3">
        <div className="about-eyebrow">What I do</div>
        {site.about.focus.map((f, i) => (
          <div key={i} className="focus-card">
            <span className="focus-icon">
              <FocusIcon name={f.icon} />
            </span>
            <div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
