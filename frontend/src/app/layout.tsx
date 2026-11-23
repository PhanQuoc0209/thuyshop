import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { ChatProvider } from "@/context/ChatContext";
import Navbar from "@/components/mira/Navbar";
import Footer from "@/components/mira/Footer";
import CartDrawer from "@/components/mira/CartDrawer";
import ScrollObserver from "@/components/mira/ScrollObserver";
import ChatWidget from "@/components/mira/ChatWidget";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thúy Shop - Túi Xách Cao Cấp ೀ",
  description: "Thúy Shop - Hệ thống phân phối túi xách da cao cấp, cốp dạ hội sang trọng, hoàn mỹ trong từng chi tiết.",
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${montserrat.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-[#FAF7F2] text-[#2C2420]">
        <CartProvider>
          <ChatProvider>
            <ScrollObserver />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
            <ChatWidget />
          </ChatProvider>
        </CartProvider>
      </body>
    </html>
  );
}
