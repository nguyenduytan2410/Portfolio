"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { data } = useLanguage();
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-zinc-200/80 bg-white/60 dark:border-white/10 dark:bg-black/40 py-6 sm:py-8 transition-colors">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-white">
            {data.personal.name}
          </p>
          <p className="text-xs text-zinc-500 mt-0.5">
            © {currentYear} {data.ui.footer.copyright}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-100/80 px-3 py-1.5 text-xs text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/80 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/10 transition-colors"
          >
            <ArrowUp className="h-3 w-3" />
            <span>{data.ui.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
