"use client";

import { ArrowRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/translations";
import FadeIn from "./animations/FadeIn";
import SectionHeader from "./SectionHeader";

export default function ExperienceSection() {
  const { lang } = useLanguage();
  const t = translations[lang].experience;

  return (
    <section id="experience" className="py-20 md:py-24 border-t border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <SectionHeader eyebrow={t.eyebrow} title={t.sectionTitle} />

        {/* Timeline: one block per company, one or more roles inside */}
        <div className="flex flex-col gap-12 border-l border-outline-variant ml-4 pl-8 relative">
          {t.companies.map((entry, i) => (
            <FadeIn key={entry.company} direction="left" delay={i * 0.15}>
              <div className="relative">
                {/* Bullet */}
                <div
                  className={`absolute -left-[37px] top-1 w-3 h-3 ${
                    i === 0
                      ? "bg-primary"
                      : "bg-surface-variant border border-outline-variant"
                  }`}
                />

                <p className="font-[family-name:var(--font-space-grotesk)] text-sm text-primary mb-4">
                  @ {entry.company}
                </p>

                <div className="flex flex-col gap-8">
                  {entry.roles.map((role) => (
                    <div key={role.title}>
                      {/* Header row */}
                      <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-4">
                        <h3 className="font-[family-name:var(--font-space-grotesk)] font-semibold text-on-background text-[1.5rem] leading-[1.3]">
                          {role.title}
                        </h3>
                        <span className="font-[family-name:var(--font-space-grotesk)] text-sm text-on-surface-variant md:ml-auto">
                          {role.period}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-on-surface-variant text-base leading-relaxed mb-4 max-w-3xl">
                        {role.description}
                      </p>

                      {/* Key metric */}
                      {"metric" in role && (
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 border-l-2 border-primary bg-surface-container px-5 py-4 mb-6 max-w-3xl">
                          <span className="font-[family-name:var(--font-space-grotesk)] font-bold text-primary text-3xl whitespace-nowrap">
                            {role.metric.value}
                          </span>
                          <span className="text-on-surface-variant text-sm leading-relaxed">
                            {role.metric.label}
                          </span>
                        </div>
                      )}

                      {/* Bullets */}
                      {role.bullets.length > 0 && (
                        <ul className="flex flex-col gap-2">
                          {role.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2 font-[family-name:var(--font-space-grotesk)] text-sm text-on-surface"
                            >
                              <span className="text-primary mt-px">&gt;</span>
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Link to the matching project card */}
                      {"project" in role && (
                        <a
                          href={`#project-${role.project}`}
                          className="mt-4 inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-widest uppercase text-primary hover:underline underline-offset-4"
                        >
                          {t.viewProject}
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
