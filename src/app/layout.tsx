import { Outfit } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import { siteUrl } from "@/lib/site";
import type { Metadata } from "next";

const title = "FAH. | Creative Developer Portfolio";
const description =
  "Official portfolio of Fauzan Ashril Hakiim. A premium showcase of digital craftsmanship, cinematic UI/UX, and high-performance engineering.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "FAH.", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.variable} data-scroll-behavior="smooth">
      <body className="font-sans bg-background text-foreground antialiased selection:bg-sky-100">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
