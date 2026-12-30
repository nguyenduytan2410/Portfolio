"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send, Check, Copy, MessageSquare } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { useLanguage } from "@/context/LanguageContext";

export function Contact() {
  const { data } = useLanguage();
  const { personal, ui } = data;
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-24 border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky-600 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-sky-400 dark:shadow-none mb-3">
              <MessageSquare className="h-3 w-3" />
              <span>{ui.contact.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {ui.contact.heading}
            </h2>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
            {ui.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Bento Info Card (5 cols) */}
          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl border border-zinc-200/80 bg-white/90 p-5 sm:p-6 lg:p-8 shadow-sm dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold text-zinc-950 dark:text-white mb-2">
                {ui.contact.directInfoTitle}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                {ui.contact.directInfoSubtitle}
              </p>

              <div className="space-y-3">
                {/* Email */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-zinc-200/70 bg-zinc-50/90 p-3.5 dark:border-white/[0.08] dark:bg-zinc-950/70">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] text-zinc-500">{ui.contact.emailLabel}</div>
                      <div className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-white truncate">
                        {personal.email}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="shrink-0 inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white dark:hover:bg-white/[0.08] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-600 dark:text-emerald-400">{ui.contact.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{ui.contact.copy}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href={`tel:${personal.phone}`}
                  className="flex items-center gap-3 rounded-2xl border border-zinc-200/70 bg-zinc-50/90 p-3.5 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-950/70 dark:hover:border-white/20 transition-colors"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500">{ui.contact.phoneLabel}</div>
                    <div className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-white">
                      {personal.phone}
                    </div>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-zinc-200/70 bg-zinc-50/90 p-3.5 dark:border-white/[0.08] dark:bg-zinc-950/70">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500">{ui.contact.locationLabel}</div>
                    <div className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-white">
                      {personal.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Tiles */}
            <div className="mt-6 pt-5 border-t border-zinc-200/70 dark:border-white/[0.06] flex items-center gap-3">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 py-2.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:text-white dark:hover:border-white/20 transition-all"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 py-2.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:text-white dark:hover:border-white/20 transition-all"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Message Form Card (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl border border-zinc-200/80 bg-white/90 p-5 sm:p-6 lg:p-8 shadow-sm dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
            <h3 className="text-xl font-semibold text-zinc-950 dark:text-white mb-6">
              {ui.contact.formTitle}
            </h3>

            {submitted ? (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 mb-3">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  {ui.contact.successTitle}
                </h4>
                <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                  {ui.contact.successMessagePrefix} {personal.name}. {ui.contact.successMessageSuffix}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-5 text-xs font-medium text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  {ui.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5"
                    >
                      {ui.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder={ui.contact.namePlaceholder}
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-base sm:text-sm text-zinc-900 placeholder-zinc-400 focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-zinc-950/70 dark:text-white dark:placeholder-zinc-600 dark:focus:border-cyan-500/60 dark:focus:bg-zinc-950 transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5"
                    >
                      {ui.contact.emailInputLabel}
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder={ui.contact.emailPlaceholder}
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-base sm:text-sm text-zinc-900 placeholder-zinc-400 focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-zinc-950/70 dark:text-white dark:placeholder-zinc-600 dark:focus:border-cyan-500/60 dark:focus:bg-zinc-950 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5"
                  >
                    {ui.contact.messageLabel}
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    placeholder={ui.contact.messagePlaceholder}
                    className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-base sm:text-sm text-zinc-900 placeholder-zinc-400 focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-zinc-950/70 dark:text-white dark:placeholder-zinc-600 dark:focus:border-cyan-500/60 dark:focus:bg-zinc-950 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 transition-all active:scale-95 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>{isSubmitting ? ui.contact.sending : ui.contact.sendButton}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
