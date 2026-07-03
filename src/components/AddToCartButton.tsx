"use client";

import { useState } from "react";
import { useCarrinho } from "./CartContext";

export default function AddToCartButton({
  produto,
  disabled,
}: {
  produto: { id: string; nome: string; precoCent: number; unidade: string };
  disabled?: boolean;
}) {
  const { adicionar } = useCarrinho();
  const [quantidade, setQuantidade] = useState(1);
  const [adicionado, setAdicionado] = useState(false);

  function handleAdicionar() {
    adicionar({ produtoId: produto.id, nome: produto.nome, precoCent: produto.precoCent, unidade: produto.unidade }, quantidade);
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 1800);
  }

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center rounded-full border border-glacier-100">
        <button
          aria-label="Diminuir quantidade"
          onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
          className="px-4 py-2 text-lg text-glacier-900 hover:text-glacier-500"
        >
          −
        </button>
        <span className="w-8 text-center font-mono">{quantidade}</span>
        <button
          aria-label="Aumentar quantidade"
          onClick={() => setQuantidade((q) => Math.min(500, q + 1))}
          className="px-4 py-2 text-lg text-glacier-900 hover:text-glacier-500"
        >
          +
        </button>
      </div>
      <button
        disabled={disabled}
        onClick={handleAdicionar}
        className="rounded-full bg-glacier-900 px-6 py-3 font-medium text-white transition-colors hover:bg-glacier-500 disabled:cursor-not-allowed disabled:bg-steel"
      >
        {disabled ? "Esgotado" : adicionado ? "Adicionado ✓" : "Adicionar ao carrinho"}
      </button>
    </div>
  );
}
