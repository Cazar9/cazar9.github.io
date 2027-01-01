import type { Metadata, Viewport } from "next";
import { Rajdhani, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Taha Utkan Özbay // CAZAR_OS — Netrunner Portfolio",
  description:
    "Night City Cyberdeck OS portfolio of Taha Utkan Özbay — Computer Engineering student at Gebze Technical University building ML systems, C++ autodiff from scratch, representation learning, and world models (JEPA).",
};

export const viewport: Viewport = {
  themeColor: "#05070c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${rajdhani.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#05070c] text-[#f1f5f9] font-sans overflow-x-hidden selection:bg-[#fcee0a] selection:text-[#05070c]">
        {children}
      </body>
    </html>
  );
}
