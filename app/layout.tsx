
import type { Metadata } from "next";
import "./globals.css";
import { Alata } from "next/font/google";

export const metadata: Metadata = {
  title: "Carla Miranda — Portfolio",
  description: "Web designer portfolio of Carla Miranda — selected projects, process, and contact.",
  openGraph: {
    title: "Carla Miranda — Portfolio",
    description: "Selected work and case studies by Carla Miranda.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carla Miranda — Portfolio",
    description: "Selected work and case studies by Carla Miranda."
  }
};

const alata = Alata({ subsets: ["latin"], weight: "400", variable: "--font-body" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={alata.variable}>
      <body className="font-body text-slate-800 bg-white antialiased">
        {children}
      </body>
    </html>
  );
}
