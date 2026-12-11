// Faixa de frases correndo na horizontal. O conteúdo é repetido duas vezes
// para a animação dar a volta sem emenda; a cópia fica escondida de leitores de tela.

const FRASES = [
  "Gelo cristalino",
  "Água triplamente filtrada",
  "Entrega em até 5 km",
  "Atacado e varejo",
  "Selado na hora",
  "Derrete devagar",
];

function Cubo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-white/50" aria-hidden="true">
      <path d="M12 2.5 21 7.5v9L12 21.5 3 16.5v-9z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M3 7.5 12 12.5 21 7.5M12 12.5v9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function Linha({ escondida = false }: { escondida?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={escondida || undefined}>
      {FRASES.map((f) => (
        <li key={f} className="flex items-center gap-8 pr-8">
          <span className="titulo whitespace-nowrap text-2xl sm:text-3xl">{f}</span>
          <Cubo />
        </li>
      ))}
    </ul>
  );
}

export default function FaixaCorrida() {
  return (
    <div className="overflow-hidden bg-cobalto py-5 text-white">
      <div className="faixa-corre flex w-max">
        <Linha />
        <Linha escondida />
      </div>
    </div>
  );
}
