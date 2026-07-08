import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section
        className="relative flex min-h-[70vh] items-center justify-center bg-cover bg-center text-center"
        style={{ backgroundImage: "url('/fundo.site.jpg')" }}
      >
        <div className="absolute inset-0 bg-glacier-900/60" />
        <div className="relative mx-auto max-w-2xl px-6 py-24 text-white">
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Não é só gelo. É o padrão.
          </h1>
          <p className="mt-4 text-lg text-glacier-100">
            Gelo em cubo cristalino, produzido com água triplamente filtrada.
            Entrega para bares, restaurantes e eventos.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/produtos"
              className="rounded-full bg-white px-6 py-3 font-medium text-glacier-900 hover:bg-glacier-100"
            >
              Ver produtos
            </Link>
            <Link
              href="/contato"
              className="rounded-full border border-white px-6 py-3 font-medium text-white hover:bg-white/10"
            >
              Falar com a gente
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <h2 className="font-display text-2xl font-bold text-glacier-900">
          Por que escolher o Gelo B&B
        </h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold text-glacier-900">Qualidade</p>
            <p className="mt-2 text-sm text-steel">Nosso gelo é prodouzido com água triplamente filtrada. Além disso, realizamos análises laborátoriais periodicamente em nossos produtos.  </p>
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-glacier-900">Compromisso com o cliente.</p>
            <p className="mt-2 text-sm text-steel">Prezamos por uma entrega rápida e um atendimento com exelência.</p>
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-glacier-900">Para todos os públicos</p>
            <p className="mt-2 text-sm text-steel">Atendemos atacado e varejo, da sua casa ao seu negócio.</p>
          </div>
        </div>
      </section>
    </>
  );
}
