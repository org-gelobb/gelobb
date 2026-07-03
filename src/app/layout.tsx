import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { CarrinhoProvider } from "@/components/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Gelo Puro — Gelo em cubo cristalino",
  description:
    "Gelo em cubo cristalino, produzido com água purificada. Entrega para bares, restaurantes e eventos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${display.variable} ${body.variable} ${mono.variable} font-body bg-glacier-50 text-frost antialiased`}>
        <CarrinhoProvider>
          <Header />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
        </CarrinhoProvider>
      </body>
    </html>
  );
}
