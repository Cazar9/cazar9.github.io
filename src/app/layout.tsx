import type { Metadata, Viewport } from "next";
import { Yellowtail, Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const yellowtail = Yellowtail({
  variable: "--font-yellowtail",
  subsets: ["latin"],
  weight: ["400"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Taha Utkan Özbay — Ocean View '86",
  description:
    "Interactive 1986 Vice City Ocean View hotel desk portfolio of Taha Utkan Özbay — Computer Engineering student at Gebze Technical University exploring ML systems, C++ autodiff, representation learning, and world models.",
};

export const viewport: Viewport = {
  themeColor: "#120726",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${yellowtail.variable} ${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#110622] text-[#fff6fb] font-sans overflow-x-hidden selection:bg-[#ff4fd8]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
