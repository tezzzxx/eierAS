import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "EIER boligvelger",
  description: "Prototype med fiktive data",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nb" className={inter.variable}>
      <body className="min-h-dvh font-sans">
        <Header />
        {children}
      </body>
    </html>
  );
}
