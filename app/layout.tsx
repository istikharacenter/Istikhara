import type { Metadata } from "next";
import { Amiri, Poppins } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const amiri = Amiri({
  subsets: ["latin", "arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Istikhara Center | Authentic & Confidential Online Istikhara Guidance",
  description:
    "24/7 confidential Roohani Rehnmai. Authentic Online Istikhara, Amil Baba consultation aur Islamic guidance marriage, business aur family maslay ke liye. WhatsApp: 0322 3693636.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ur" className={`${amiri.variable} ${poppins.variable}`}>
      <body className="font-body bg-ivory text-charcoal antialiased">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
