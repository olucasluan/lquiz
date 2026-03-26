import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const interSans = Inter({
  variable: "--font-base",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LQuiz | Premium Lead Generation",
  description: "Crie quizzes de alta conversão para geração de leads",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${interSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
