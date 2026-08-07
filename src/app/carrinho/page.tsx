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
          <div key={item.produtoId} className="flex flex-col gap-3 p-5">
            <div className="min-w-0">
              <p className="font-display font-semibold text-glacier-900 break-words text-sm sm:text-base">
                {item.nome}
              </p>
              <p className="spec-label">{item.unidade}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 rounded-full border border-glacier-100 p-1">
                <button
                  type="button"
                  onClick={() => atualizarQuantidade(item.produtoId, item.quantidade - 1)}
                  aria-label={`Diminuir quantidade de ${item.nome}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-lg font-medium text-glacier-900 hover:bg-glacier-100"
                >
                  −
                </button>
                <span className="w-8 text-center font-mono text-sm text-glacier-900">
                  {item.quantidade}
                </span>
                <button
                  type="button"
                  onClick={() => atualizarQuantidade(item.produtoId, item.quantidade + 1)}
                  aria-label={`Aumentar quantidade de ${item.nome}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-lg font-medium text-glacier-900 hover:bg-glacier-100"
                >
                  +
                </button>
              </div>

              <span className="font-mono text-sm text-glacier-900 sm:text-base">
                {formatarPreco(item.precoCent * item.quantidade)}
              </span>

              <button
                onClick={() => remover(item.produtoId)}
                aria-label={`Remover ${item.nome}`}
                className="text-sm text-steel hover:text-red-500"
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
