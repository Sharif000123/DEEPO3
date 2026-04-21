"use client";

import { useCallback } from "react";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    ariaLabel: "DeepO3 LinkedIn"
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com",
    ariaLabel: "DeepO3 Instagram"
  }
];

export default function CinematicFooter() {
  const handleBackToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, []);

  return (
    <footer className="cinematic-footer" aria-label="Site footer">
      <div className="cinematic-footer-inner">
        <p className="cinematic-footer-kicker">Solutions powered by Creativity</p>

        <nav className="cinematic-footer-social" aria-label="Social links">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.ariaLabel}
              target="_blank"
              rel="noopener noreferrer"
              className="cinematic-footer-social-link"
            >
              {item.label}
              <span aria-hidden>↗</span>
            </a>
          ))}
        </nav>

        <p className="cinematic-footer-wordmark" aria-hidden>
          DEEPO3
        </p>

        <div className="cinematic-footer-meta">
          <p>© 2026 DeepO3</p>
          <button type="button" className="cinematic-footer-top" onClick={handleBackToTop}>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
