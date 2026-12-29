import { Archivo } from "next/font/google";
import "./globals.css";
import Stage from "@/components/Stage";
import { siteUrl } from "@/lib/site";
import type { Metadata } from "next";

const title = "Fauzan Hakiim, software engineer";
const description =
  "The portfolio of Fauzan Ashril Hakiim. Web, mobile design, and AI.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Fauzan Hakiim" },
  description,
  openGraph: { title, description, siteName: "Fauzan Hakiim", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans bg-bg text-fg antialiased">
        <Stage />
        {children}
      </body>
    </html>
  );
}
