import type { Metadata } from "next";
import { Geist, Cairo } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { I18nProvider } from "@/lib/i18n/context";
import "./globals.css";
import { LocaleWrapper } from "@/components/locale-wrapper";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "Salon de Coiffure Premium - Tunisie",
  description: "Réservez votre rendez-vous en ligne dans notre salon de coiffure premium à Tunis",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  display: "swap",
  subsets: ["latin", "arabic"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body className={`${geistSans.variable} ${cairo.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <I18nProvider>
            <LocaleWrapper>{children}</LocaleWrapper>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
