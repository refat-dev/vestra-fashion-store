import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ShopProvider } from "@/components/ShopProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Drawers from "@/components/Drawers";
import Overlays from "@/components/Overlays";
import MotionRuntime from "@/components/motion/MotionRuntime";
import Preloader from "@/components/motion/Preloader";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Vestra — Modern Wardrobe Essentials", template: "%s · Vestra" },
  description: "Vestra is a modern fashion label for women, men and kids. Responsibly made knitwear, denim, tailoring and everyday essentials.",
  openGraph: { type: "website", siteName: "Vestra", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#FFF8EE" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply saved theme before paint to avoid a light/dark flash */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem('vestra:theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}` }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <ShopProvider>
          <Preloader />
          <MotionRuntime />
          <Header />
          <main id="main" className="min-h-[60vh]">{children}</main>
          <Footer />
          <Drawers />
          <Overlays />
        </ShopProvider>
      </body>
    </html>
  );
}
