export default function SobrePage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <p className="spec-label text-glacier-500">Sobre</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-glacier-900">Como fazemos nosso gelo</h1>

      <div className="mt-8 flex justify-center">
        <div className="aspect-video w-full max-w-2xl overflow-hidden rounded-2xl border border-glacier-100 shadow-sm">
          <iframe
            src="https://www.youtube.com/embed/l3f8CbVm2Is"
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

      <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-glacier-50 p-5 sm:flex-row">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-glacier-100">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-glacier-900" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
        </div>
        <p className="flex-1 text-center text-sm text-frost sm:text-left">
          Entregamos num raio de 5km da nossa base. Fora da área?{" "}
          <span className="font-medium text-glacier-900">Fale com a gente.</span>
        </p>
        <a
          href="https://wa.me/5511965448554"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 rounded-full bg-glacier-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-glacier-500"
        >
          WhatsApp
        </a>
      </div>
    </section>
  );
}
