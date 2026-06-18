import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import LenisSmoothScroll from "@/components/SmoothScroll/Lenis";
import TransitionOverlay from "@/components/TransitionOverlay";
import { TransitionProvider } from "@/context/TransitionContext";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "PIXEL IMAGE — VOL. 01",
  description: "A cinematic pixelation engine for the modern web.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${dmSans.variable} ${playfair.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col font-sans">
        <TransitionProvider>
          <LenisSmoothScroll />
          {children}
          <TransitionOverlay />
        </TransitionProvider>
      </body>
    </html>
  );
}

