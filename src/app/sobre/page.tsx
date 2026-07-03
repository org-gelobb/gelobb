export default function SobrePage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <p className="spec-label text-glacier-500">Sobre</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-glacier-900">Como fazemos nosso gelo</h1>
      <div className="prose prose-neutral mt-8 max-w-none text-steel">
        <p>
          Começamos filtrando a água para remover cloro, sedimentos e qualquer sabor que possa
          interferir no seu drink. Em seguida, ela passa por um processo de congelamento
          direcional e lento — o mesmo princípio usado por fabricantes de gelo artesanal —
          que expulsa o ar de dentro do cubo enquanto ele congela de fora para dentro.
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
