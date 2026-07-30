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
          Começamos filtrando a água para remover cloro, sedimentos e qualquer impuresa que possa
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
    </section>
  );
}
