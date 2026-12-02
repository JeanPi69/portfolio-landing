"use client";

import { useSyncExternalStore } from "react";
import MatrixIntro from "./MatrixIntro";

// The inline script in layout.tsx sets data-intro="1" on <html> only when the
// intro has not been seen this session and reduced motion is off. Without
// JavaScript the attribute is never set, so the content stays visible.
function readIntroFlag() {
  return document.documentElement.dataset.intro === "1";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-intro"],
  });
  return () => observer.disconnect();
}

function finishIntro() {
  try {
    sessionStorage.setItem("introSeen", "1");
  } catch {
    // Storage unavailable: the intro may show again on the next load.
  }
  delete document.documentElement.dataset.intro;
}

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  const showIntro = useSyncExternalStore(subscribe, readIntroFlag, () => false);

  return (
    <>
      {showIntro && <MatrixIntro onComplete={finishIntro} />}
      <div id="page-content">{children}</div>
    </>
  );
}
