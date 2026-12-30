"use client";

import { Layers, Smartphone, Database, Wrench } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Skills() {
  const { data } = useLanguage();
  const { skillCategories, ui } = data;

  const categoryIcons = [
    <Layers key="fe" className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />,
    <Smartphone key="mobile" className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />,
    <Database key="be" className="h-4 w-4 text-blue-600 dark:text-blue-400" />,
    <Wrench key="tool" className="h-4 w-4 text-purple-600 dark:text-purple-400" />,
  ];

  return (
    <section id="skills" className="py-12 sm:py-16 lg:py-24 border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-600 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-blue-400 dark:shadow-none mb-3">
              <span>{ui.skills.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {ui.skills.heading}
            </h2>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
            {ui.skills.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillCategories.map((group, index) => (
            <div
              key={group.category}
              className="rounded-2xl sm:rounded-3xl border border-zinc-200/80 bg-white/90 p-5 sm:p-6 lg:p-7 shadow-sm hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] dark:hover:border-white/20 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950/80">
                      {categoryIcons[index % categoryIcons.length]}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-950 dark:text-white tracking-tight">
                        {group.category}
                      </h3>
                      <p className="text-xs text-zinc-500">{group.subtitle}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400">
                    {group.skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const isSelfStudied =
                      skill.includes("Self-studied") || skill.includes("Tự học");
                    return (
                      <span
                        key={skill}
                        className={`rounded-xl px-2.5 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-medium transition-all cursor-default ${
                          isSelfStudied
                            ? "border border-dashed border-zinc-300 bg-zinc-50/70 text-zinc-500 hover:border-zinc-400 hover:text-zinc-700 dark:border-white/20 dark:bg-zinc-950/40 dark:text-zinc-400 dark:hover:border-white/35 dark:hover:text-zinc-200"
                            : "border border-zinc-200/80 bg-zinc-50 text-zinc-700 hover:border-cyan-500/50 hover:text-zinc-950 hover:bg-white dark:border-white/[0.08] dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:border-cyan-500/40 dark:hover:text-white dark:hover:bg-zinc-900"
                        }`}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
