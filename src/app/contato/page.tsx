export default function ContatoPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <p className="spec-label text-glacier-500">Contato</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-glacier-900">Fale conosco </h1>
      <p className="mt-4 text-steel">
        Para pedidos por atacado, entregas recorrentes ou dúvidas, use um dos canais abaixo.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-glacier-100 p-6">
          <p className="spec-label">E-mail</p>
          
            href="mailto:gelodobb@gmail.com"
            className="mt-1 block font-display text-lg text-glacier-900 hover:text-glacier-500"
          >
            gelodobb@gmail.com
          </a>
        </div>
        <div className="rounded-2xl border border-glacier-100 p-6">
          <p className="spec-label">WhatsApp / Telefone</p>
          
            <a href="https://wa.me/5511947253161"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block font-display text-lg text-glacier-900 hover:text-glacier-500"
          >
            (11) 94725-3161
          </a>
          <p className="mt-1 font-display text-lg text-glacier-900">(11) 3333-1183</p>
        </div>
        <div className="rounded-2xl border border-glacier-100 p-6">
          <p className="spec-label">Instagram</p>
          
            <a  href="https://instagram.com/bb_gelo"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block font-display text-lg text-glacier-900 hover:text-glacier-500"
          >
            @bb_gelo
          </a>
        </div>
      </div>
      <div className="mt-14">
        <p className="spec-label text-glacier-500">Como chegar</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-glacier-900">Nosso endereço</h2>
        <p className="mt-3 text-steel">
          R. Conselheiro Nébias, 219 - Campos Elíseos, São Paulo - SP, 01203-001
        </p>
        
          href="https://share.google/hcD7YhNA77oqotdjS"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-full border border-glacier-900 px-6 py-3 font-medium text-glacier-900 hover:bg-glacier-100"
        >
          Ver no Google Maps
        </a>
      </div>
    </section>
  );
}
