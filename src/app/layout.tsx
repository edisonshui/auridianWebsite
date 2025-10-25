import "./globals.css";
import { Inter } from "next/font/google";
import React from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Auridian Advisors",
  description: "Boutique technology consulting — strategy to shipped software.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-[#0A1327] text-white antialiased">{children}</body>
    </html>
  );
}
