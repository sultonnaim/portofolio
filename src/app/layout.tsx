import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Portofolio M. Sultonun Naim | Web Developer",
  description:
    "Portofolio resmi M. Sultonun Naim — menampilkan proyek web development, aplikasi, dan karya digital.",
  keywords: [
    "M. Sultonun Naim",
    "Sulton",
    "Portofolio Sulton",
    "Web Developer",
  ],
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
