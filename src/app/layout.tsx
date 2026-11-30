import type { Metadata } from "next";
import { Inter, Silkscreen } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const silkscreen = Silkscreen({
  variable: "--font-pixel",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PawBlock | Sistem Pakar Skrining Penyakit Kucing",
  description:
    "Aplikasi Sistem Pakar skrining awal penyakit kucing menggunakan Forward Chaining dan Certainty Factor dengan antarmuka cozy voxel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${silkscreen.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-[#F9FAFB] text-[#2D2A26] font-sans">
        {children}
      </body>
    </html>
  );
}
