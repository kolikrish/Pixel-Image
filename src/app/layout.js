import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import LenisSmoothScroll from "@/components/SmoothScroll/Lenis";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "PIXEL IMAGE — VOL. 01",
  description: "A cinematic pixelation engine for the modern web.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <LenisSmoothScroll />
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
