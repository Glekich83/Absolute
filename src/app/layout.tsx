import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { LocaleProvider } from "./i18n/context";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Absolut Shop | Premium Vape Catalog",
  description:
    "Browse our catalog of premium disposable vapes, e-liquids, and devices. Best prices in Europe. Order via Telegram @AbsoluteShopOriginal.",
  other: {
    "theme-color": "#16161a",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} antialiased`}>
        <LocaleProvider>
          {/* Full-screen smoke video background */}
          <div className="fixed inset-0 -z-10">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/hero-smoke.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-[#16161a]/65" />
          </div>

          <Header />
          <main className="pt-6 pb-8">{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
