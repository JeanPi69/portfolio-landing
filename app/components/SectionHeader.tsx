import FadeIn from "./animations/FadeIn";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  className?: string;
}

export default function SectionHeader({ eyebrow, title, className = "mb-12" }: SectionHeaderProps) {
  return (
    <FadeIn>
      <div className={`flex flex-col gap-4 ${className}`}>
        <p className="font-mono text-xs tracking-widest text-primary">{eyebrow}</p>
        <h2 className="font-[family-name:var(--font-space-grotesk)] font-semibold text-on-background text-[2.25rem] leading-[1.2]">
          {title}
        </h2>
        <div className="h-px w-24 bg-primary" />
      </div>
    </FadeIn>
  );
}
