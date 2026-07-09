import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import ConditionalParticle from "@/components/ui/conditional-particle";
import LoadingScreen from "@/components/ui/loading-screen";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Orient Equipment & Services",
  description: "India's only integrated Authorised Sales, Service and Calibration provider for Industrial Machinery and Equipments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} antialiased`}>
      <body className="bg-transparent text-white">
        {/* Splash screen — hides content until fully loaded */}
        <LoadingScreen />
        {/* Particle animation — shown on all pages except the homepage */}
        <ConditionalParticle />

        <div className="relative z-10">
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}
