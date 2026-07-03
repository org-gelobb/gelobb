"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type ItemCarrinho = {
  produtoId: string;
  nome: string;
  precoCent: number;
  unidade: string;
  quantidade: number;
};

type CarrinhoContexto = {
  itens: ItemCarrinho[];
  adicionar: (item: Omit<ItemCarrinho, "quantidade">, quantidade?: number) => void;
  remover: (produtoId: string) => void;
  atualizarQuantidade: (produtoId: string, quantidade: number) => void;
  limpar: () => void;
  totalCent: number;
  totalItens: number;
};

const Contexto = createContext<CarrinhoContexto | null>(null);
const CHAVE_STORAGE = "gelo-puro-carrinho";

export function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    try {
      const salvo = localStorage.getItem(CHAVE_STORAGE);
      if (salvo) setItens(JSON.parse(salvo));
    } catch {
      // ignora carrinho corrompido
    }
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (carregado) localStorage.setItem(CHAVE_STORAGE, JSON.stringify(itens));
  }, [itens, carregado]);

  function adicionar(item: Omit<ItemCarrinho, "quantidade">, quantidade = 1) {
    setItens((atual) => {
      const existente = atual.find((i) => i.produtoId === item.produtoId);
      if (existente) {
        return atual.map((i) =>
          i.produtoId === item.produtoId ? { ...i, quantidade: i.quantidade + quantidade } : i
        );
      }
      return [...atual, { ...item, quantidade }];
    });
  }

  function remover(produtoId: string) {
    setItens((atual) => atual.filter((i) => i.produtoId !== produtoId));
  }

  function atualizarQuantidade(produtoId: string, quantidade: number) {
    if (quantidade <= 0) return remover(produtoId);
    setItens((atual) =>
      atual.map((i) => (i.produtoId === produtoId ? { ...i, quantidade } : i))
    );
  }

  function limpar() {
    setItens([]);
  }

  const totalCent = itens.reduce((soma, i) => soma + i.precoCent * i.quantidade, 0);
  const totalItens = itens.reduce((soma, i) => soma + i.quantidade, 0);

  return (
    <Contexto.Provider
      value={{ itens, adicionar, remover, atualizarQuantidade, limpar, totalCent, totalItens }}
    >
      {children}
    </Contexto.Provider>
  );
}

export function useCarrinho() {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error("useCarrinho precisa estar dentro de <CarrinhoProvider>");
  return ctx;
}
