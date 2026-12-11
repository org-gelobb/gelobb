"use client";
import Link from "next/link";
import { useState } from "react";
import { useCarrinho } from "./CartContext";
import { formatarPreco } from "@/lib/format";

type Produto = {
  id: string;
  nome: string;
  slug: string;
  descricao: string;
  precoCent: number;
  unidade: string;
  estoque: number;
  imagemUrl?: string | null;
};

export function ImagemProduto({ src, alt, className = "" }: { src?: string | null; alt: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center overflow-hidden bg-geada/60 ${className}`}>
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-contain p-6 transition-transform duration-500 ease-out group-hover:-rotate-2 group-hover:scale-105" />
      ) : (
        <svg viewBox="0 0 64 64" className="h-20 w-20 text-cobalto/60" aria-hidden="true">
          <rect x="12" y="12" width="40" height="40" rx="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M20 22c4-3 10-3 14 0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

function IconeCarrinhoMais() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
      <path d="M2.5 3h2l2.4 12.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20 9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 3v6M11 6h6" strokeLinecap="round" />
    </svg>
  );
}

// Card no formato do kit de e-commerce: foto em painel claro, nome e preço logo abaixo.
export default function ProductCard({ produto }: { produto: Produto }) {
  const { adicionar } = useCarrinho();
  const [adicionado, setAdicionado] = useState(false);
  const semEstoque = produto.estoque <= 0;

  function handleAdicionar() {
    adicionar({
      produtoId: produto.id,
      nome: produto.nome,
      precoCent: produto.precoCent,
      unidade: produto.unidade,
    });
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 1600);
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-geada transition-shadow hover:shadow-[0_18px_40px_-18px_rgb(var(--cor-marinho)/0.35)]">
      <Link href={`/produtos/${produto.slug}`} tabIndex={-1} aria-hidden="true">
        <ImagemProduto src={produto.imagemUrl} alt="" className="aspect-[5/4]" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <Link href={`/produtos/${produto.slug}`} className="text-lg font-semibold leading-snug text-tinta hover:text-cobalto">
          {produto.nome}
        </Link>
        <p className="mt-0.5 text-sm text-steel">{produto.unidade}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="font-mono text-2xl font-bold text-cobalto">{formatarPreco(produto.precoCent)}</span>
          <button
            type="button"
            disabled={semEstoque}
            onClick={handleAdicionar}
            aria-label={semEstoque ? `${produto.nome} esgotado` : `Adicionar ${produto.nome} ao carrinho`}
            className="flex h-11 items-center gap-2 rounded-full bg-cobalto px-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-glacier-500 disabled:cursor-not-allowed disabled:bg-steel"
          >
            <IconeCarrinhoMais />
            <span aria-live="polite">{semEstoque ? "Esgotado" : adicionado ? "Adicionado" : "Adicionar"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
