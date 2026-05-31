import "./globals.css";
import type { Metadata } from "next";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "MetaBoost | Enfocate y cumple tus metas",
  description:
    "MetaBoost te ayuda a bloquear distracciones, seguir tus metas y mantener el enfoque cada dia.",
  icons: {
    icon: "/favicon.ico?v=3",
    shortcut: "/favicon.ico?v=3",
    apple: "/icon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${manrope.variable} ${manrope.className}`}>{children}</body>
    </html>
  );
}
