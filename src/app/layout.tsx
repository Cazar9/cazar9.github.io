import type { Metadata, Viewport } from "next";
import { Cinzel, Plus_Jakarta_Sans, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Taha Utkan Özbay — Bonfire of Dreams",
  description:
    "Interactive twilight camp portfolio of Taha Utkan Özbay — Computer Engineering student at Gebze Technical University exploring ML systems, autodiff in C++, representation learning, and world models.",
};

export const viewport: Viewport = {
  themeColor: "#0d1321",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${caveat.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#0b101d] text-[#f3ead8] font-sans overflow-x-hidden selection:bg-amber-400/30 selection:text-amber-100">
        {children}
      </body>
    </html>
  );
}
