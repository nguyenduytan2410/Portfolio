"use client";

import { Briefcase, Calendar, GraduationCap, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Experience() {
  const { data } = useLanguage();
  const { experiences, education, certifications, ui } = data;

  return (
    <section id="experience" className="py-12 sm:py-16 lg:py-24 border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-600 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-emerald-400 dark:shadow-none mb-3">
              <Briefcase className="h-3 w-3" />
              <span>{ui.experience.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {ui.experience.heading}
            </h2>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
            {ui.experience.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column: Work Experience (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 px-1 mb-2 flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span>{ui.experience.workTitle}</span>
            </h3>

            {experiences.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl sm:rounded-3xl border border-zinc-200/80 bg-white/90 p-5 sm:p-6 shadow-sm hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] dark:hover:border-white/20 transition-all"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 className="text-lg font-semibold text-zinc-950 dark:text-white">{item.role}</h4>
                    <div className="text-sm font-medium text-cyan-600 dark:text-cyan-400 mt-0.5">
                      {item.company}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-zinc-950/70 dark:text-zinc-300">
                    <Calendar className="h-3 w-3 text-zinc-500 dark:text-zinc-400" />
                    {item.period}
                  </span>
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-l border-zinc-200 dark:border-white/10 pl-3.5">
                  {item.highlights.map((hl, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {hl}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-zinc-200/70 dark:border-white/[0.06]">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:border-white/[0.07] dark:bg-zinc-950/70 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Education & Certifications (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 px-1 mb-2 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span>{ui.experience.educationTitle}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-2xl sm:rounded-3xl border border-zinc-200/80 bg-white/90 p-5 shadow-sm hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] dark:hover:border-white/20 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-base font-semibold text-zinc-950 dark:text-white leading-snug">
                      {edu.school}
                    </h4>
                  </div>
                  <div className="text-xs font-medium text-purple-600 dark:text-purple-400 mt-1.5">
                    {edu.degree} • {edu.major}
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3 w-3 text-purple-600 dark:text-purple-400" />
                      <span>{edu.yearRange}</span>
                    </span>
                    {edu.gpa && (
                      <span className="inline-flex items-center rounded-full border border-purple-500/25 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700 dark:text-purple-300">
                        {ui.about.gpaLabel}: {edu.gpa}
                      </span>
                    )}
                  </div>
                  {edu.details.map((detail, idx) => (
                    <p key={idx} className="mt-2.5 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {detail}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* Certifications Card */}
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 px-1 pt-2 mb-2 flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span>{ui.experience.certificationsTitle}</span>
            </h3>

            <div className="rounded-2xl sm:rounded-3xl border border-zinc-200/80 bg-white/90 p-5 shadow-sm dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] space-y-4">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className={idx !== 0 ? "pt-3.5 border-t border-zinc-200/70 dark:border-white/[0.06]" : ""}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-zinc-900 dark:text-white">
                      {cert.title}
                    </span>
                    <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-600 dark:bg-white/[0.05] dark:text-zinc-400">
                      {cert.year}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
