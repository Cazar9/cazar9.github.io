import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Taha Utkan Özbay — Computer Engineering & ML Systems",
  description:
    "Portfolio of Taha Utkan Özbay, Computer Engineering student at Gebze Technical University building reverse-mode autodiff in C++ and studying representation learning, mechanistic interpretability, and JEPA world models.",
};

export const viewport: Viewport = {
  themeColor: "#09090b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${interTight.variable} ${jetbrainsMono.variable} h-full antialiased dark scroll-smooth`}
    >
      <body className="min-h-full bg-[#09090b] text-[#e4e4e7] font-sans overflow-x-hidden selection:bg-[#eaff00] selection:text-[#09090b]">
        {children}
      </body>
    </html>
  );
}
