import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { formatarPreco } from "@/lib/format";
import AddToCartButton from "@/components/AddToCartButton";
import { ImagemProduto } from "@/components/ProductCard";

export const revalidate = 60;

export async function generateStaticParams() {
  const produtos = await prisma.produto.findMany({ where: { ativo: true }, select: { slug: true } });
  return produtos.map((p) => ({ slug: p.slug }));
}

export default async function ProdutoPage({ params }: { params: { slug: string } }) {
  const produto = await prisma.produto.findUnique({ where: { slug: decodeURIComponent(params.slug) } });
  if (!produto || !produto.ativo) notFound();

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
      <Link href="/produtos" className="text-sm font-semibold text-cobalto underline decoration-2 underline-offset-4 hover:text-glacier-500">
        Voltar para produtos
      </Link>
      <div className="mt-6 grid gap-10 md:grid-cols-[1.05fr_1fr] md:gap-14">
        <div>
          <ImagemProduto src={produto.imagemUrl} alt={produto.nome} className="aspect-[4/5] rounded-3xl" />
          <p className="mx-auto mt-6 max-w-md text-center text-lg font-medium leading-snug text-tinta">
            Feito com água triplamente filtrada e selado na hora, para chegar perfeito na sua bebida.
          </p>
        </div>
        <div className="md:pt-4">
          <p className="text-sm font-medium text-steel">{produto.unidade}</p>
          <h1 className="titulo mt-2 text-[clamp(3rem,6vw,4.75rem)] text-marinho">{produto.nome}</h1>
          <p className="mt-4 font-mono text-4xl font-bold text-cobalto">{formatarPreco(produto.precoCent)}</p>
          <p className="mt-1 text-sm text-steel">
            {produto.estoque > 0 ? `${produto.estoque} unidades em estoque` : "Sem estoque no momento"}
          </p>
          <p className="mt-5 max-w-prose text-[17px] leading-relaxed text-tinta">{produto.descricao}</p>

          <div className="mt-8 border-t-2 border-geada pt-6">
            <AddToCartButton
              produto={{
                id: produto.id,
                nome: produto.nome,
                precoCent: produto.precoCent,
                unidade: produto.unidade,
              }}
              disabled={produto.estoque <= 0}
            />
          </div>

          {/* Quadro de especificações, como no kit */}
          <dl className="mt-8 grid gap-x-6 gap-y-3 rounded-2xl border-2 border-geada p-5 text-[15px] sm:grid-cols-2">
            <div>
              <dt className="inline font-semibold text-tinta">Embalagem: </dt>
              <dd className="inline text-steel">{produto.unidade}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-tinta">Água: </dt>
              <dd className="inline text-steel">triplamente filtrada</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-tinta">Entrega: </dt>
              <dd className="inline text-steel">até 5 km de Campos Elíseos</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-tinta">Pagamento: </dt>
              <dd className="inline text-steel">combinado após o pedido</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
