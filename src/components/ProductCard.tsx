"use client";
import Link from "next/link";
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

export default function ProductCard({ produto }: { produto: Produto }) {
  const { adicionar } = useCarrinho();
  const semEstoque = produto.estoque <= 0;
  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-glacier-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-glacier-100">
      <div className="aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-glacier-100 to-glacier-300">
        {produto.imagemUrl ? (
          <img
            src={produto.imagemUrl}
            alt={produto.nome}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg viewBox="0 0 64 64" className="h-16 w-16 text-glacier-900/70">
              <rect x="10" y="10" width="44" height="44" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M10 10 L54 54 M54 10 L10 54" stroke="currentColor" strokeWidth="1" opacity="0.4" />
            </svg>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-glacier-500">
          {produto.unidade}
        </p>
        <Link
          href={`/produtos/${produto.slug}`}
          className="mt-2 font-display text-xl font-bold text-glacier-900 hover:text-glacier-500"
        >
          {produto.nome}
        </Link>
        <p className="mt-3 line-clamp-2 text-sm text-steel">{produto.descricao}</p>
        <div className="mt-6 flex items-center justify-between">
          <span className="font-mono text-xl font-medium text-glacier-900">
            {formatarPreco(produto.precoCent)}
          </span>
          <button
            disabled={semEstoque}
            onClick={() =>
              adicionar({
                produtoId: produto.id,
                nome: produto.nome,
                precoCent: produto.precoCent,
                unidade: produto.unidade,
              })
            }
            className="rounded-full bg-glacier-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-glacier-500 disabled:cursor-not-allowed disabled:bg-steel"
          >
            {semEstoque ? "Esgotado" : "Adicionar"}
          </button>
        </div>
      </div>
    </div>
  );
}
