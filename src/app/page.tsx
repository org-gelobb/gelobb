"use client";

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

// Qualidade -> check
function IconeCheck() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Compromisso com o cliente -> coração completo (preenchido)
function IconeCoracaoCheio() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

// Para todos os públicos -> pessoa
function IconePessoa() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c1.4-3.8 4.5-6 7.5-6s6.1 2.2 7.5 6" strokeLinecap="round" />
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
          <h1 className="font-display text-5xl font-bold leading-tight sm:text-6xl">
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
              Falar com a gente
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
                  <IconeCheck />
                </div>
                <p className="mt-5 font-display text-lg font-bold text-glacier-900">Qualidade</p>
                <p className="mt-2 text-sm leading-relaxed text-steel">
                  Nosso gelo é produzido com água triplamente filtrada. Além disso, realizamos
                  análises laboratoriais periodicamente em nossos produtos.
                </p>
              </div>
              <div className="group rounded-3xl border border-glacier-100 bg-white p-8 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-glacier-100">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-900 text-white">
                  <IconeCoracaoCheio />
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
                  <IconePessoa />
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
            
             <a href="https://www.google.com/search?q=gelo+b%26b&rlz=1C1VDKB_pt-PTBR1155BR1155&oq=&gs_lcrp=EgZjaHJvbWUqCQgAECMYJxjqAjIJCAAQIxgnGOoCMgkIARAjGCcY6gIyCQgCECMYJxjqAjIJCAMQIxgnGOoCMgkIBBAjGCcY6gIyDAgFECMYJxjqAhjwBTIJCAYQIxgnGOoCMgkIBxAjGCcY6gLSAQs2ODk1MDY2ajBqN6gCCLACAfEF1Wa4J1gGjlU&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x94ce59005257e3db:0x9f525f2c9d63fdd3,1,,,,"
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
