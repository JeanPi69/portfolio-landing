import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Providers from "./components/Providers";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Jean Pierre Huapaya — Frontend Developer (Angular · Ionic)",
  description:
    "Frontend Developer building scalable web and mobile applications with Angular and Ionic.",
};

// Runs before first paint: applies the saved theme (default dark) and flags the
// Matrix intro only once per session and never with reduced motion.
const bootScript = `(function(){var d=document.documentElement;var t="dark";try{if(localStorage.getItem("theme")==="light")t="light";}catch(e){}d.classList.remove("dark","light");d.classList.add(t);try{if(!sessionStorage.getItem("introSeen")&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)d.setAttribute("data-intro","1");}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{"[data-fade]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-background">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
