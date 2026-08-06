"use client";
import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";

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
  const [mensagemToast, setMensagemToast] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setMensagemToast(`${item.nome} adicionado ao carrinho`);
    timeoutRef.current = setTimeout(() => setMensagemToast(null), 2500);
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
      <div
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center transition-all duration-300 ${
          mensagemToast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {mensagemToast && (
          <div className="pointer-events-auto rounded-full bg-glacier-900 px-5 py-3 text-sm font-medium text-white shadow-lg">
            {mensagemToast}
          </div>
        )}
      </div>
    </Contexto.Provider>
  );
}

export function useCarrinho() {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error("useCarrinho precisa estar dentro de <CarrinhoProvider>");
  return ctx;
}
