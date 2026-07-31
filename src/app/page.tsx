"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

function FadeInSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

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
      {valor.toLocaleString("pt-BR")}+
      <span className="ml-1 text-lg font-medium text-steel">{sufixo}</span>
    </div>
  );
}

function IconeGota() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2.5c3.5 4.5 7 8.7 7 12.5a7 7 0 1 1-14 0c0-3.8 3.5-8 7-12.5z" />
    </svg>
  );
}

function IconeCoracao() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 20s-7-4.35-9.5-8.5C.7 8.2 2 4.5 5.5 4.5c2 0 3.3 1.2 4 2.3.7-1.1 2-2.3 4-2.3 3.5 0 4.8 3.7 3 7C19 15.65 12 20 12 20z" />
    </svg>
  );
}

function IconeCaixa() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 8l9-4 9 4-9 4-9-4z" />
      <path d="M3 8v8l9 4 9-4V8" />
      <path d="M12 12v8" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <section
        className="relative flex min-h-[85vh] items-center justify-center bg-cover bg-center text-center"
        style={{ backgroundImage: "url('/fundo.site.jpg')" }}
      >
        <div className="absolute inset-0 bg-glacier-900/65" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-white">
          <span className="inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-glacier-100 backdrop-blur">
            Gelo B&B
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-tight sm:text-6xl">
            Não é só gelo.
            <br />
            É o padrão.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-glacier-100">
            Gelo em cubo cristalino, produzido com água triplamente filtrada.
            Entrega para bares, restaurantes e eventos.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/produtos"
              className="rounded-full bg-white px-8 py-4 font-medium text-glacier-900 shadow-lg shadow-black/10 transition-transform hover:-translate-y-0.5 hover:bg-glacier-100"
            >
              Ver produtos
            </Link>
            <Link
              href="/contato"
              className="rounded-full border border-white/60 px-8 py-4 font-medium text-white transition-colors hover:bg-white/10"
            >
              Fale conosco
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <FadeInSection>
          <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-glacier-100 bg-glacier-50 p-10 text-center shadow-sm">
              <ContadorAnimado valorFinal={500} sufixo="clientes atendidos" />
            </div>
            <div className="rounded-3xl border border-glacier-100 bg-glacier-50 p-10 text-center shadow-sm">
              <ContadorAnimado valorFinal={35000} sufixo="pacotes entregues" />
            </div>
          </div>
        </FadeInSection>
      </section>

      <section className="bg-glacier-50 px-6 py-24">
        <FadeInSection>
          <div className="mx-auto max-w-5xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-glacier-500">
              Diferenciais
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-glacier-900 sm:text-4xl">
              Por que escolher o Gelo B&B
            </h2>
            <div className="mt-14 grid gap-8 sm:grid-cols-3">
              <div className="group rounded-3xl border border-glacier-100 bg-white p-8 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-glacier-100">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-900 text-white">
                  <IconeGota />
                </div>
                <p className="mt-5 font-display text-lg font-bold text-glacier-900">Qualidade</p>
                <p className="mt-2 text-sm leading-relaxed text-steel">
                  Nosso gelo é produzido com água triplamente filtrada. Além disso, realizamos
                  análises laboratoriais periodicamente em nossos produtos.
                </p>
              </div>
              <div className="group rounded-3xl border border-glacier-100 bg-white p-8 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-glacier-100">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-900 text-white">
                  <IconeCoracao />
                </div>
                <p className="mt-5 font-display text-lg font-bold text-glacier-900">
                  Compromisso com o cliente
                </p>
                <p className="mt-2 text-sm leading-relaxed text-steel">
                  Prezamos por uma entrega rápida e um atendimento com excelência.
                </p>
              </div>
              <div className="group rounded-3xl border border-glacier-100 bg-white p-8 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-glacier-100">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-900 text-white">
                  <IconeCaixa />
                </div>
                <p className="mt-5 font-display text-lg font-bold text-glacier-900">
                  Para todos os públicos
                </p>
                <p className="mt-2 text-sm leading-relaxed text-steel">
                  Atendemos atacado e varejo. Da sua casa, ao seu negócio.
                </p>
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>

      <section className="bg-white px-6 py-24">
        <FadeInSection>
          <div className="mx-auto max-w-2xl rounded-3xl border border-glacier-100 bg-glacier-50 p-12 text-center shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-widest text-glacier-500">
              Quem já comprou
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-glacier-900 sm:text-3xl">
              Avaliações no Google
            </h2>
            <div className="mt-6 text-3xl text-glacier-900">★★★★★</div>
            <p className="mt-4 text-steel">
              Confira o que nossos clientes dizem sobre a gente no Google.
            </p>
            <a
              href="https://share.google/hcD7YhNA77oqotdjS"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-glacier-900 px-8 py-4 font-medium text-white transition-transform hover:-translate-y-0.5 hover:bg-glacier-500"
            >
              Ver avaliações no Google
            </a>
          </div>
        </FadeInSection>
      </section>
    </>
  );
}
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
      {valor.toLocaleString("pt-BR")}+
      <span className="ml-1 text-lg font-medium text-steel">{sufixo}</span>
    </div>
  );
}

function IconeGota() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2.5c3.5 4.5 7 8.7 7 12.5a7 7 0 1 1-14 0c0-3.8 3.5-8 7-12.5z" />
    </svg>
  );
}

function IconeCoracao() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 20s-7-4.35-9.5-8.5C.7 8.2 2 4.5 5.5 4.5c2 0 3.3 1.2 4 2.3.7-1.1 2-2.3 4-2.3 3.5 0 4.8 3.7 3 7C19 15.65 12 20 12 20z" />
    </svg>
  );
}

function IconeCaixa() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 8l9-4 9 4-9 4-9-4z" />
      <path d="M3 8v8l9 4 9-4V8" />
      <path d="M12 12v8" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <section
        className="relative flex min-h-[85vh] items-center justify-center bg-cover bg-center text-center"
        style={{ backgroundImage: "url('/fundo.site.jpg')" }}
      >
        <div className="absolute inset-0 bg-glacier-900/65" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-white">
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-tight sm:text-6xl">
            Não é só gelo.
            <br />
            É o padrão.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-glacier-100">
            Gelo em cubo cristalino, produzido com água triplamente filtrada.
            Entrega para bares, restaurantes e eventos.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/produtos"
              className="rounded-full bg-white px-8 py-4 font-medium text-glacier-900 shadow-lg shadow-black/10 transition-transform hover:-translate-y-0.5 hover:bg-glacier-100"
            >
              Ver produtos
            </Link>
            <Link
              href="/contato"
              className="rounded-full border border-white/60 px-8 py-4 font-medium text-white transition-colors hover:bg-white/10"
            >
              Fale conosco
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <FadeInSection>
          <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-glacier-100 bg-glacier-50 p-10 text-center shadow-sm">
              <ContadorAnimado valorFinal={500} sufixo="clientes atendidos" />
            </div>
            <div className="rounded-3xl border border-glacier-100 bg-glacier-50 p-10 text-center shadow-sm">
              <ContadorAnimado valorFinal={35000} sufixo="pacotes entregues" />
            </div>
          </div>
        </FadeInSection>
      </section>

      <section className="bg-glacier-50 px-6 py-24">
        <FadeInSection>
          <div className="mx-auto max-w-5xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-glacier-500">
              Diferenciais
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-glacier-900 sm:text-4xl">
              Por que escolher o Gelo B&B
            </h2>
            <div className="mt-14 grid gap-8 sm:grid-cols-3">
              <div className="group rounded-3xl border border-glacier-100 bg-white p-8 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-glacier-100">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-900 text-white">
                  <IconeGota />
                </div>
                <p className="mt-5 font-display text-lg font-bold text-glacier-900">Qualidade</p>
                <p className="mt-2 text-sm leading-relaxed text-steel">
                  Nosso gelo é produzido com água triplamente filtrada. Além disso, realizamos
                  análises laboratoriais periodicamente em nossos produtos.
                </p>
              </div>
              <div className="group rounded-3xl border border-glacier-100 bg-white p-8 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-glacier-100">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-900 text-white">
                  <IconeCoracao />
                </div>
                <p className="mt-5 font-display text-lg font-bold text-glacier-900">
                  Compromisso com o cliente
                </p>
                <p className="mt-2 text-sm leading-relaxed text-steel">
                  Prezamos por uma entrega rápida e um atendimento com excelência.
                </p>
              </div>
              <div className="group rounded-3xl border border-glacier-100 bg-white p-8 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-glacier-100">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-900 text-white">
                  <IconeCaixa />
                </div>
                <p className="mt-5 font-display text-lg font-bold text-glacier-900">
                  Para todos os públicos
                </p>
                <p className="mt-2 text-sm leading-relaxed text-steel">
                  Atendemos atacado e varejo. Da sua casa, ao seu negócio.
                </p>
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>

      <section className="bg-white px-6 py-24">
        <FadeInSection>
          <div className="mx-auto max-w-2xl rounded-3xl border border-glacier-100 bg-glacier-50 p-12 text-center shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-widest text-glacier-500">
              Quem já comprou
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-glacier-900 sm:text-3xl">
              Avaliações no Google
            </h2>
            <div className="mt-6 text-3xl text-glacier-900">★★★★★</div>
            <p className="mt-4 text-steel">
              Confira o que nossos clientes dizem sobre a gente no Google.
            </p>
            <a
              href="https://share.google/hcD7YhNA77oqotdjS"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-glacier-900 px-8 py-4 font-medium text-white transition-transform hover:-translate-y-0.5 hover:bg-glacier-500"
            >
              Ver avaliações no Google
            </a>
          </div>
        </FadeInSection>
      </section>
    </>
  );
}
