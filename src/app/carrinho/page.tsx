"use client";
import Link from "next/link";
import { useCarrinho } from "@/components/CartContext";
import { formatarPreco } from "@/lib/format";

export default function CarrinhoPage() {
  const { itens, atualizarQuantidade, remover, totalCent } = useCarrinho();

  if (itens.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-glacier-900">Seu carrinho está vazio</h1>
        <p className="mt-3 text-steel">Adicione produtos para continuar.</p>
        <Link
          href="/produtos"
          className="mt-8 inline-block rounded-full bg-glacier-900 px-6 py-3 font-medium text-white hover:bg-glacier-500"
        >
          Ver produtos
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-3xl font-bold text-glacier-900">Seu carrinho</h1>
      <div className="mt-8 divide-y divide-glacier-100 rounded-2xl border border-glacier-100">
        {itens.map((item) => (
          <div
            key={item.produtoId}
            className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
          >
            <div className="min-w-0 flex-1 pr-2">
              <p className="font-display font-semibold text-glacier-900 break-words">{item.nome}</p>
              <p className="spec-label">{item.unidade}</p>
            </div>
            <div className="flex flex-shrink-0 items-center gap-3">
              <input
                type="number"
                min={1}
                max={500}
                value={item.quantidade}
                onChange={(e) => atualizarQuantidade(item.produtoId, Number(e.target.value))}
                className="w-16 rounded-lg border border-glacier-100 px-2 py-1 text-center font-mono"
              />
              <span className="w-24 text-right font-mono text-glacier-900">
                {formatarPreco(item.precoCent * item.quantidade)}
              </span>
              <button
                onClick={() => remover(item.produtoId)}
                aria-label={`Remover ${item.nome}`}
                className="text-steel hover:text-red-500"
              >
                Remover
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between">
        <span className="font-display text-xl text-glacier-900">Total</span>
        <span className="font-mono text-2xl text-glacier-900">{formatarPreco(totalCent)}</span>
      </div>
      <Link
        href="/checkout"
        className="mt-8 block w-full rounded-full bg-glacier-900 py-4 text-center font-medium text-white hover:bg-glacier-500"
      >
        Ir para o check-in
      </Link>
    </section>
  );
}
