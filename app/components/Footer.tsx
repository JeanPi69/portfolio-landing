"use client";

import { useSyncExternalStore } from "react";
import { CodeXml, Users } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { DISPLAY_NAME, translations } from "../lib/translations";
import FadeIn from "./animations/FadeIn";

const noSubscribe = () => () => {};

export default function Footer() {
  const { lang } = useLanguage();
  const nav = translations[lang].nav;
  // The page is prerendered at build time, so the year is read on the client;
  // the server snapshot (null) keeps hydration consistent.
  const year = useSyncExternalStore(noSubscribe, () => new Date().getFullYear(), () => null);

  const socialLinks = [
    { label: "GitHub", ariaLabel: nav.githubProfile, Icon: CodeXml, href: "https://www.github.com/JeanPi69" },
    {
      label: "LinkedIn",
      ariaLabel: nav.linkedinProfile,
      Icon: Users,
      href: "https://www.linkedin.com/in/walter-jean-pierre-huapaya-ch%C3%A1vez/",
    },
  ];

  return (
    <FadeIn>
      <footer className="bg-surface-container-lowest w-full py-12 border-t border-outline-variant">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 lg:px-12 max-w-[1280px] mx-auto gap-6">
          <p className="font-[family-name:var(--font-space-grotesk)] text-xs tracking-widest uppercase text-primary">
            © {year ? `${year} ` : ""}{DISPLAY_NAME}
          </p>
          <div className="flex items-center gap-6">
            {socialLinks.map(({ label, ariaLabel, Icon, href }) => (
              <a
                key={label}
                href={href}
                aria-label={ariaLabel}
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface-variant hover:text-primary transition-colors inline-flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-xs tracking-widest uppercase"
              >
                <Icon className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </FadeIn>
  );
}
