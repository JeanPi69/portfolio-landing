"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";
import { BRAND, translations } from "../lib/translations";

const CHARS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン" +
  "0123456789ABCDEF<>{}[]|/\\;:@#$%";

interface MatrixIntroProps {
  onComplete: () => void;
}

export default function MatrixIntro({ onComplete }: MatrixIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(true);
  const { lang } = useLanguage();
  const t = translations[lang].intro;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const FONT_SIZE = 14;
    // Stagger drops so they don't all start at the top simultaneously
    const drops: number[] = [];

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Recalculate columns: add new ones staggered, drop the ones offscreen
      const cols = Math.floor(canvas.width / FONT_SIZE);
      while (drops.length < cols) drops.push(Math.floor(Math.random() * -60));
      drops.length = cols;
    };
    setSize();
    window.addEventListener("resize", setSize);

    let animId: number;

    const draw = () => {
      // Overlay with bg color to create the fading trail
      ctx.fillStyle = "rgba(16, 20, 21, 0.06)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${FONT_SIZE}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * FONT_SIZE;

        // Skip columns still offscreen
        if (y < 0) {
          drops[i]++;
          continue;
        }

        const char = CHARS[Math.floor(Math.random() * CHARS.length)];

        // Head sparkle: ~8% chance of bright white
        ctx.fillStyle = Math.random() > 0.92 ? "#ecfdf5" : "#4edea3";
        ctx.fillText(char, i * FONT_SIZE, y);

        // Reset when past bottom
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = Math.floor(Math.random() * -30);
        } else {
          drops[i]++;
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    // Begin exit after 2s of rain
    const exitTimer = setTimeout(() => setVisible(false), 2000);

    return () => {
      cancelAnimationFrame(animId);
      clearTimeout(exitTimer);
      window.removeEventListener("resize", setSize);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {/* Fixed dark palette: the intro is always a terminal, whatever the theme */}
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-[#101415] overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Canvas rain */}
          <canvas ref={canvasRef} className="block" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-8 right-8 z-10 border border-[#3c4a42] bg-[#101415]/80 px-4 py-2 font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-widest uppercase text-[#4edea3] hover:border-[#4edea3] transition-colors"
          >
            {t.skip}
          </button>

          {/* Center overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col items-center gap-4"
            >
              <p className="font-[family-name:var(--font-space-grotesk)] text-[#4edea3] text-[10px] tracking-[0.5em] uppercase">
                {t.boot}
              </p>

              <div className="w-72 h-px bg-[#3c4a42]" />

              <p className="font-[family-name:var(--font-space-grotesk)] text-[#e0e3e5] font-bold text-3xl tracking-[0.3em]">
                {BRAND}
              </p>

              <p className="font-[family-name:var(--font-space-grotesk)] text-[#bbcabf] text-[10px] tracking-[0.4em] uppercase">
                {t.version}
              </p>

              {/* Progress bar */}
              <div className="w-72 h-px bg-[#3c4a42] relative overflow-hidden mt-2">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-[#4edea3]"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.8, duration: 1.5, ease: "easeInOut" }}
                />
              </div>

              <motion.p
                className="font-[family-name:var(--font-space-grotesk)] text-[#bbcabf] text-[10px] tracking-[0.3em] uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ delay: 0.8, duration: 1.5, times: [0, 0.1, 0.8, 1] }}
              >
                {t.loading}
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
