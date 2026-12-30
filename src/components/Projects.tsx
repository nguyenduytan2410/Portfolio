"use client";

import { useEffect, useState } from "react";
import {
  ExternalLink,
  FolderGit2,
  Monitor,
  Smartphone,
  Cpu,
  Users,
  Calendar,
  Lock,
  ZoomIn,
  Images,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { type Project, type ProjectCategory, type ProjectImage } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

const categories = ["all", "web", "android", "research"] as const;

interface GalleryModalState {
  title: string;
  images: ProjectImage[];
  index: number;
}

function getProjectImages(project: Project): ProjectImage[] {
  if (project.images && project.images.length > 0) {
    return project.images;
  }
  if (project.image) {
    return [{ src: project.image, caption: project.title }];
  }
  return [];
}

export function Projects() {
  const { data } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>("all");
  const [galleryModal, setGalleryModal] = useState<GalleryModalState | null>(null);
  const { projects, ui } = data;

  useEffect(() => {
    if (!galleryModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setGalleryModal(null);
      } else if (e.key === "ArrowLeft" && galleryModal.images.length > 1) {
        setGalleryModal((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
            : null
        );
      } else if (e.key === "ArrowRight" && galleryModal.images.length > 1) {
        setGalleryModal((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [galleryModal]);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const getCategoryIcon = (category: ProjectCategory) => {
    switch (category) {
      case "web":
        return <Monitor className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />;
      case "android":
        return <Smartphone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
      case "research":
        return <Cpu className="h-4 w-4 text-purple-600 dark:text-purple-400" />;
    }
  };

  const getCategoryGradient = (category: ProjectCategory) => {
    switch (category) {
      case "web":
        return "from-cyan-500/10 via-blue-500/5 to-transparent dark:from-cyan-500/15 dark:via-blue-500/5";
      case "android":
        return "from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-500/15 dark:via-teal-500/5";
      case "research":
        return "from-purple-500/10 via-indigo-500/5 to-transparent dark:from-purple-500/15 dark:via-indigo-500/5";
    }
  };

  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-24 border-t border-zinc-200/80 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-purple-600 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-purple-400 dark:shadow-none mb-3">
              <FolderGit2 className="h-3 w-3" />
              <span>{ui.projects.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {ui.projects.heading}
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 max-w-xl">
              {ui.projects.subtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex max-w-full flex-nowrap overflow-x-auto sm:flex-wrap gap-1.5 rounded-2xl border border-zinc-200/80 bg-zinc-100/80 dark:border-white/[0.08] dark:bg-zinc-900/60 p-1.5 self-start md:self-auto">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 whitespace-nowrap rounded-xl px-3 sm:px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-zinc-900 text-white shadow-sm dark:bg-white dark:text-zinc-950"
                      : "text-zinc-600 hover:text-zinc-950 hover:bg-white/80 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/[0.06]"
                  }`}
                >
                  {ui.projects.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project) => {
            const projectImages = getProjectImages(project);
            const hasImages = projectImages.length > 0;
            const hasMultiple = projectImages.length > 1;

            return (
              <div
                key={project.id}
                className="group rounded-2xl sm:rounded-3xl border border-zinc-200/80 bg-white/90 shadow-sm dark:border-white/[0.08] dark:bg-zinc-900/50 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] overflow-hidden flex flex-col justify-between hover:border-zinc-300 dark:hover:border-white/20 transition-all duration-300"
              >
                {/* Consistent Category Header Bar */}
                <div
                  className={`relative border-b border-zinc-200/70 dark:border-white/[0.06] bg-gradient-to-br ${getCategoryGradient(
                    project.category
                  )} px-4 py-3 sm:px-6 sm:py-4 flex flex-wrap items-center justify-between gap-2`}
                >
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-zinc-200/80 bg-white/85 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-medium text-zinc-800 dark:border-white/10 dark:bg-zinc-950/70 dark:text-zinc-200 backdrop-blur-sm">
                    {getCategoryIcon(project.category)}
                    <span>{ui.projects.categories[project.category]}</span>
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-3 text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {project.period}
                    </span>
                    {project.teamSize && (
                      <span className="hidden sm:inline-flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {project.teamSize}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Title Row + Compact Corner Image Thumbnail */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium text-zinc-500 mb-1">
                          {project.client}
                        </div>
                        <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-400 transition-colors">
                          {project.title}
                        </h3>
                      </div>

                      {hasImages && (
                        <button
                          type="button"
                          onClick={() =>
                            setGalleryModal({
                              title: project.title,
                              images: projectImages,
                              index: 0,
                            })
                          }
                          title={ui.projects.viewGallery}
                          aria-label={`${ui.projects.viewGallery}: ${project.title}`}
                          style={{ width: 84, height: 56 }}
                          className="group/thumb relative shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-white p-1 shadow-sm hover:border-cyan-500/60 hover:shadow-md dark:border-white/15 dark:hover:border-cyan-400/60 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500/60"
                        >
                          <img
                            src={projectImages[0].src}
                            alt={projectImages[0].caption || project.title}
                            style={{ width: "100%", height: "100%", objectFit: "contain" }}
                            className="transition-transform duration-300 group-hover/thumb:scale-105"
                            loading="lazy"
                          />
                          <span className="pointer-events-none absolute right-1 bottom-1 inline-flex items-center gap-0.5 rounded-md bg-zinc-950/80 px-1.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                            {hasMultiple ? (
                              <>
                                <Images className="h-2.5 w-2.5 text-cyan-400" />
                                <span>{projectImages.length}</span>
                              </>
                            ) : (
                              <ZoomIn className="h-2.5 w-2.5 text-cyan-400" />
                            )}
                          </span>
                        </button>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Highlights */}
                    {project.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-l border-zinc-200 dark:border-white/10 pl-3.5">
                        {project.highlights.map((item, idx) => (
                          <li key={idx} className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:border-white/[0.07] dark:bg-zinc-950/70 dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  {(project.liveUrl || project.githubUrl || project.isPrivateResearch) && (
                    <div className="mt-6 pt-4 border-t border-zinc-200/70 dark:border-white/[0.06] flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 transition-all"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{ui.projects.liveDemo}</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-100/80 px-4 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-200/80 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:bg-white/[0.1] transition-all"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>{ui.projects.viewGithub}</span>
                        </a>
                      )}
                      {project.isPrivateResearch && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-50 px-3.5 py-1.5 text-xs font-medium text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300">
                          <Lock className="h-3.5 w-3.5" />
                          <span>{ui.projects.privateResearchBadge}</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Gallery Modal (Supports single image & multi-image list) */}
      {galleryModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={galleryModal.title}
          onClick={() => setGalleryModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2.5 sm:p-6 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white shadow-2xl dark:border-white/15 dark:bg-zinc-900"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-zinc-200/80 px-5 py-3.5 dark:border-white/10">
              <div className="min-w-0">
                <h4 className="truncate text-sm font-semibold text-zinc-900 dark:text-white">
                  {galleryModal.title}
                </h4>
                {galleryModal.images[galleryModal.index]?.caption && (
                  <p className="truncate text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {galleryModal.images[galleryModal.index].caption}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                {galleryModal.images.length > 1 && (
                  <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300">
                    {galleryModal.index + 1} / {galleryModal.images.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setGalleryModal(null)}
                  aria-label={ui.projects.closePreview}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300 dark:hover:bg-white/15 dark:hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Main Image Stage */}
            <div className="relative flex flex-1 items-center justify-center bg-zinc-50 p-3 sm:p-5 dark:bg-zinc-950/60">
              <div className="flex w-full items-center justify-center overflow-hidden rounded-2xl bg-white p-2 sm:p-3 shadow-inner">
                <img
                  src={galleryModal.images[galleryModal.index].src}
                  alt={galleryModal.images[galleryModal.index].caption || galleryModal.title}
                  style={{ maxHeight: "68vh", width: "100%", objectFit: "contain" }}
                />
              </div>

              {galleryModal.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setGalleryModal((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.images.length) % prev.images.length,
                            }
                          : null
                      )
                    }
                    aria-label={ui.projects.prevImage}
                    className="absolute left-4 sm:left-6 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950/75 text-white shadow-lg hover:bg-zinc-900 transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setGalleryModal((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.images.length,
                            }
                          : null
                      )
                    }
                    aria-label={ui.projects.nextImage}
                    className="absolute right-4 sm:right-6 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950/75 text-white shadow-lg hover:bg-zinc-900 transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Multi-Image Thumbnail Strip */}
            {galleryModal.images.length > 1 && (
              <div className="flex items-center justify-center gap-2 overflow-x-auto border-t border-zinc-200/80 bg-white px-4 py-3 dark:border-white/10 dark:bg-zinc-900">
                {galleryModal.images.map((img, idx) => {
                  const isActive = idx === galleryModal.index;
                  return (
                    <button
                      key={`${img.src}-${idx}`}
                      type="button"
                      onClick={() =>
                        setGalleryModal((prev) => (prev ? { ...prev, index: idx } : null))
                      }
                      style={{ width: 64, height: 48 }}
                      className={`shrink-0 overflow-hidden rounded-lg border bg-white p-0.5 transition-all ${
                        isActive
                          ? "border-cyan-500 ring-2 ring-cyan-500/40"
                          : "border-zinc-200 opacity-65 hover:opacity-100 dark:border-white/15"
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.caption || `${galleryModal.title} ${idx + 1}`}
                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
