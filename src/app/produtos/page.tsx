import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";

export const revalidate = 60;

export default async function ProdutosPage() {
  const produtos = await prisma.produto.findMany({
    where: { ativo: true },
    orderBy: { criadoEm: "asc" },
  });

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="spec-label text-glacier-500">Catálogo</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-glacier-900">Nossos produtos</h1>
      <p className="mt-3 max-w-xl text-steel">
        Todos os sacos são armazenados por no mínimo 24 horas e transportados sob refrigeração.
      </p>

      {produtos.length === 0 ? (
        <p className="mt-12 text-steel">Nenhum produto disponível no momento.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {produtos.map((p) => (
            <ProductCard key={p.id} produto={p} />
          ))}
        </div>
      )}
    </section>
  );
}
