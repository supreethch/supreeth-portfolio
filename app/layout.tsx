import type { Metadata } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import "./globals.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], axes: ["opsz"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL("https://supreethchittaluri.vercel.app"),
  title: {
    default: "Supreeth Chittaluri",
    template: "%s | Supreeth Chittaluri"
  },
  description:
    "Supreeth Chittaluri, computer science student at the University of Michigan.",
  keywords: [
    "Supreeth Chittaluri",
    "software engineer",
    "University of Michigan",
    "backend engineering",
    "systems programming"
  ],
  authors: [{ name: "Supreeth Chittaluri" }],
  creator: "Supreeth Chittaluri"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
