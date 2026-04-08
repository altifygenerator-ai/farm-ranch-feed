import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { Inter, DM_Serif_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const serif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.brand.name,
  description: site.brand.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const overlay = `linear-gradient(${site.theme.overlay}, ${site.theme.overlay}), url(${site.brand.backgroundImage})`;

  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${serif.variable}`}
        style={
          {
            "--site-bg": site.theme.bgColor,
            "--site-bg-image": overlay,
            "--site-text": site.theme.text,
            "--site-muted": site.theme.muted,
            "--site-primary": site.theme.primary,
            "--site-accent": site.theme.accent,
          } as React.CSSProperties
        }
      >
        <Header />
        <main className="w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}