"use client";

import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "../contexts/ThemeContext";
import { LanguageProvider } from "../contexts/LanguageContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    // reducedMotion="user" drops transform animations (keeps fades) when the OS
    // asks for reduced motion. Components must not branch on useReducedMotion():
    // it is false on the server and would cause a hydration mismatch.
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>{children}</LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
