import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { CarrinhoProvider } from "@/components/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Gelo B&B - Não é só gelo. É o padrão!",
  description:
    "Gelo em cubo cristalino, produzido com água triplamente filtrada. Entrega para bares, restaurantes e eventos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${bricolage.variable} font-body bg-gelo text-tinta antialiased`}>
        <CarrinhoProvider>
          <Header />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
        </CarrinhoProvider>
      </body>
    </html>
  );
}
