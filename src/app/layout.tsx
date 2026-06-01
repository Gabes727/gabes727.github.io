import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK"],
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL || "#";

export const metadata: Metadata = {
  title:
    "Counterside — On your side of the table | Independent marketing audits & oversight",
  description:
    "I've been the agency. Now I work for you. Counterside is the independent senior marketing operator who audits your spend, holds your agencies to account, and tells you the truth.",
  metadataBase: new URL("https://counterside.co.uk"),
  openGraph: {
    title:
      "Counterside — On your side of the table | Independent marketing audits & oversight",
    description:
      "I've been the agency. Now I work for you. Counterside is the independent senior marketing operator who audits your spend, holds your agencies to account, and tells you the truth.",
    type: "website",
    locale: "en_GB",
    url: "https://counterside.co.uk",
    siteName: "Counterside",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Counterside — On your side of the table | Independent marketing audits & oversight",
    description:
      "I've been the agency. Now I work for you. Counterside is the independent senior marketing operator who audits your spend, holds your agencies to account, and tells you the truth.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${fraunces.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
