function IconeRaio() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 12L12 5" strokeLinecap="round" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function SobrePage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <p className="spec-label text-glacier-500">Sobre</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-glacier-900">Como fazemos nosso gelo</h1>
      <div className="mt-8 flex justify-center">
        <div className="aspect-video w-full max-w-2xl overflow-hidden rounded-2xl border border-glacier-100 shadow-sm">
          <iframe
            <a src="https://www.youtube.com/embed/l3f8CbVm2Is"
            title="Como fazemos nosso gelo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      </div>
      <div className="prose prose-neutral mt-8 max-w-none text-steel">
        <p>
          Começamos filtrando a água para remover cloro, sedimentos e qualquer impureza que possa
          interferir no consumo. Em seguida, ela passa por um processo de congelamento
          direcional e lento, que expulsa o ar de dentro do cubo enquanto ele congela de fora para dentro.
        </p>
        <p>
          O resultado é um cubo transparente, mais denso e que derrete mais devagar, mantendo
          sua bebida gelada por mais tempo sem diluí-la rapidamente.
        </p>
        <p>
          Atendemos bares, restaurantes, casas de eventos e distribuidoras. Para pedidos
          recorrentes ou volumes grandes, fale com a gente pela página de contato.
        </p>
      </div>

      <div className="mt-12 rounded-3xl border border-glacier-100 bg-glacier-50 p-10 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-glacier-900 text-white">
          <IconeRaio />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-glacier-500">
          Área de entrega
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-glacier-900 sm:text-3xl">
          Abrangência da nossa entrega
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-steel">
          Atendemos um raio de 5km a partir da R. Conselheiro Nébias, 219 - Campos Elíseos,
          São Paulo - SP, 01203-001. Endereços dentro dessa área recebem entrega padrão;
          fora dela, avaliamos caso a caso.
        </p>
        <p className="mt-6 text-sm text-steel">
          Não tem certeza se seu endereço está dentro da área?{" "}
          
            <a href="/contato"
            className="font-medium text-glacier-900 underline underline-offset-2 hover:text-glacier-500"
          >
            Entre em contato para saber mais
          </a>
          .
        </p>
      </div>
    </section>
  );
}
