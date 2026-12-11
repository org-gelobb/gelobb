"use client";

import { useEffect, useRef, useState } from "react";

// Número que conta de 0 até o valor quando aparece na tela.
// Sem JavaScript, ou com movimento reduzido, mostra direto o valor final.
export default function Contador({ ate, duracao = 1600 }: { ate: number; duracao?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [valor, setValor] = useState(ate);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setValor(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const inicio = performance.now();
        const passo = (agora: number) => {
          const t = Math.min((agora - inicio) / duracao, 1);
          const suave = 1 - Math.pow(1 - t, 3);
          setValor(Math.round(suave * ate));
          if (t < 1) requestAnimationFrame(passo);
        };
        requestAnimationFrame(passo);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ate, duracao]);

  return (
    <span ref={ref} className="tabular-nums">
      {valor.toLocaleString("pt-BR")}
    </span>
  );
}
