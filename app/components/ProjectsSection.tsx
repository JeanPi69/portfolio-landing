"use client";

import { Fragment, useCallback, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowRight,
  Building2,
  CalendarDays,
  Camera,
  ChartColumn,
  CodeXml,
  ExternalLink,
  EyeOff,
  FileText,
  Languages,
  Layers,
  Lock,
  MapPin,
  Monitor,
  Package,
  Radio,
  Search,
  Shield,
  UserCog,
  Wallet,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { StaggerContainer, StaggerItem } from "./animations/FadeIn";
import ProjectDetailOverlay from "./ProjectDetailOverlay";
import SectionHeader from "./SectionHeader";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/translations";

export type Project = {
  // Anchor id (#project-<slug>) used by the experience timeline
  slug: string;
  // Mobile apps without screenshots show a phone outline in the placeholder
  mobile?: boolean;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  // Without an image the card shows a placeholder (screenshots kept private)
  image?: string;
  imageAlt?: string;
  tags: readonly string[];
  specs: { icon: LucideIcon; title: string; description: string }[];
  githubUrl?: string;
  liveUrl?: string;
  status: string;
};

// Same order as projectList in translations.ts (both languages).
const projectsMeta = [
  {
    slug:      "crm",
    image:     "/projects/mini-personal-crm.webp",
    specIcons: [Shield, Workflow, Layers, ChartColumn],
    githubUrl: "https://github.com/JeanPi69/mini-personal-crm",
    liveUrl:   "https://mini-crm.jpierredev.cloud",
  },
  {
    slug:      "billex",
    mobile:    true,
    specIcons: [UserCog, ArrowLeftRight, Radio, ChartColumn],
  },
  {
    slug:      "skinalliance",
    mobile:    true,
    specIcons: [CalendarDays, MapPin, Camera, Languages],
  },
  {
    slug:      "gestores",
    image:     "/projects/gestores-empresas.webp",
    specIcons: [Building2, UserCog, Monitor, Search],
    liveUrl:   "https://gestoresempresas.com/",
  },
  {
    slug:      "alta-montana",
    image:     "/projects/alta-montana-erp.webp",
    specIcons: [Building2, Wallet, FileText, Package],
  },
] as const;

const CARD_IMAGE_SIZES = "(min-width: 1280px) 592px, (min-width: 1024px) 50vw, 100vw";

const linkBase =
  "relative z-10 w-full sm:w-auto justify-center whitespace-nowrap px-4 py-2 font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-widest uppercase transition-colors inline-flex items-center gap-2";

/** Non-interactive notices for projects without public code or demo. */
export function PrivateNotices({ project, className = "" }: { project: Project; className?: string }) {
  const { lang } = useLanguage();
  const t = translations[lang].projects;
  const badge =
    "inline-flex items-center gap-2 border border-dashed border-outline-variant px-3 py-2 font-[family-name:var(--font-space-grotesk)] text-xs text-on-surface-variant";

  return (
    <>
      {!project.githubUrl && (
        <span className={`${badge} ${className}`}>
          <Lock className="size-3.5" aria-hidden="true" />
          {t.privateCode}
        </span>
      )}
      {!project.liveUrl && (
        <span className={`${badge} ${className}`}>
          <EyeOff className="size-3.5" aria-hidden="true" />
          {t.noPublicDemo}
        </span>
      )}
    </>
  );
}

/** Project screenshot, or a terminal-style spec sheet when screenshots stay private. */
export function ProjectImage({
  project,
  sizes,
  className = "",
}: {
  project: Project;
  sizes: string;
  className?: string;
}) {
  const { lang } = useLanguage();
  const t = translations[lang].projects;

  if (!project.image) {
    const rows = [
      { key: t.previewType, value: project.category },
      { key: t.stack, value: project.tags.slice(0, 3).join(" · ") },
      { key: t.status, value: project.status },
    ];
    return (
      <div
        role="img"
        aria-label={t.noPreview}
        className="absolute inset-0 geometric-bg bg-surface-container-lowest flex items-center justify-center gap-8 px-8"
      >
        {project.mobile && (
          <div
            aria-hidden="true"
            className="hidden sm:flex flex-col gap-2 w-24 h-44 shrink-0 rounded-[1.25rem] border-2 border-outline-variant bg-surface-container p-3"
          >
            <span className="mx-auto mb-2 h-1 w-8 rounded-full bg-outline-variant" />
            <span className="h-2 w-3/4 bg-primary/70" />
            <span className="h-2 w-full bg-outline-variant" />
            <span className="h-2 w-5/6 bg-outline-variant" />
            <span className="mt-auto h-6 w-full border border-primary/60" />
          </div>
        )}
        <div aria-hidden="true" className="font-mono text-xs leading-relaxed min-w-0">
          <p className="text-primary mb-3">$ cat {project.slug}.app</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
            {rows.map((row) => (
              <Fragment key={row.key}>
                <dt className="text-on-surface-variant lowercase">{row.key}</dt>
                <dd className="text-on-surface">{row.value}</dd>
              </Fragment>
            ))}
          </dl>
          <p className="mt-3 text-on-surface-variant">{"// "}{t.noPreview}</p>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={project.imageAlt ?? ""}
      fill
      sizes={sizes}
      className={`object-cover ${className}`}
    />
  );
}

export default function ProjectsSection() {
  const { lang } = useLanguage();
  const t = translations[lang].projects;
  const projects: Project[] = t.projectList.map((p, i) => {
    const { specIcons, ...meta } = projectsMeta[i];
    return {
      ...p,
      ...meta,
      specs: p.specs.map((s, j) => ({ ...s, icon: specIcons[j] })),
    };
  });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  // The button that opened the detail, so focus can return to it on close
  const openerRef = useRef<HTMLButtonElement | null>(null);

  function openDetails(project: Project, opener: HTMLButtonElement) {
    openerRef.current = opener;
    setSelectedProject(project);
  }

  // Stable reference so the dialog's key listener is not re-subscribed on every render
  const closeDetails = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="projects" className="py-20 md:py-24 bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <SectionHeader eyebrow={t.eyebrow} title={t.sectionTitle} />

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-6" delayStart={0.05}>
          {projects.map((project, i) => {
            const featured = i === 0;
            return (
              <StaggerItem key={project.title} className={featured ? "lg:col-span-2" : undefined}>
                <article
                  id={`project-${project.slug}`}
                  className={`scroll-mt-24 relative border border-outline-variant bg-surface-container group flex flex-col h-full hover:border-primary/50 transition-colors ${
                    featured ? "lg:flex-row" : ""
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`relative h-64 overflow-hidden border-outline-variant ${
                      featured ? "border-b lg:border-b-0 lg:border-r lg:w-1/2 lg:h-auto lg:min-h-[360px]" : "border-b"
                    }`}
                  >
                    <ProjectImage
                      project={project}
                      sizes={CARD_IMAGE_SIZES}
                      className="transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Content */}
                  <div className={`p-8 flex flex-col flex-grow ${featured ? "lg:w-1/2" : ""}`}>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] font-semibold text-on-background text-[1.5rem] leading-[1.3] mb-4">
                      {project.title}
                    </h3>
                    <p className="text-on-surface-variant text-base leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-outline-variant px-2 py-1 font-[family-name:var(--font-space-grotesk)] text-xs text-on-surface"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 mt-auto">
                      {/* Stretched button: its ::after covers the whole card, so clicking anywhere opens the detail */}
                      <button
                        type="button"
                        onClick={(e) => openDetails(project, e.currentTarget)}
                        className="w-full sm:w-auto justify-center whitespace-nowrap px-4 py-2 font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-widest uppercase transition-colors inline-flex items-center gap-2 bg-primary text-on-primary border border-primary hover:bg-primary-fixed after:absolute after:inset-0 after:content-['']"
                      >
                        {t.viewDetails}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${linkBase} border border-primary text-primary hover:bg-primary hover:text-on-primary`}
                        >
                          <ExternalLink className="size-4" aria-hidden="true" />
                          {t.liveDeploy}
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${linkBase} border border-outline-variant text-on-background hover:border-on-background`}
                        >
                          <CodeXml className="size-4" aria-hidden="true" />
                          {t.source}
                        </a>
                      )}
                      <PrivateNotices project={project} />
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>

      {/* Project Detail Overlay */}
      {/* Return focus only after the exit animation, when the dialog's focus trap is gone */}
      <AnimatePresence onExitComplete={() => openerRef.current?.focus()}>
        {selectedProject && (
          <ProjectDetailOverlay project={selectedProject} onClose={closeDetails} />
        )}
      </AnimatePresence>
    </section>
  );
}
