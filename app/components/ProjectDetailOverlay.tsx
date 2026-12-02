"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { CodeXml, ExternalLink, X } from "lucide-react";
import { PrivateNotices, ProjectImage, type Project } from "./ProjectsSection";
import { useLanguage } from "../contexts/LanguageContext";
import { BRAND, translations } from "../lib/translations";

interface Props {
  project: Project;
  onClose: () => void;
}

export default function ProjectDetailOverlay({ project, onClose }: Props) {
  const { lang } = useLanguage();
  const t = translations[lang].projects;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = "project-detail-title";

  // Move focus into the dialog when it opens
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  // Escape closes; Tab and Shift+Tab stay inside the dialog
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/90"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative bg-surface-container border border-surface-container-highest w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 text-on-surface-variant hover:text-primary transition-colors bg-surface-container/80 border border-surface-container-highest"
          aria-label={t.close}
        >
          <X className="size-6" aria-hidden="true" />
        </button>

        {/* Hero Image */}
        <div
          className={`relative w-full border-b border-surface-container-highest flex-shrink-0 overflow-hidden ${
            project.image ? "h-[260px] md:h-[380px]" : "h-[200px] md:h-[240px]"
          }`}
        >
          {/* Without screenshots the dialog shows a plain backdrop: the spec sheet
              would repeat the stack and status listed below */}
          {project.image ? (
            <ProjectImage project={project} sizes="(min-width: 1024px) 1024px, 100vw" />
          ) : (
            <div className="absolute inset-0 geometric-bg bg-surface-container-lowest" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent opacity-80" />
          <div className="absolute bottom-0 left-0 p-8 w-full flex flex-col gap-2">
            <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-widest uppercase text-primary">
              {project.category}
            </span>
            <h2 id={titleId} className="font-[family-name:var(--font-space-grotesk)] font-bold text-[2.25rem] leading-[1.1] text-on-background m-0">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Overview */}
            <section className="flex flex-col gap-4">
              <h3 className="font-[family-name:var(--font-space-grotesk)] font-semibold text-on-background text-[1.5rem] leading-[1.3] border-b border-surface-container-highest pb-2">
                {t.overview}
              </h3>
              <p className="text-on-surface-variant text-lg leading-relaxed">
                {project.description}
              </p>
              <p className="text-on-surface-variant text-base leading-relaxed">
                {project.fullDescription}
              </p>
            </section>

            {/* Key Specifications */}
            <section className="flex flex-col gap-4">
              <h3 className="font-[family-name:var(--font-space-grotesk)] font-semibold text-on-background text-[1.5rem] leading-[1.3] border-b border-surface-container-highest pb-2">
                {t.keySpecs}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.specs.map((spec) => (
                  <div
                    key={spec.title}
                    className="p-4 border border-surface-container-highest bg-surface flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2 text-primary">
                      <spec.icon className="size-5" aria-hidden="true" />
                      <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-widest uppercase">
                        {spec.title}
                      </span>
                    </div>
                    <p className="text-on-surface text-sm leading-relaxed">
                      {spec.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-8 border-t lg:border-t-0 lg:border-l border-surface-container-highest pt-8 lg:pt-0 lg:pl-8">
            {/* Actions */}
            <div className="flex flex-col gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-primary text-on-primary py-3 px-6 font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-widest uppercase hover:bg-transparent hover:text-primary border border-primary transition-all flex items-center justify-center gap-2"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  {t.detailLive}
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-transparent text-on-surface border border-surface-container-highest py-3 px-6 font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-widest uppercase hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2"
                >
                  <CodeXml className="size-4" aria-hidden="true" />
                  {t.detailSource}
                </a>
              )}
              <PrivateNotices project={project} className="w-full justify-center" />
            </div>

            {/* Tech Stack */}
            <div className="flex flex-col gap-3">
              <h4 className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-widest uppercase text-on-surface-variant">
                {t.stack}
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-surface-container-highest bg-surface px-3 py-1 font-[family-name:var(--font-space-grotesk)] text-xs text-on-surface"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Metadata */}
            <div className="flex flex-col gap-3 border-t border-surface-container-highest pt-4">
              <div className="flex justify-between items-center">
                <span className="font-[family-name:var(--font-space-grotesk)] text-xs text-on-surface-variant">{t.status}</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary" />
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs text-primary">{project.status}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="border-t border-surface-container-highest p-4 flex justify-end">
          <span className="font-[family-name:var(--font-space-grotesk)] text-xs text-on-surface-variant tracking-widest uppercase">
            {`${BRAND} // ${t.detailFooter}`}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
