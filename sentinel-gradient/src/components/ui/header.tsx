"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import logoMark from "@/app/Logo.svg";
import { trackEvent } from "@/lib/analytics";

const navLinks = [
  { href: "/capabilities", label: "Our Expertise" },
  { href: "/about", label: "About" },
  { href: "/contracts", label: "Contracts" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => pathname === href || Boolean(pathname?.startsWith(`${href}/`));

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const onScroll = () => header.setAttribute("data-scrolled", window.scrollY > 8 ? "true" : "false");
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const header = headerRef.current;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sheetRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !header) return;
      const items = Array.from(header.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")).filter(
        (el) => el.offsetParent !== null,
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="site-header" data-open={open ? "true" : undefined}>
      <div className="wrap site-header__bar">
        <Link href="/" className="site-header__logo" aria-label="Sentinel Gradient LLC home" onClick={() => setOpen(false)}>
          <Image src={logoMark} alt="" className="site-header__mark" priority />
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="site-nav__link"
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="btn btn-primary btn-sm"
            aria-current={isActive("/contact") ? "page" : undefined}
            onClick={() => trackEvent("nav_contact_click", { location: "desktop_nav" })}
          >
            Contact
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close navigation" : "Open navigation"}</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 7h18M3 12h18M3 17h12" />}
          </svg>
        </button>
      </div>

      <div id="mobile-menu" ref={sheetRef} className="mobile-sheet" hidden={!open}>
        <nav className="wrap mobile-sheet__nav" aria-label="Mobile navigation">
          {[{ href: "/", label: "Home" }, ...navLinks, { href: "/contact", label: "Contact" }].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="mobile-sheet__link"
              aria-current={isActive(item.href) || (item.href === "/" && pathname === "/") ? "page" : undefined}
              onClick={() => {
                setOpen(false);
                if (item.href === "/contact") trackEvent("nav_contact_click", { location: "mobile_nav" });
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
