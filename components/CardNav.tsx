"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

type NavItem = {
  label: string;
  bgColor?: string;
  textColor?: string;
  links?: { label: string; ariaLabel?: string; href?: string }[];
};

type Props = {
  logo?: string | React.ReactNode;
  logoAlt?: string;
  items: NavItem[];
  baseColor?: string;
  menuColor?: string;
  buttonBgColor?: string;
  buttonTextColor?: string;
  ease?: string;
  theme?: "light" | "dark";
  className?: string;
};

export default function CardNav({
  logo,
  logoAlt,
  items,
  baseColor = "#fff",
  menuColor = "#000",
  buttonBgColor = "#111",
  buttonTextColor = "#fff",
  ease = "power3.out",
  theme = "dark",
  className = ""
}: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const rootRef = useRef<HTMLElement | null>(null);
  const transitionEase =
    ease === "power3.out" ? [0.22, 1, 0.36, 1] as const : [0.2, 0.8, 0.2, 1] as const;

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(event.target as Node)) {
        setOpenIndex(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenIndex(null);
      }
    };

    window.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const renderLink = (link: { label: string; ariaLabel?: string; href?: string }, key: number) => {
    const href = link.href || "#";
    const sharedClass = "card-nav-link";
    if (href.startsWith("/")) {
      return (
        <Link key={key} href={href} aria-label={link.ariaLabel || link.label} className={sharedClass}>
          {link.label}
        </Link>
      );
    }

    return (
      <a
        key={key}
        href={href}
        aria-label={link.ariaLabel || link.label}
        className={sharedClass}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {link.label}
      </a>
    );
  };

  return (
    <nav
      ref={rootRef}
      className={`card-nav ${className}`}
      data-theme={theme}
      style={
        {
          "--card-nav-base": baseColor,
          "--card-nav-menu": menuColor,
          "--card-nav-btn-bg": buttonBgColor,
          "--card-nav-btn-fg": buttonTextColor
        } as React.CSSProperties
      }
    >
      {logo ? (
        <div className="card-nav-logo">
          {typeof logo === "string" ? (
            <img src={logo} alt={logoAlt || "Company Logo"} />
          ) : (
            logo
          )}
        </div>
      ) : null}
      <ul className="card-nav-items">
        {items.map((it, idx) => (
          <li
            key={it.label}
            className="card-nav-item"
            style={{ background: it.bgColor || "transparent", color: it.textColor || baseColor }}
            onMouseEnter={() => setOpenIndex(idx)}
            onMouseLeave={() => setOpenIndex((current) => (current === idx ? null : current))}
          >
            <button
              type="button"
              className="card-nav-btn"
              aria-haspopup={it.links && it.links.length > 0 ? "menu" : undefined}
              aria-expanded={openIndex === idx}
              onClick={() => setOpenIndex((current) => (current === idx ? null : idx))}
              onFocus={() => setOpenIndex(idx)}
            >
              {it.label}
            </button>

            <AnimatePresence>
              {it.links && it.links.length > 0 && openIndex === idx ? (
                <motion.div
                  className="card-nav-dropdown"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: transitionEase }}
                >
                  {it.links.map((ln, i) => renderLink(ln, i))}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        ))}
      </ul>
      <div className="card-nav-actions">
        <Link href="/contact" className="card-nav-action">
          Let&apos;s Talk
        </Link>
      </div>
    </nav>
  );
}
