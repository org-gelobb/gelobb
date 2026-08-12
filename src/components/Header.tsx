"use client";
import Link from "next/link";
import { useState } from "react";
import { useCarrinho } from "./CartContext";

function IconeMenu() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

function IconeFechar() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

function IconeCarrinho() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
      <path d="M2.5 3h2l2.4 12.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.5 7H6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const LINKS_NAV = [
  { href: "/", label: "Home" },
  { href: "/produtos", label: "Produtos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const { totalItens } = useCarrinho();
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-glacier-100 bg-glacier-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center">
          <img src="/logo-gelo-bb.png" alt="Gelo B&B" className="h-16 w-auto sm:h-20" />
        </Link>

        <nav className="hidden gap-8 font-body text-base font-medium text-frost md:flex">
          {LINKS_NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-1 hover:text-glacier-900"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-glacier-900 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/carrinho"
            aria-label={`Carrinho${totalItens > 0 ? `, ${totalItens} ${totalItens === 1 ? "item" : "itens"}` : ""}`}
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-glacier-900 text-white transition-colors hover:bg-glacier-500"
          >
            <IconeCarrinho />
            {totalItens > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-glacier-50 bg-emerald-100 text-[11px] font-medium text-emerald-800">
                {totalItens}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMenuAberto((aberto) => !aberto)}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            className="flex h-10 w-10 items-center justify-center rounded-full text-glacier-900 md:hidden"
          >
            {menuAberto ? <IconeFechar /> : <IconeMenu />}
          </button>
        </div>
      </div>

      {menuAberto && (
        <nav className="flex flex-col gap-1 border-t border-glacier-100 bg-glacier-50 px-6 py-4 font-body text-[15px] font-medium text-frost md:hidden">
          {LINKS_NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuAberto(false)}
              className="rounded-lg px-3 py-3 hover:bg-glacier-100 hover:text-glacier-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
