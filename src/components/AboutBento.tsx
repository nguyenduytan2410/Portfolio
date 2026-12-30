"use client";

import { MapPin, Briefcase, GraduationCap, Sparkles, Smartphone, Globe, Layers, Calendar } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function AboutBento() {
  const { data } = useLanguage();
  const { personal, stats, education, ui } = data;

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-24 border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-600 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-cyan-400 dark:shadow-none mb-3">
              <Sparkles className="h-3 w-3" />
              <span>{ui.about.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {ui.about.heading}
            </h2>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
            {ui.about.subtitle}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {/* Card 1: Main Bio */}
          <div className="md:col-span-2 lg:col-span-5 rounded-2xl sm:rounded-3xl border border-zinc-200/80 bg-white/90 p-5 sm:p-6 lg:p-8 shadow-sm dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] relative overflow-hidden flex flex-col justify-between group hover:border-zinc-300 dark:hover:border-white/20 transition-all">
            <div className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-cyan-500/10 blur-3xl group-hover:bg-cyan-500/15 transition-colors" />
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-3">
                <Briefcase className="h-4 w-4" />
                <span>{ui.about.introLabel}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white mb-3">
                {ui.about.introTitle}
              </h3>
              <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {personal.about}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-200/80 dark:border-white/[0.06] flex flex-wrap items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 border border-zinc-200/80 px-3 py-1 text-zinc-700 dark:bg-white/[0.04] dark:border-white/[0.08] dark:text-zinc-300">
                <Globe className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                {ui.about.webPill}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 border border-zinc-200/80 px-3 py-1 text-zinc-700 dark:bg-white/[0.04] dark:border-white/[0.08] dark:text-zinc-300">
                <Smartphone className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                {ui.about.androidPill}
              </span>
            </div>
          </div>

          {/* Card 2: Current Work & Work Location */}
          <div className="md:col-span-1 lg:col-span-3 rounded-2xl sm:rounded-3xl border border-zinc-200/80 bg-white/90 p-5 sm:p-6 shadow-sm dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex flex-col justify-between group hover:border-zinc-300 dark:hover:border-white/20 transition-all">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3">
                <MapPin className="h-4 w-4" />
                <span>{ui.about.currentLabel}</span>
              </div>
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                {personal.currentCompany}
              </h3>
              <div className="mt-1 inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <Calendar className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                <span>{ui.about.currentPeriod}</span>
              </div>

              <div className="mt-4 space-y-2">
                {ui.about.currentRoles.map((item, idx) => (
                  <div
                    key={item.role}
                    className="rounded-xl border border-zinc-200/70 bg-zinc-50/90 px-3 py-2 dark:border-white/[0.06] dark:bg-zinc-950/60"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-white">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          idx === 0 ? "bg-cyan-500 dark:bg-cyan-400" : "bg-emerald-500 dark:bg-emerald-400"
                        }`}
                      />
                      <span>{item.role}</span>
                    </div>
                    <div className="mt-0.5 pl-3.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                      {item.stack}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 space-y-1.5 rounded-2xl border border-zinc-200/70 bg-zinc-50/90 p-3.5 text-xs dark:border-white/[0.06] dark:bg-zinc-950/60">
              <div className="text-zinc-500">{ui.about.locationLabel}</div>
              <div className="font-medium text-zinc-800 dark:text-zinc-200 leading-relaxed">
                {personal.workLocation}
              </div>
            </div>
          </div>

          {/* Card 3: Education */}
          <div className="md:col-span-1 lg:col-span-4 rounded-2xl sm:rounded-3xl border border-zinc-200/80 bg-white/90 p-5 sm:p-6 shadow-sm dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex flex-col justify-between group hover:border-zinc-300 dark:hover:border-white/20 transition-all">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-4">
                <GraduationCap className="h-4 w-4" />
                <span>{ui.about.educationLabel}</span>
              </div>

              <div className="space-y-3">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-2xl border border-zinc-200/70 bg-zinc-50/90 p-3.5 space-y-1.5 dark:border-white/[0.06] dark:bg-zinc-950/60"
                  >
                    <h3 className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white leading-snug">
                      {edu.school}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300">
                        <Calendar className="h-3 w-3 text-purple-600 dark:text-purple-400" />
                        {edu.yearRange}
                      </span>
                      {edu.gpa && (
                        <span className="inline-flex items-center rounded-full border border-purple-500/25 bg-purple-500/10 px-2 py-0.5 text-[10px] font-semibold text-purple-700 dark:text-purple-300">
                          {ui.about.gpaLabel}: {edu.gpa}
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-zinc-500 dark:text-zinc-400 leading-snug">
                      <span className="text-zinc-500">{ui.about.majorLabel}: </span>
                      <span className="text-zinc-700 dark:text-zinc-300">
                        {edu.degree} – {edu.major}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: 4 Bento Stat Cards */}
          <div className="md:col-span-2 lg:col-span-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-center rounded-2xl border border-zinc-200/80 bg-white/80 p-4 sm:p-5 shadow-sm hover:border-zinc-300 hover:bg-white dark:border-white/[0.08] dark:bg-zinc-900/40 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] dark:hover:bg-zinc-900/70 dark:hover:border-white/15 transition-all"
              >
                <div className="text-lg sm:text-2xl xl:text-[28px] font-bold tracking-tight text-zinc-950 dark:text-white whitespace-nowrap">
                  {item.value}
                </div>
                <div className="mt-1 text-[11px] sm:text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Row 3: Architecture & Focus Card */}
          <div className="md:col-span-2 lg:col-span-12 rounded-2xl sm:rounded-3xl border border-zinc-200/80 bg-gradient-to-r from-white via-zinc-50/80 to-white p-5 sm:p-6 shadow-sm dark:border-white/[0.08] dark:from-zinc-900/70 dark:via-zinc-900/50 dark:to-zinc-900/70 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-100 text-cyan-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-cyan-400">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-zinc-950 dark:text-white">
                  {ui.about.focusTitle}
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {ui.about.focusSubtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {["React.js", "TypeScript", "TailwindCSS", "Zustand", "Android (Java)", "MVVM"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-zinc-200 bg-zinc-100/80 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-zinc-950/80 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
