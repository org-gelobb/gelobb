export default function ContatoPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <p className="spec-label text-glacier-500">Contato</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-glacier-900">Fale com a gente</h1>
      <p className="mt-4 text-steel">
        Para pedidos por atacado, entregas recorrentes ou dúvidas, use um dos canais abaixo.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-glacier-100 p-6">
          <p className="spec-label">E-mail</p>
          <p className="mt-1 font-display text-lg text-glacier-900">gelodobb@gmail.com</p>
        </div>
        <div className="rounded-2xl border border-glacier-100 p-6">
          <p className="spec-label">WhatsApp / Telefone</p>
          <p className="mt-1 font-display text-lg text-glacier-900">(11) 94725-3161 / (11) 3333-1183</p>
        </div>
      </div>
    </section>
  );
}
