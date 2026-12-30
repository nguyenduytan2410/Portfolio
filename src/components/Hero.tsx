"use client";

import { ArrowRight, Download, Mail, MapPin, Building2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const { data } = useLanguage();
  const { personal, ui } = data;

  return (
    <section className="relative overflow-hidden bg-dot-grid pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* Radial Mask & Top Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.12),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.12),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-50 dark:from-zinc-950 to-transparent"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Avatar + Status Pill */}
          <div className="mb-6 flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyan-500/30 via-blue-500/20 to-purple-500/30 dark:from-cyan-500/40 dark:via-blue-500/30 dark:to-purple-500/40 blur-md" />
              <img
                src={personal.avatar}
                alt={personal.name}
                className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-full border border-zinc-200 dark:border-white/20 object-cover shadow-xl dark:shadow-2xl"
              />
              {personal.availableForHire && (
                <span
                  title={ui.hero.openToWorkTitle}
                  className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-50 ring-2 ring-zinc-50 dark:bg-zinc-950 dark:ring-zinc-950"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
              )}
            </div>

            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-zinc-200/90 bg-white/85 px-3.5 py-1 text-xs font-medium text-zinc-700 shadow-sm dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-300 backdrop-blur-md dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
              <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {ui.hero.openToWork}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300">
                <Building2 className="h-3 w-3 text-zinc-500 dark:text-zinc-400" />
                {personal.currentCompany}
              </span>
              <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700">•</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3 w-3" />
                {personal.shortLocation}
              </span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="max-w-4xl text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {personal.name}
          </h1>

          <p className="mt-2.5 sm:mt-3 text-base sm:text-xl lg:text-2xl font-medium bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 dark:from-cyan-400 dark:via-sky-300 dark:to-indigo-400 bg-clip-text text-transparent">
            {personal.title}
          </p>

          {/* Tagline */}
          <p className="mt-3.5 sm:mt-4 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {personal.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 sm:mt-8 grid w-full max-w-sm grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            <a
              href="#projects"
              className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:shadow-lg dark:shadow-white/10 dark:hover:bg-zinc-200 transition-all active:scale-95"
            >
              <span>{ui.hero.exploreProjects}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={personal.cvFrontendUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-zinc-200 bg-white px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-100 hover:border-zinc-300 dark:border-white/15 dark:bg-zinc-900/90 dark:text-white dark:hover:bg-zinc-800 dark:hover:border-white/25 transition-all active:scale-95"
            >
              <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-cyan-600 dark:text-cyan-400" />
              <span>{ui.hero.cvFrontend}</span>
            </a>

            <a
              href={personal.cvAndroidUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-zinc-200 bg-white px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-100 hover:border-zinc-300 dark:border-white/15 dark:bg-zinc-900/90 dark:text-white dark:hover:bg-zinc-800 dark:hover:border-white/25 transition-all active:scale-95"
            >
              <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-600 dark:text-emerald-400" />
              <span>{ui.hero.cvAndroid}</span>
            </a>

            <a
              href="#contact"
              className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200/80 bg-zinc-100/70 px-5 py-2.5 sm:py-3 text-sm font-medium text-zinc-700 hover:text-zinc-950 hover:bg-zinc-200/70 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:text-white dark:hover:bg-white/[0.08] transition-all"
            >
              <Mail className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
              <span>{ui.hero.contact}</span>
            </a>
          </div>

          {/* Social Quick Links */}
          <div className="mt-8 flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:text-white dark:hover:border-white/20 transition-all"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:text-white dark:hover:border-white/20 transition-all"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
