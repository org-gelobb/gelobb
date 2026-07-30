"use client";

import Link from "next/link";
import { useCarrinho } from "./CartContext";

export default function Header() {
  const { totalItens } = useCarrinho();

  return (
    <header className="sticky top-0 z-30 border-b border-glacier-100 bg-glacier-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-xl font-bold tracking-tightest text-glacier-900">
          GELO<span className="text-glacier-700"> B&B</span>
        </Link>

        <nav className="hidden gap-8 font-body text-sm font-medium text-frost md:flex">
          <Link href="/" className="hover:text-glacier-900">Home</Link>
          <Link href="/produtos" className="hover:text-glacier-900">Produtos</Link>
          <Link href="/sobre" className="hover:text-glacier-900">Sobre</Link>
          <Link href="/contato" className="hover:text-glacier-900">Contato</Link>
        </nav>

        <Link
          href="/carrinho"
          className="flex items-center gap-2 rounded-full border border-glacier-900 px-4 py-2 text-sm font-medium text-glacier-900 hover:bg-glacier-900 hover:text-white transition-colors"
        >
          Carrinho
          <span className="spec-label rounded-full bg-glacier-900 px-2 py-0.5 text-glacier-100">
            {totalItens}
          </span>
        </Link>
      </div>
    </header>
  );
}
