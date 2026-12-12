import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "Bayu Sumantri — Full-Stack Developer",
  description:
    "Portofolio Bayu Sumantri, Full-Stack Web Developer yang membangun aplikasi web modern dan sistem digital.",
  metadataBase: new URL("https://banhcode.my.id"),
  openGraph: {
    title: "Bayu Sumantri — Full-Stack Developer",
    description: "Building useful digital products with thoughtful engineering.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${space.variable}`}>{children}</body>
    </html>
  );
}
