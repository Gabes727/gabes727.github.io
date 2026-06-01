"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Link from "next/link";

const LINKS = [
  { label: "The Problem", href: "#problem" },
  { label: "The Audit", href: "#audit" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "#";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 80);

      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      setProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <>
      {/* Scroll progress bar */}
      <div
        aria-hidden="true"
        style={{ width: `${progress}%` }}
        className="fixed top-0 left-0 h-[2px] z-[100] bg-accent pointer-events-none"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <header
        className={[
          "fixed top-0 left-0 right-0 z-50",
          prefersReducedMotion ? "" : "transition-all duration-200",
          scrolled
            ? "bg-paper/95 backdrop-blur-sm border-b border-hairline"
            : "bg-transparent border-b border-transparent",
        ].join(" ")}
        role="banner"
      >
        <nav
          className="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-base font-semibold tracking-tight text-ink hover:text-accent transition-colors duration-150"
            aria-label="Counterside — home"
          >
            Counterside
          </Link>

          {/* Desktop links */}
          <ul
            className="hidden md:flex items-center gap-8"
            role="list"
          >
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="overline text-ink-muted hover:text-ink transition-colors duration-150 no-underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a href={BOOKING_URL} className="btn-primary text-sm">
              Book a Growth Audit
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span
              className={[
                "block w-5 h-px bg-ink",
                prefersReducedMotion ? "" : "transition-transform duration-200",
                menuOpen ? "translate-y-[6px] rotate-45" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block w-5 h-px bg-ink",
                prefersReducedMotion ? "" : "transition-opacity duration-200",
                menuOpen ? "opacity-0" : "",
              ].join(" ")}
            />
            <span
              className={[
                "block w-5 h-px bg-ink",
                prefersReducedMotion ? "" : "transition-transform duration-200",
                menuOpen ? "-translate-y-[6px] -rotate-45" : "",
              ].join(" ")}
            />
          </button>
        </nav>

        {/* Mobile slide-down menu */}
        <div
          id="mobile-menu"
          ref={menuRef}
          className={[
            "md:hidden overflow-hidden bg-paper border-b border-hairline",
            prefersReducedMotion ? "" : "transition-all duration-200",
            menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
          ].join(" ")}
          aria-hidden={!menuOpen}
        >
          <ul
            className="flex flex-col px-6 pt-4 pb-6 gap-5"
            role="list"
          >
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="overline text-ink-muted hover:text-ink transition-colors duration-150 block py-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={BOOKING_URL}
                onClick={handleLinkClick}
                className="btn-primary w-full text-center text-sm"
              >
                Book a Growth Audit
              </a>
            </li>
          </ul>
        </div>
      </header>
    </>
  );
}
