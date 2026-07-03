import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { formatarPreco } from "@/lib/format";
import AddToCartButton from "@/components/AddToCartButton";

export const revalidate = 60;

export async function generateStaticParams() {
  const produtos = await prisma.produto.findMany({ where: { ativo: true }, select: { slug: true } });
  return produtos.map((p) => ({ slug: p.slug }));
}

export default async function ProdutoPage({ params }: { params: { slug: string } }) {
  const produto = await prisma.produto.findUnique({ where: { slug: params.slug } });
  if (!produto || !produto.ativo) notFound();

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-glacier-100 to-glacier-300">
          <svg viewBox="0 0 64 64" className="h-28 w-28 text-glacier-900/70">
            <rect x="10" y="10" width="44" height="44" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M10 10 L54 54 M54 10 L10 54" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          </svg>
        </div>
        <div>
          <p className="spec-label text-glacier-500">{produto.unidade}</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-glacier-900">{produto.nome}</h1>
          <p className="mt-4 text-steel">{produto.descricao}</p>
          <p className="mt-6 font-mono text-3xl text-glacier-900">{formatarPreco(produto.precoCent)}</p>
          <p className="mt-1 text-sm text-steel">
            {produto.estoque > 0 ? `${produto.estoque} unidades em estoque` : "Sem estoque no momento"}
          </p>
          <div className="mt-6">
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
        </div>
      </div>
    </section>
  );
}
