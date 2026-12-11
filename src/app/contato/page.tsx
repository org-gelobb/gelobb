const LINK_MAPS =
  "https://www.google.com/maps/dir//Gelo+B%26B,+R.+Conselheiro+N%C3%A9bias,+219+-+Campos+El%C3%ADseos,+S%C3%A3o+Paulo+-+SP,+01203-001/@-23.5407048,-46.6419712,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x94ce59005257e3db:0x9f525f2c9d63fdd3!2m2!1d-46.6419179!2d-23.5405133?entry=ttu&g_ep=EgoyMDI2MDgwMy4wIKXMDSoASAFQAw%3D%3D";

export default function ContatoPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="titulo text-[clamp(3.5rem,10vw,7.5rem)] text-marinho">Fale com a gente</h1>
      <p className="mt-5 max-w-lg text-lg leading-relaxed text-tinta">
        Para pedidos no atacado, entregas recorrentes ou dúvidas, o jeito mais rápido é o WhatsApp.
      </p>

      <div className="mt-14 grid gap-12 md:grid-cols-[1.3fr_1fr]">
        <a
          href="https://wa.me/5511947253161"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between gap-10 rounded-[1.75rem] bg-cobalto p-8 text-white transition-colors hover:bg-glacier-500 sm:p-10"
        >
          <span className="text-lg font-semibold text-geada">WhatsApp e telefone</span>
          <span>
            <span className="titulo block text-[clamp(3rem,7vw,5rem)] tabular-nums">(11) 94725-3161</span>
            <span className="mt-4 inline-block rounded-full bg-white px-6 py-3 font-semibold text-cobalto">
              Abrir conversa no WhatsApp
            </span>
          </span>
        </a>

        <dl className="divide-y-2 divide-geada border-y-2 border-geada">
          <div className="py-6">
            <dt className="text-sm font-medium text-steel">Outros telefones</dt>
            <dd className="mt-1 text-xl font-semibold tabular-nums text-tinta">(11) 96544-8554</dd>
            <dd className="text-xl font-semibold tabular-nums text-tinta">(11) 3333-1183</dd>
          </div>
          <div className="py-6">
            <dt className="text-sm font-medium text-steel">E-mail</dt>
            <dd className="mt-1">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=gelodobb@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl font-semibold text-cobalto underline decoration-2 underline-offset-4 hover:text-glacier-500"
              >
                gelodobb@gmail.com
              </a>
            </dd>
          </div>
          <div className="py-6">
            <dt className="text-sm font-medium text-steel">Instagram</dt>
            <dd className="mt-1">
              <a
                href="https://instagram.com/bb_gelo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl font-semibold text-cobalto underline decoration-2 underline-offset-4 hover:text-glacier-500"
              >
                @bb_gelo
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-20 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 className="titulo text-5xl text-tinta sm:text-6xl">Onde estamos</h2>
          <address className="mt-4 text-lg not-italic leading-relaxed text-tinta">
            R. Conselheiro Nébias, 219
            <br />
            Campos Elíseos, São Paulo, SP
            <br />
            01203-001
          </address>
        </div>
        <a
          href={LINK_MAPS}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start rounded-full border-2 border-cobalto px-7 py-[14px] font-semibold text-cobalto transition-colors hover:bg-cobalto hover:text-white md:self-end"
        >
          Ver rota no Google Maps
        </a>
      </div>
    </section>
  );
}
