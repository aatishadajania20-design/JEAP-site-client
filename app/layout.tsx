import type { Metadata } from "next";
import { Playfair_Display, Inter, DM_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers/Providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "J.E.A.P — Jeen Eventz and Planners | Luxury Event Management",
    template: "%s | J.E.A.P",
  },
  description:
    "Crafting prestigious experiences. Jeen Eventz and Planners delivers world-class award shows, corporate events, gala nights, and luxury event management.",
  keywords:
    "luxury events, award ceremonies, corporate events, gala nights, event planning, J.E.A.P, Jaipur",
  openGraph: {
    title: "J.E.A.P — Jeen Eventz and Planners",
    description: "Crafting Prestigious Experiences",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${dmSans.variable} antialiased`}
    >
      <body className="bg-[#050505] text-[#F5F0E8] overflow-x-hidden">
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
