import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Providers from "./components/Providers";
import { translations } from "./lib/translations";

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

const title = "Jean Pierre Huapaya — Frontend Developer (Angular · Ionic)";
const description = `${translations.en.hero.headline} ${translations.en.hero.headlineAccent}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://jpierredev.cloud"),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    locale: "en_US",
    alternateLocale: ["es_PE"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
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
      </head>
      <body className="min-h-full flex flex-col bg-background text-on-background">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
