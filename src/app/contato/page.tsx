"use client";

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

function IconeEmail() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function IconeWhatsapp() {
  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6" fill="currentColor">
      <path d="M16.001 3C9.096 3 3.5 8.596 3.5 15.5c0 2.36.653 4.566 1.786 6.452L3 29l7.222-2.246A12.44 12.44 0 0 0 16 28.001C22.905 28.001 28.5 22.405 28.5 15.5S22.905 3 16.001 3Zm7.31 17.652c-.309.87-1.532 1.6-2.51 1.81-.668.142-1.54.256-4.48-.963-3.759-1.556-6.177-5.372-6.366-5.622-.182-.25-1.532-2.04-1.532-3.892 0-1.852.972-2.762 1.316-3.14.309-.34.673-.425.898-.425.225 0 .45.002.647.012.207.01.487-.079.762.582.309.735.996 2.362 1.081 2.53.09.17.146.363.03.585-.11.223-.166.363-.328.558-.164.196-.343.437-.49.587-.164.166-.335.347-.144.68.19.335.848 1.4 1.822 2.267 1.253 1.117 2.31 1.462 2.643 1.626.335.166.53.14.727-.084.196-.223.842-.982 1.066-1.318.225-.335.45-.28.76-.166.309.113 1.965.927 2.301 1.096.335.166.56.25.643.39.084.14.084.807-.223 1.678Z" />
    </svg>
  );
}

function IconePin() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function ContatoPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <FadeInSection>
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-glacier-500">
            Contato
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-glacier-900 sm:text-5xl">
            Fale conosco:
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-steel">
            Para pedidos por atacado, entregas recorrentes ou dúvidas, use um dos canais abaixo.
          </p>
        </div>
      </FadeInSection>

      <FadeInSection>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=gelodobb@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-3xl border border-glacier-100 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-glacier-100"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-900 text-white transition-colors group-hover:bg-glacier-500">
              <IconeEmail />
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-glacier-500">
              E-mail
            </p>
            <p className="mt-1 font-display text-lg font-bold text-glacier-900">
              gelodobb@gmail.com
            </p>
          </a>

          
            <a href="https://wa.me/5511947253161"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-3xl border border-glacier-100 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-glacier-100"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-900 text-white transition-colors group-hover:bg-glacier-500">
              <IconeWhatsapp />
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-glacier-500">
              WhatsApp / Telefone
            </p>
            <p className="mt-1 font-display text-lg font-bold text-glacier-900">
              (11) 94725-3161
            </p>
            <p className="mt-0.5 text-sm text-steel">(11) 3333-1183</p>
          </a>
        </div>
      </FadeInSection>

      <FadeInSection>
        <div className="mt-14 rounded-3xl border border-glacier-100 bg-glacier-50 p-12 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-900 text-white">
            <IconePin />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-glacier-500">
            Como chegar
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-glacier-900 sm:text-3xl">
            Nosso endereço
          </h2>
          <p className="mt-4 text-steel">
            R. Conselheiro Nébias, 219 - Campos Elíseos, São Paulo - SP, 01203-001
          </p>
          
            <a href="https://www.google.com/maps/dir//Gelo+B%26B,+R.+Conselheiro+N%C3%A9bias,+219+-+Campos+El%C3%ADseos,+S%C3%A3o+Paulo+-+SP,+01203-001/@-23.5407048,-46.6419712,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x94ce59005257e3db:0x9f525f2c9d63fdd3!2m2!1d-46.6419179!2d-23.5405133?entry=ttu&g_ep=EgoyMDI2MDgwMy4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-glacier-900 px-8 py-4 font-medium text-white transition-transform hover:-translate-y-0.5 hover:bg-glacier-500"
          >
            Ver no Google Maps
          </a>
        </div>
      </FadeInSection>
    </section>
  );
}
