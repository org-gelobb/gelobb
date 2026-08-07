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
          {/* logo um pouco maior ainda, mantendo proporção segura no mobile */}
          <img src="/logo-gelo-bb.png" alt="Gelo B&B" className="h-16 w-auto sm:h-20" />
        </Link>
        <nav className="hidden gap-8 font-body text-sm font-medium text-frost md:flex">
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
            className="flex items-center gap-2 rounded-full border border-glacier-900 px-4 py-2 text-sm font-medium text-glacier-900 hover:bg-glacier-900 hover:text-white transition-colors"
          >
            Carrinho
            <span className="spec-label rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-emerald-700">
              {totalItens}
            </span>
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
        <nav className="flex flex-col gap-1 border-t border-glacier-100 bg-glacier-50 px-6 py-4 font-body text-sm font-medium text-frost md:hidden">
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
