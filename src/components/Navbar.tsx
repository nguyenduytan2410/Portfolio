"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, Download, ArrowUpRight, ChevronDown, Sun, Moon } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

export function Navbar() {
  const { lang, setLang, data } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { personal, ui } = data;
  const [isOpen, setIsOpen] = useState(false);
  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const cvMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cvMenuRef.current && !cvMenuRef.current.contains(event.target as Node)) {
        setCvMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { href: "#about", label: ui.navbar.links.about },
    { href: "#skills", label: ui.navbar.links.skills },
    { href: "#projects", label: ui.navbar.links.projects },
    { href: "#experience", label: ui.navbar.links.experience },
    { href: "#contact", label: ui.navbar.links.contact },
  ];

  const themeToggleLabel =
    theme === "dark"
      ? lang === "vi"
        ? "Chuyển sang giao diện sáng"
        : "Switch to light mode"
      : lang === "vi"
      ? "Chuyển sang giao diện tối"
      : "Switch to dark mode";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/80 dark:border-white/[0.08] dark:bg-zinc-950/75 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5 group">
          <img
            src={personal.avatar}
            alt={personal.name}
            className="h-8 w-8 shrink-0 rounded-full border border-zinc-200 dark:border-white/15 object-cover"
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-xs sm:text-sm font-semibold tracking-tight text-zinc-900 dark:text-white group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
              {personal.name}
            </span>
            <span className="text-[11px] text-zinc-500 hidden sm:block truncate">
              @{personal.githubUsername}
            </span>
          </div>
        </Link>

        {/* Desktop Pill Nav */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-zinc-200/80 bg-zinc-100/80 dark:border-white/[0.08] dark:bg-white/[0.03] px-2 py-1 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 hover:bg-white dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/[0.08] transition-all"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex shrink-0 items-center gap-2">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            title={themeToggleLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/80 bg-zinc-100/80 text-zinc-700 hover:bg-zinc-200/80 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.1] dark:hover:text-white transition-all"
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-indigo-600" />
            )}
          </button>

          {/* Language Switcher Pill */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-100/80 dark:border-white/10 dark:bg-white/[0.04] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-2.5 py-1 text-[11px] transition-all ${
                lang === "en"
                  ? "bg-zinc-900 font-semibold text-white dark:bg-white dark:text-zinc-950 shadow-sm"
                  : "font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("vi")}
              aria-pressed={lang === "vi"}
              className={`rounded-full px-2.5 py-1 text-[11px] transition-all ${
                lang === "vi"
                  ? "bg-zinc-900 font-semibold text-white dark:bg-white dark:text-zinc-950 shadow-sm"
                  : "font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              VI
            </button>
          </div>

          {/* CV Dropdown */}
          <div className="relative" ref={cvMenuRef}>
            <button
              type="button"
              onClick={() => setCvMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-zinc-100/80 px-3.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-200/80 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white dark:hover:bg-white/[0.08] transition-all"
              aria-expanded={cvMenuOpen}
              aria-haspopup="menu"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{ui.navbar.downloadCv}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${cvMenuOpen ? "rotate-180" : ""}`}
              />
            </button>

            {cvMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-48 rounded-2xl border border-zinc-200 bg-white/95 p-1.5 shadow-xl dark:border-white/10 dark:bg-zinc-900/95 dark:shadow-2xl backdrop-blur-xl"
              >
                <a
                  href={personal.cvFrontendUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setCvMenuOpen(false)}
                  role="menuitem"
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.08] dark:hover:text-white transition-colors"
                >
                  <span>{ui.navbar.cvFrontend}</span>
                  <Download className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                </a>
                <a
                  href={personal.cvAndroidUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setCvMenuOpen(false)}
                  role="menuitem"
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.08] dark:hover:text-white transition-colors"
                >
                  <span>{ui.navbar.cvAndroid}</span>
                  <Download className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                </a>
              </div>
            )}
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 transition-all active:scale-95"
          >
            <span>{ui.navbar.contact}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile & Tablet Controls: Theme Toggle + Language Toggle + Hamburger */}
        <div className="flex lg:hidden shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeToggleLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/80 bg-zinc-100/80 text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-indigo-600" />
            )}
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-100/80 dark:border-white/10 dark:bg-white/[0.04] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-2 py-1 text-[11px] transition-all ${
                lang === "en"
                  ? "bg-zinc-900 font-semibold text-white dark:bg-white dark:text-zinc-950"
                  : "font-medium text-zinc-500 dark:text-zinc-400"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("vi")}
              aria-pressed={lang === "vi"}
              className={`rounded-full px-2 py-1 text-[11px] transition-all ${
                lang === "vi"
                  ? "bg-zinc-900 font-semibold text-white dark:bg-white dark:text-zinc-950"
                  : "font-medium text-zinc-500 dark:text-zinc-400"
              }`}
            >
              VI
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-100/80 text-zinc-700 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:text-white"
            aria-label={ui.navbar.toggleMenuLabel}
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {isOpen && (
        <div className="lg:hidden border-b border-zinc-200 bg-white/95 dark:border-white/10 dark:bg-zinc-950/95 px-4 sm:px-6 pt-2 pb-5 backdrop-blur-2xl">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 grid grid-cols-2 gap-2">
              <a
                href={personal.cvFrontendUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-100 px-3 py-2.5 text-xs font-medium text-zinc-900 dark:border-white/10 dark:bg-white/[0.05] dark:text-white"
              >
                <Download className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>{ui.navbar.cvFrontendShort}</span>
              </a>
              <a
                href={personal.cvAndroidUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-100 px-3 py-2.5 text-xs font-medium text-zinc-900 dark:border-white/10 dark:bg-white/[0.05] dark:text-white"
              >
                <Download className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{ui.navbar.cvAndroidShort}</span>
              </a>
            </div>
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950"
              >
                <span>{ui.navbar.contact}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
