import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-tinta text-geada">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-12 pt-10 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="titulo text-5xl text-white sm:text-6xl">
            Gelo B&B
          </p>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-geada/90">
            Gelo em cubo cristalino, de água triplamente filtrada. Entregamos para casas, bares,
            restaurantes, eventos e distribuidoras.
          </p>
        </div>
        <div>
          <p className="font-semibold text-glacier-300">Navegue</p>
          <ul className="mt-3 space-y-2 text-[15px]">
            <li><Link href="/produtos" className="hover:text-white hover:underline">Produtos</Link></li>
            <li><Link href="/sobre" className="hover:text-white hover:underline">Como fazemos</Link></li>
            <li><Link href="/contato" className="hover:text-white hover:underline">Contato</Link></li>
            <li><Link href="/carrinho" className="hover:text-white hover:underline">Carrinho</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-glacier-300">Fale com a gente</p>
          <ul className="mt-3 space-y-2 text-[15px] tabular-nums">
            <li>
              <a href="https://wa.me/5511947253161" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                (11) 94725-3161
              </a>
            </li>
            <li>(11) 96544-8554</li>
            <li>(11) 3333-1183</li>
            <li>
              <a href="mailto:gelodobb@gmail.com" className="hover:text-white hover:underline">gelodobb@gmail.com</a>
            </li>
            <li>
              <a href="https://instagram.com/bb_gelo" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                @bb_gelo no Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-1 border-t border-white/10 px-5 py-5 text-sm text-geada/70 sm:flex-row sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} Gelo B&B. Todos os direitos reservados.</p>
        <p>R. Conselheiro Nébias, 219, Campos Elíseos, São Paulo</p>
      </div>
    </footer>
  );
}
