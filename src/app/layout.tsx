import type { Metadata } from "next";
import { Bebas_Neue, Outfit } from "next/font/google";
import { LocaleProvider } from "./i18n/context";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Absolut Shop | Premium Vape Catalog",
  description:
    "Browse our catalog of premium disposable vapes, e-liquids, and devices. Best prices in Europe. Order via Telegram @AbsoluteShopOriginal.",
  other: {
    "theme-color": "#0a0a0f",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bebasNeue.variable} ${outfit.variable} font-sans antialiased grain`}
      >
        <LocaleProvider>
          {/* Ambient background */}
          <div className="fixed inset-0 -z-10 overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/hero-smoke.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-[#0a0a0f]/65" />
            {/* Accent glow orbs */}
            <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#c8ff00]/[0.03] rounded-full blur-[120px] animate-glow" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#c8ff00]/[0.02] rounded-full blur-[100px] animate-glow" style={{ animationDelay: "1.5s" }} />
          </div>

          <Header />
          <main className="relative pt-4 pb-12">{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
