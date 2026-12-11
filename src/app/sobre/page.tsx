const ETAPAS = [
  {
    titulo: "Filtramos a água",
    texto: "Três filtragens removem cloro, sedimentos e qualquer impureza que possa interferir no consumo.",
  },
  {
    titulo: "Congelamos devagar",
    texto:
      "O congelamento é direcional e lento: o cubo congela de fora para dentro e expulsa o ar que deixaria o gelo turvo.",
  },
  {
    titulo: "Selamos e entregamos",
    texto:
      "O resultado é um cubo transparente e denso, que derrete mais devagar e não dilui a bebida. Ele é ensacado na hora e sai em caixa térmica.",
  },
];

export default function SobrePage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="titulo max-w-4xl text-[clamp(3.5rem,10vw,7.5rem)] text-marinho">Como fazemos nosso gelo</h1>

      <div className="mt-10 aspect-video w-full overflow-hidden rounded-[1.75rem] bg-tinta">
        <iframe
          src="https://www.youtube.com/embed/l3f8CbVm2Is"
          title="Vídeo: como fazemos nosso gelo"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full"
        />
      </div>

      {/* As etapas são uma sequência de verdade, por isso a numeração */}
      <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
        {ETAPAS.map((etapa, i) => (
          <li key={etapa.titulo} className="border-t-[3px] border-cobalto pt-5">
            <span className="titulo text-6xl text-geada" aria-hidden="true">
              {i + 1}
            </span>
            <h2 className="titulo mt-2 text-3xl text-tinta">{etapa.titulo}</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-steel">{etapa.texto}</p>
          </li>
        ))}
      </ol>

      <div className="mt-20 flex flex-col gap-6 rounded-[1.75rem] bg-cobalto p-8 text-white sm:p-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="titulo text-4xl sm:text-5xl">Entregamos em até 5 km de Campos Elíseos</p>
          <p className="mt-3 max-w-xl text-geada">
            Atendemos bares, restaurantes, casas de eventos e distribuidoras. Para pedidos recorrentes,
            volumes grandes ou endereços fora da área, fale com a gente.
          </p>
        </div>
        <a
          href="https://wa.me/5511947253161"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 self-start rounded-full bg-white px-7 py-4 font-semibold text-cobalto transition-colors hover:bg-gelo md:self-center"
        >
          Chamar no WhatsApp
        </a>
      </div>
    </section>
  );
}
