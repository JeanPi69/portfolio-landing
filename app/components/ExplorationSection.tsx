"use client";

import { StaggerContainer, StaggerItem } from "./animations/FadeIn";
import SectionHeader from "./SectionHeader";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../lib/translations";

// React & Next.js, Frontend Testing, AI-Powered Applications, Software Architecture
const icons = ["code", "bug_report", "smart_toy", "architecture"];

export default function ExplorationSection() {
  const { lang } = useLanguage();
  const t = translations[lang].explorations;
  const explorations = t.items.map((item, i) => ({ ...item, icon: icons[i] }));

  return (
    <section className="py-20 md:py-[120px] bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <SectionHeader eyebrow={t.eyebrow} title={t.sectionTitle} />

        {/* Cards */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6" delayStart={0.1}>
          {explorations.map((item) => (
            <StaggerItem key={item.title}>
              <div className="border border-outline-variant bg-surface p-6 flex flex-col items-center text-center gap-4 hover:border-primary transition-colors h-full">
                <span className="material-symbols-outlined text-4xl text-primary">
                  {item.icon}
                </span>
                <h3 className="font-[family-name:var(--font-space-grotesk)] font-semibold text-on-background text-lg">
                  {item.title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
