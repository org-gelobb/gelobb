"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Anima um bloco (fade + leve subida) quando ele entra na tela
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

// Contador que sobe de 0 até o valor final quando entra na tela
function ContadorAnimado({ valorFinal, sufixo }: { valorFinal: number; sufixo: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [valor, setValor] = useState(0);
  const [iniciado, setIniciado] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !iniciado) {
          setIniciado(true);
          const duracao = 1500;
          const inicio = performance.now();
          function passo(agora: number) {
            const progresso = Math.min((agora - inicio) / duracao, 1);
            setValor(Math.floor(progresso * valorFinal));
            if (progresso < 1) requestAnimationFrame(passo);
          }
          requestAnimationFrame(passo);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [iniciado, valorFinal]);

  return (
    <div ref={ref} className="font-display text-4xl font-bold text-glacier-900 sm:text-5xl">
      {valor.toLocaleString("pt-BR")}+{sufixo}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section
        className="relative flex min-h-[70vh] items-center justify-center bg-cover bg-center text-center"
        style={{ backgroundImage: "url('/fundo.site.jpg')" }}
      >
        <div className="absolute inset-0 bg-glacier-900/60" />
        <div className="relative mx-auto max-w-2xl px-6 py-24 text-white">
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Não é só gelo. É o padrão.
          </h1>
          <p className="mt-4 text-lg text-glacier-100">
            Gelo em cubo cristalino, produzido com água triplamente filtrada.
            Entrega para bares, restaurantes e eventos.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/produtos"
              className="rounded-full bg-white px-6 py-3 font-medium text-glacier-900 hover:bg-glacier-100"
            >
              Ver produtos
            </Link>
            <Link
              href="/contato"
              className="rounded-full border border-white px-6 py-3 font-medium text-white hover:bg-white/10"
            >
              Falar com a gente
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-glacier-50 px-6 py-16">
        <FadeInSection>
          <div className="mx-auto grid max-w-3xl gap-10 text-center sm:grid-cols-2">
            <div>
              <ContadorAnimado valorFinal={500} sufixo=" clientes" />
              <p className="mt-2 text-sm text-steel">atendidos com excelência</p>
            </div>
            <div>
              <ContadorAnimado valorFinal={35000} sufixo=" pacotes" />
              <p className="mt-2 text-sm text-steel">entregues em toda a região</p>
            </div>
          </div>
        </FadeInSection>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <FadeInSection>
          <h2 className="font-display text-2xl font-bold text-glacier-700">
            Por que escolher o Gelo B&B
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            <div className="rounded-2xl p-4 transition-shadow hover:shadow-lg hover:shadow-glacier-100">
              <p className="font-display text-lg font-bold text-glacier-700">Qualidade</p>
              <p className="mt-2 text-sm text-steel">
                Nosso gelo é produzido com água triplamente filtrada. Além disso, realizamos análises
                laboratoriais periodicamente em nossos produtos.
              </p>
            </div>
            <div className="rounded-2xl p-4 transition-shadow hover:shadow-lg hover:shadow-glacier-100">
              <p className="font-display text-lg font-bold text-glacier-700">Compromisso com o cliente</p>
              <p className="mt-2 text-sm text-steel">Prezamos por uma entrega rápida e um atendimento com excelência.</p>
            </div>
            <div className="rounded-2xl p-4 transition-shadow hover:shadow-lg hover:shadow-glacier-100">
              <p className="font-display text-lg font-bold text-glacier-700">Para todos os públicos</p>
              <p className="mt-2 text-sm text-steel">Atendemos atacado e varejo. Da sua casa, ao seu negócio.</p>
            </div>
          </div>
        </FadeInSection>
      </section>

      <section className="bg-glacier-50 px-6 py-16">
        <FadeInSection>
          <div className="mx-auto max-w-3xl text-center">
            <p className="spec-label text-glacier-500">Quem já comprou</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-glacier-900">
              Avaliações no Google
            </h2>
            <div className="mt-6 text-3xl text-glacier-900">★★★★★</div>
            <p className="mt-3 text-steel">
              Confira o que nossos clientes dizem sobre a gente no Google.
            </p>
            
              <a href="https://share.google/hcD7YhNA77oqotdjS"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-glacier-900 px-6 py-3 font-medium text-white hover:bg-glacier-500"
            >
              Ver avaliações no Google
            </a>
          </div>
        </FadeInSection>
      </section>
    </>
  );
}
