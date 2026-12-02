"use client";

import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/translations";
import { StaggerContainer, StaggerItem } from "./animations/FadeIn";
import SectionHeader from "./SectionHeader";
import { Monitor, Server, Wrench } from "lucide-react";

// Same order as skills.categories in translations.ts
const skillIcons = [Monitor, Server, Wrench];
const skillLists = [
  ["Angular", "Ionic", "TypeScript", "JavaScript", "RxJS", "HTML5", "CSS/SCSS"],
  ["Node.js", "PostgreSQL", "Express.js", "REST APIs"],
  ["Git", "GitHub", "GitHub Copilot", "Google Stitch", "GitHub Actions", "Claude Code", "Agile/Scrum"],
];

export default function SkillsSection() {
  const { lang } = useLanguage();
  const t = translations[lang].skills;
  return (
    <section id="skills" className="py-20 md:py-24 border-t border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <SectionHeader eyebrow={t.eyebrow} title={t.sectionTitle} />

        {/* Skill cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" delayStart={0.1}>
          {t.categories.map((category, i) => {
            const Icon = skillIcons[i];
            return (
            <StaggerItem key={i}>
              <div className="border border-outline-variant bg-surface-container p-8 h-full">
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-widest uppercase text-primary mb-6 flex items-center gap-2">
                  <Icon className="size-4" aria-hidden="true" />
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skillLists[i].map((skill) => (
                    <span
                      key={skill}
                      className="border border-outline-variant px-3 py-1 font-[family-name:var(--font-space-grotesk)] text-sm text-on-surface"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
