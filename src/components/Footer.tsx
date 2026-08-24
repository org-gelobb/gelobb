import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-glacier-100 bg-[#0a2752] text-glacier-100">
      <div className="facet-divider" />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-bold text-white">GELO B&B</p>
          <p className="mt-3 max-w-xs text-sm text-glacier-100">
            Gelo em cubo cristalino, produzido com água triplamente filtrada. Entregamos para bares,
            restaurantes, eventos e distribuidoras.
          </p>
        </div>
        <div>
          <p className="spec-label text-glacier-300">Navegação</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/produtos" className="hover:text-white">Produtos</Link></li>
            <li><Link href="/sobre" className="hover:text-white">Sobre</Link></li>
            <li><Link href="/contato" className="hover:text-white">Contato</Link></li>
          </ul>
        </div>
        <div>
          <p className="spec-label text-glacier-100">Contato</p>
          <ul className="mt-3 space-y-2 text-sm text-glacier-100">
            <li>gelodobb@gmail.com</li>
            <li>(11) 94725-3161</li>
            <li>(11) 96544-8554</li>
           <li>(11) 3333-1183</li>
            <li>
              <a
                href="https://instagram.com/bb_gelo"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                @bb_gelo
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-glacier-700 px-6 py-4 text-center font-mono text-xs text-glacier-100">
        © {new Date().getFullYear()} Gelo B&B. Todos os direitos reservados.
      </p>
    </footer>
  );
}
