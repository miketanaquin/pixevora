"use client";

import { Bookmark, Menu, Moon, Search, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export const navigation = [
  ["Discover", "/discover"],
  ["Collections", "/collections"],
  ["Stories", "/stories"],
  ["About", "/about"],
] as const;

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      className="brand"
      onClick={onClick}
      aria-label="Pixevora home"
    >
      <svg viewBox="0 0 40 40" width="31" height="31" aria-hidden="true">
        <path
          d="M14 3H3v11m23-11h11v11m0 12v11H26m-12 0H3V26"
          stroke="currentColor"
          strokeWidth="1.7"
          fill="none"
        />
        <path
          d="M19.96 8.75 31.25 20 20 31.25 8.75 20Z M20 8.75 23.9 20 20 31.25 16.1 20Z M8.75 20h22.5"
          stroke="currentColor"
          strokeWidth="1.25"
          fill="none"
        />
      </svg>
      <span>
        Pixevora<span className="brand-dot">.</span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 24);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    const frame = window.requestAnimationFrame(() =>
      setDark(document.documentElement.dataset.theme === "dark"),
    );
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  useEffect(() => {
    menu.current?.close();
  }, [pathname]);

  function switchTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem("pixevora-theme", theme);
    } catch {}
  }

  const navLinks = navigation.map(([label, href]) => (
    <Link
      key={href}
      href={href}
      onClick={() => menu.current?.close()}
      aria-current={
        pathname === href || pathname.startsWith(href + "/")
          ? "page"
          : undefined
      }
    >
      {label}
    </Link>
  ));

  return (
    <header
      className={`site-header ${pathname === "/" && !scrolled ? "over-hero" : ""}`}
    >
      <div className="header-inner">
        <Brand />
        <nav aria-label="Primary" className="desktop-nav">
          {navLinks}
        </nav>
        <div className="header-actions">
          <Link
            className="icon-button"
            href="/discover?search=1"
            aria-label="Search photography"
          >
            <Search size={18} />
          </Link>
          <Link
            className="icon-button"
            href="/saved"
            aria-label="Saved photographs"
            aria-current={pathname === "/saved" ? "page" : undefined}
          >
            <Bookmark size={18} />
          </Link>
          <button
            className="icon-button theme-toggle"
            onClick={switchTheme}
            aria-label="Dark theme"
            aria-pressed={dark}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="icon-button mobile-toggle"
            onClick={() => {
              menu.current?.showModal();
              setMenuOpen(true);
            }}
            aria-label="Open navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
      <dialog
        ref={menu}
        id="mobile-navigation"
        aria-label="Site navigation"
        onClose={() => setMenuOpen(false)}
      >
        <div className="drawer-top">
          <Brand onClick={() => menu.current?.close()} />
          <button
            className="icon-button"
            onClick={() => menu.current?.close()}
            aria-label="Close navigation"
          >
            <X size={24} />
          </button>
        </div>
        <nav aria-label="Mobile primary">{navLinks}</nav>
        <button className="text-link drawer-theme" onClick={switchTheme}>
          {dark ? <Sun size={17} /> : <Moon size={17} />} Use{" "}
          {dark ? "light" : "dark"} theme
        </button>
      </dialog>
    </header>
  );
}
