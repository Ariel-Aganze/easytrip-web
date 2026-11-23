import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "material-symbols/outlined.css"; // self-hosted Material Symbols icons (no CDN)
import "./globals.css";
import { I18nProvider } from "@/i18n/I18nProvider";
import { AuthProvider } from "@/features/auth/AuthProvider";
import ErrorReporting from "@/components/ErrorReporting";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EASYTRIP",
  description:
    "Search, compare and book bus, minibus and taxi trips across Central & East Africa — pay by Mobile Money, board with a QR ticket.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <ErrorReporting />
        <I18nProvider>
          <AuthProvider>{children}</AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}