"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ChartColumn,
  CodeXml,
  ExternalLink,
  EyeOff,
  Layers,
  Lock,
  Monitor,
  Package,
  Receipt,
  Search,
  Shield,
  UserCog,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { StaggerContainer, StaggerItem } from "./animations/FadeIn";
import ProjectDetailOverlay from "./ProjectDetailOverlay";
import SectionHeader from "./SectionHeader";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/translations";

export type Project = {
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  tags: readonly string[];
  specs: { icon: LucideIcon; title: string; description: string }[];
  githubUrl?: string;
  liveUrl?: string;
  status: string;
};

// Same order as projectList in translations.ts (both languages).
const projectsMeta = [
  {
    image:     "/projects/mini-personal-crm.webp",
    tags:      ["Angular 20", "TypeScript", "RxJS", "JWT Auth", "TailwindCSS", "CRM"],
    specIcons: [Shield, Workflow, Layers, ChartColumn],
    githubUrl: "https://github.com/JeanPi69/mini-personal-crm",
    liveUrl:   "https://mini-crm.jpierredev.cloud",
  },
  {
    image:     "/projects/gestores-empresas.webp",
    tags:      ["NextJS", "TypeScript", "React", "Responsive Design", "SEO", "Business Website", "Corporate Platform"],
    specIcons: [Building2, UserCog, Monitor, Search],
    liveUrl:   "https://gestoresempresas.com/",
  },
  {
    image:     "/projects/alta-montana-erp.webp",
    tags:      ["Angular", "TypeScript", "RxJS", "REST API", "ERP", "Business Management"],
    specIcons: [UserCog, Package, Wrench, Receipt],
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

  function closeDetails() {
    setSelectedProject(null);
    openerRef.current?.focus();
  }

  return (
    <section id="projects" className="py-20 md:py-[120px] bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <SectionHeader eyebrow={t.eyebrow} title={t.sectionTitle} />

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-6" delayStart={0.05}>
          {projects.map((project, i) => {
            const featured = i === 0;
            return (
              <StaggerItem key={project.title} className={featured ? "lg:col-span-2" : undefined}>
                <article
                  className={`relative border border-outline-variant bg-surface-container group flex flex-col h-full hover:border-primary/50 transition-colors ${
                    featured ? "lg:flex-row" : ""
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`relative h-64 overflow-hidden border-outline-variant ${
                      featured ? "border-b lg:border-b-0 lg:border-r lg:w-1/2 lg:h-auto lg:min-h-[360px]" : "border-b"
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes={CARD_IMAGE_SIZES}
                      preload={featured}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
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
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailOverlay project={selectedProject} onClose={closeDetails} />
        )}
      </AnimatePresence>
    </section>
  );
}
