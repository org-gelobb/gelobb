"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ProductCard from "./ProductCard";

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

type Ordenacao = "padrao" | "preco-asc" | "preco-desc" | "nome-asc";

function FadeInSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisivel(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visivel ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {children}
    </div>
  );
}

export default function ProdutosGrid({ produtos }: { produtos: Produto[] }) {
  const [ordenacao, setOrdenacao] = useState<Ordenacao>("padrao");

  const produtosOrdenados = useMemo(() => {
    const copia = [...produtos];
    switch (ordenacao) {
      case "preco-asc":
        return copia.sort((a, b) => a.precoCent - b.precoCent);
      case "preco-desc":
        return copia.sort((a, b) => b.precoCent - a.precoCent);
      case "nome-asc":
        return copia.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
      default:
        return copia;
    }
  }, [produtos, ordenacao]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <FadeInSection>
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-glacier-500">
            Catálogo
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-glacier-900 sm:text-5xl">
            Nossos produtos
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-steel">
            Todos os sacos são selados na hora e transportados em caixas térmicas.
          </p>
        </div>
      </FadeInSection>

      <FadeInSection>
        <div className="mt-10 flex flex-col gap-4 border-b border-glacier-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-steel">
            {produtos.length} {produtos.length === 1 ? "produto" : "produtos"}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-steel">Ordenar por</span>
            <select
              value={ordenacao}
              onChange={(e) => setOrdenacao(e.target.value as Ordenacao)}
              className="rounded-full border border-glacier-100 bg-white px-4 py-2 font-medium text-glacier-900 focus:border-glacier-500 focus:outline-none"
            >
              <option value="padrao">Relevância</option>
              <option value="preco-asc">Menor preço</option>
              <option value="preco-desc">Maior preço</option>
              <option value="nome-asc">Nome A-Z</option>
            </select>
          </label>
        </div>
      </FadeInSection>

      {produtosOrdenados.length === 0 ? (
        <p className="mt-12 text-center text-steel">Nenhum produto disponível no momento.</p>
      ) : (
        <FadeInSection>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {produtosOrdenados.map((p) => (
              <ProductCard key={p.id} produto={p} />
            ))}
          </div>
        </FadeInSection>
      )}
    </section>
  );
}
