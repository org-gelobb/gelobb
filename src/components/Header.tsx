"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCarrinho } from "./CartContext";

function IconeMenu() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

function IconeFechar() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}

function IconeCarrinho() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
      <path d="M2.5 3h2l2.4 12.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.5 7H6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const LINKS_NAV = [
  { href: "/", label: "Início" },
  { href: "/produtos", label: "Produtos" },
  { href: "/sobre", label: "Como fazemos" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const { totalItens } = useCarrinho();
  const pathname = usePathname();
  const [menuAberto, setMenuAberto] = useState(false);

  const ativo = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-30 border-b border-geada bg-gelo/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-2 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Gelo B&B, início">
          <img src="/logo-gelo-bb.png" alt="" className="h-14 w-auto sm:h-16" />
        </Link>

        <nav className="hidden items-center gap-7 text-[15px] font-medium md:flex" aria-label="Principal">
          {LINKS_NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={ativo(link.href) ? "page" : undefined}
              className={`border-b-[3px] py-1 transition-colors ${
                ativo(link.href)
                  ? "border-cobalto text-cobalto"
                  : "border-transparent text-tinta hover:border-geada hover:text-cobalto"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/5511947253161"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border-2 border-cobalto px-4 py-2 text-sm font-semibold text-cobalto transition-colors hover:bg-cobalto hover:text-white lg:block"
          >
            Pedir no WhatsApp
          </a>
          <Link
            href="/carrinho"
            aria-label={`Carrinho${totalItens > 0 ? `, ${totalItens} ${totalItens === 1 ? "item" : "itens"}` : ""}`}
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-cobalto text-white transition-colors hover:bg-glacier-500"
          >
            <IconeCarrinho />
            {totalItens > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-gelo bg-white px-1 text-[11px] font-bold text-cobalto">
                {totalItens}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMenuAberto((aberto) => !aberto)}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            className="flex h-11 w-11 items-center justify-center rounded-full text-tinta md:hidden"
          >
            {menuAberto ? <IconeFechar /> : <IconeMenu />}
          </button>
        </div>
      </div>

      {menuAberto && (
        <nav className="border-t border-geada bg-gelo px-5 pb-6 pt-2 md:hidden" aria-label="Principal">
          {LINKS_NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuAberto(false)}
              aria-current={ativo(link.href) ? "page" : undefined}
              className={`titulo block py-2 text-4xl ${ativo(link.href) ? "text-cobalto" : "text-tinta"}`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/5511947253161"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-full bg-cobalto py-3 text-center font-semibold text-white"
          >
            Pedir no WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
