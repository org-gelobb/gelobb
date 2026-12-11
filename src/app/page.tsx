import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import FaixaCorrida from "@/components/FaixaCorrida";
import Contador from "@/components/Contador";
import { obterAvaliacoesGoogle, type Avaliacao } from "@/lib/avaliacoes";

export const revalidate = 60;

const LINK_AVALIACOES =
  "https://www.google.com/search?q=gelo+b%26b&rlz=1C1VDKB_pt-PTBR1155BR1155&oq=&gs_lcrp=EgZjaHJvbWUqCQgAECMYJxjqAjIJCAAQIxgnGOoCMgkIARAjGCcY6gIyCQgCECMYJxjqAjIJCAMQIxgnGOoCMgkIBBAjGCcY6gIyDAgFECMYJxjqAhjwBTIJCAYQIxgnGOoCMgkIBxAjGCcY6gLSAQs2ODk1MDY2ajBqN6gCCLACAfEF1Wa4J1gGjlU&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x94ce59005257e3db:0x9f525f2c9d63fdd3,1,,,,";

// Lista no estilo do kit: rótulo em negrito seguido da explicação.
const VANTAGENS = [
  { rotulo: "Triplamente filtrado", texto: "água filtrada três vezes e análises de laboratório periódicas." },
  { rotulo: "Cristalino", texto: "congelamento lento, sem ar dentro do cubo e sem gosto na bebida." },
  { rotulo: "Derrete devagar", texto: "cubo denso que gela mais e dilui menos o drinque." },
  { rotulo: "Selado na hora", texto: "ensacado logo depois de pronto e entregue em caixa térmica." },
  { rotulo: "Atacado e varejo", texto: "do saco para o churrasco ao estoque da semana do bar." },
];

// Avaliações reais do Google, copiadas como os clientes escreveram.
// Aparecem enquanto a busca automática (GOOGLE_PLACES_API_KEY) não estiver ligada.
const AVALIACOES_FIXAS: Avaliacao[] = [
  { nome: "Sabrina A.", estrelas: 5, quando: "março de 2025", texto: "Pessoal quem não conhece o gelo do BB esta perdendo, preço muito bom,entrega rápida, gelos tudo soltinho e o melhor entrega até às 22 horas...Parabéns pelo trabalho super indico!" },
  { nome: "Guilherme F.", estrelas: 5, quando: "março de 2025", texto: "Muito bom, estregas muito rapidas, e trabalham muito bem!" },
  { nome: "Elionaldo F.", estrelas: 5, quando: "março de 2025", texto: "Entrega rápida preços bom" },
];

function IconeCheck() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0 text-cobalto" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8 12.5l2.7 2.7L16.2 9.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Estrelas({ total }: { total: number }) {
  return (
    <span role="img" aria-label={`${total} de 5 estrelas`} className="flex justify-center gap-1 text-xl text-cobalto">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} aria-hidden="true" className={i <= total ? "" : "text-geada"}>★</span>
      ))}
    </span>
  );
}

function iniciais(nome: string) {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export default async function HomePage() {
  const google = await obterAvaliacoesGoogle();
  const avaliacoes = google?.avaliacoes.length ? google.avaliacoes : AVALIACOES_FIXAS;
  const produtos = await prisma.produto.findMany({
    where: { ativo: true },
    orderBy: { criadoEm: "asc" },
    take: 2,
  });

  return (
    <>
      {/* Abertura: o saco de gelo espiando por cima do título, como o pinguim no logo */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pt-16 lg:pb-24">
          <h1 className="titulo relative z-0 text-[clamp(3.5rem,12vw,9rem)] text-marinho">
            Não é só gelo.
            <br />
            É o padrão.
          </h1>

          <img
            src="/gelo.site.jpg"
            alt="Saco de 5 kg de Gelo B&B ao lado de um balde cheio de cubos"
            className="saco-entra relative z-10 mx-auto -mt-16 w-[85%] max-w-[360px] drop-shadow-[0_30px_40px_rgb(var(--cor-texto)/0.25)] sm:-mt-20 lg:absolute lg:right-[max(4rem,calc((100vw-72rem)/2+5rem))] lg:top-8 lg:mt-0 lg:w-[420px] lg:max-w-none"
          />

          <div className="relative z-20 mt-8 max-w-md lg:mt-12">
            <p className="text-base leading-relaxed text-tinta sm:text-lg">
              Cubos cristalinos de água triplamente filtrada, que derretem devagar e não deixam gosto
              na bebida. Entregamos em São Paulo para casas, bares, restaurantes e eventos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/produtos"
                className="rounded-full bg-cobalto px-7 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-glacier-500"
              >
                Fazer pedido
              </Link>
              <a
                href="https://wa.me/5511947253161"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-cobalto px-7 py-[14px] font-semibold text-cobalto transition-colors hover:bg-cobalto hover:text-white"
              >
                Pedir no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Prova social em uma frase só, com os números contando ao aparecer */}
      <section className="corte-diagonal bg-marinho text-white">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
          <p className="titulo max-w-5xl text-[clamp(2.125rem,5.25vw,4.25rem)] leading-[0.98]">
            Mais de <Contador ate={500} /> clientes já gelaram a bebida com a gente. Foram mais de{" "}
            <Contador ate={35000} duracao={2000} /> pacotes entregues.
          </p>
        </div>
      </section>
      <FaixaCorrida />

      {/* Produtos: título centralizado e cards compactos, como no kit */}
      {produtos.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="text-center">
            <h2 className="titulo text-[clamp(2.5rem,5.5vw,4.25rem)] text-marinho">Nossos produtos</h2>
            <p className="mt-3 text-base text-steel sm:text-lg">Para a sua casa, para o seu bar, para a sua festa.</p>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
            {produtos.map((p) => (
              <ProductCard key={p.id} produto={p} />
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link href="/produtos" className="font-semibold text-cobalto underline decoration-2 underline-offset-4 hover:text-glacier-500">
              Ver todos os produtos
            </Link>
          </p>
        </section>
      )}

      {/* Vantagens: lista com checks ao lado da foto */}
      <section className="bg-gelo">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="titulo text-[clamp(2.5rem,5vw,4rem)] text-marinho">Gelo limpo, que gela de verdade</h2>
            <p className="mt-4 text-base font-medium text-cobalto sm:text-lg">Feito para a sua bebida e para o seu negócio.</p>
            <ul className="mt-8 space-y-4">
              {VANTAGENS.map((v) => (
                <li key={v.rotulo} className="flex gap-3 text-base leading-relaxed text-tinta">
                  <IconeCheck />
                  <span>
                    <strong className="font-semibold">{v.rotulo}:</strong> {v.texto}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/sobre"
              className="mt-9 inline-block rounded-full bg-cobalto px-7 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-glacier-500"
            >
              Ver como fazemos
            </Link>
          </div>
          <div className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-30px_rgb(var(--cor-marinho)/0.4)]">
            <img src="/gelo.site.jpg" alt="Saco de Gelo B&B e balde cheio de cubos cristalinos" className="mx-auto aspect-square w-full object-contain p-8" />
          </div>
        </div>
      </section>

      {/* Depoimentos em cards, como no kit */}
      <section className="bg-geada/50">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="text-center">
            <h2 className="titulo text-[clamp(2.5rem,5.5vw,4.25rem)] text-marinho">Quem pede, volta</h2>
            {google && google.total > 0 ? (
              <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-lg text-steel">
                <Estrelas total={Math.round(google.nota)} />
                <span>
                  <strong className="font-semibold text-tinta">{google.nota.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</strong>{" "}
                  de 5, em {google.total.toLocaleString("pt-BR")} avaliações no Google
                </span>
              </p>
            ) : (
              <p className="mt-3 text-base text-steel sm:text-lg">O que nossos clientes dizem no Google.</p>
            )}
          </div>
          {avaliacoes.length > 0 && (
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {avaliacoes.map((d, i) => (
                <li key={i} className="flex flex-col items-center rounded-3xl bg-white px-6 py-8 text-center ring-1 ring-geada">
                  {d.fotoUrl ? (
                    <img src={d.fotoUrl} alt="" referrerPolicy="no-referrer" className="h-14 w-14 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-marinho text-lg font-bold text-white" aria-hidden="true">
                      {iniciais(d.nome)}
                    </span>
                  )}
                  <div className="mt-4">
                    <Estrelas total={d.estrelas} />
                  </div>
                  <blockquote className="mt-4 line-clamp-6 text-base font-medium leading-snug text-tinta">“{d.texto}”</blockquote>
                  <p className="mt-auto pt-4 text-sm text-steel">
                    {d.perfilUrl ? (
                      <a href={d.perfilUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-tinta hover:text-cobalto hover:underline">
                        {d.nome}
                      </a>
                    ) : (
                      <span className="font-semibold text-tinta">{d.nome}</span>
                    )}
                    {d.quando && <span className="block">{d.quando}, no Google</span>}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-10 text-center">
            <a
              href={google?.linkGoogle ?? LINK_AVALIACOES}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full border-2 border-cobalto bg-white px-7 py-[14px] font-semibold text-cobalto transition-colors hover:bg-cobalto hover:text-white"
            >
              Ver todas as avaliações no Google
            </a>
          </p>
        </div>
      </section>

      {/* Área de entrega */}
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-[auto_1fr_auto] md:gap-14">
        <p className="titulo text-[clamp(4rem,9vw,6.5rem)] text-cobalto">5 km</p>
        <div>
          <h2 className="titulo text-3xl text-marinho sm:text-4xl">Nossa área de entrega</h2>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-steel">
            Entregamos num raio de 5 km a partir da R. Conselheiro Nébias, 219, em Campos Elíseos. Está mais
            longe? Chame no WhatsApp e a gente vê como resolver.
          </p>
        </div>
        <a
          href="https://wa.me/5511947253161"
          target="_blank"
          rel="noopener noreferrer"
          className="self-start rounded-full bg-cobalto px-7 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-glacier-500 md:self-center"
        >
          Chamar no WhatsApp
        </a>
      </section>
    </>
  );
}
