"use client";

import { useState } from "react";
import { useCarrinho } from "./CartContext";

const WHATSAPP = "5511947253161";

const FREQUENCIAS = [
  { valor: "toda semana", rotulo: "Toda semana" },
  { valor: "a cada 15 dias", rotulo: "A cada 15 dias" },
  { valor: "todo mês", rotulo: "Todo mês" },
];

// Quantidade + escolha entre compra única (vai para o carrinho) e pedido
// recorrente (combinado pelo WhatsApp, com a mensagem já preenchida).
export default function AddToCartButton({
  produto,
  disabled,
}: {
  produto: { id: string; nome: string; precoCent: number; unidade: string };
  disabled?: boolean;
}) {
  const { adicionar } = useCarrinho();
  const [quantidade, setQuantidade] = useState(1);
  const [tipo, setTipo] = useState<"unica" | "recorrente">("unica");
  const [frequencia, setFrequencia] = useState(FREQUENCIAS[0].valor);
  const [adicionado, setAdicionado] = useState(false);

  function handleAdicionar() {
    adicionar({ produtoId: produto.id, nome: produto.nome, precoCent: produto.precoCent, unidade: produto.unidade }, quantidade);
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 1800);
  }

  const mensagemRecorrente = `Olá! Quero receber ${quantidade} x ${produto.nome} (${produto.unidade}) ${frequencia}. Podemos combinar?`;
  const linkRecorrente = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagemRecorrente)}`;

  const opcao = (ativa: boolean) =>
    `flex cursor-pointer gap-3 rounded-2xl border-2 p-4 transition-colors ${ativa ? "border-cobalto bg-gelo" : "border-geada hover:border-glacier-300"}`;

  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-steel" id="rotulo-quantidade">Quantidade</span>
        <div className="flex items-center rounded-full border-2 border-geada bg-white" role="group" aria-labelledby="rotulo-quantidade">
          <button
            type="button"
            aria-label="Diminuir quantidade"
            onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
            className="h-11 w-11 rounded-full text-xl font-semibold text-cobalto hover:bg-gelo"
          >
            −
          </button>
          <span className="w-8 text-center font-mono text-lg font-semibold" aria-live="polite">{quantidade}</span>
          <button
            type="button"
            aria-label="Aumentar quantidade"
            onClick={() => setQuantidade((q) => Math.min(500, q + 1))}
            className="h-11 w-11 rounded-full text-xl font-semibold text-cobalto hover:bg-gelo"
          >
            +
          </button>
        </div>
      </div>

      <fieldset className="mt-6 space-y-3">
        <legend className="sr-only">Tipo de pedido</legend>
        <label className={opcao(tipo === "unica")}>
          <input type="radio" name="tipo" className="mt-1 h-4 w-4 accent-[rgb(var(--cor-principal))]" checked={tipo === "unica"} onChange={() => setTipo("unica")} />
          <span>
            <span className="block font-semibold text-tinta">Compra única</span>
            <span className="block text-sm text-steel">Adicione ao carrinho e finalize o pedido pelo site.</span>
          </span>
        </label>
        <label className={opcao(tipo === "recorrente")}>
          <input type="radio" name="tipo" className="mt-1 h-4 w-4 accent-[rgb(var(--cor-principal))]" checked={tipo === "recorrente"} onChange={() => setTipo("recorrente")} />
          <span className="flex-1">
            <span className="flex flex-wrap items-center gap-2 font-semibold text-tinta">
              Receber sempre
              <select
                value={frequencia}
                onChange={(e) => {
                  setFrequencia(e.target.value);
                  setTipo("recorrente");
                }}
                onFocus={() => setTipo("recorrente")}
                aria-label="Frequência da entrega"
                className="rounded-lg border border-geada bg-white px-2 py-1 text-sm font-medium text-tinta"
              >
                {FREQUENCIAS.map((f) => (
                  <option key={f.valor} value={f.valor}>{f.rotulo}</option>
                ))}
              </select>
            </span>
            <span className="mt-1 block text-sm text-steel">
              Para bares e restaurantes: combinamos dia, horário e preço pelo WhatsApp.
            </span>
          </span>
        </label>
      </fieldset>

      <div className="mt-6">
        {tipo === "unica" ? (
          <button
            type="button"
            disabled={disabled}
            onClick={handleAdicionar}
            className="w-full rounded-full bg-cobalto px-7 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-glacier-500 disabled:cursor-not-allowed disabled:bg-steel sm:w-auto"
          >
            <span aria-live="polite">{disabled ? "Esgotado" : adicionado ? "Adicionado ao carrinho" : "Adicionar ao carrinho"}</span>
          </button>
        ) : (
          <a
            href={linkRecorrente}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full rounded-full bg-cobalto px-7 py-4 text-center font-semibold text-white transition hover:-translate-y-0.5 hover:bg-glacier-500 sm:inline-block sm:w-auto"
          >
            Combinar entrega no WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}
