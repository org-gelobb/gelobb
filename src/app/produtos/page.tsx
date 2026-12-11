import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";

export const revalidate = 60;

export default async function ProdutosPage() {
  const produtos = await prisma.produto.findMany({
    where: { ativo: true },
    orderBy: { criadoEm: "asc" },
  });

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="titulo text-[clamp(3.5rem,10vw,7.5rem)] text-marinho">Produtos</h1>
      <p className="mt-5 max-w-lg text-lg leading-relaxed text-tinta">
        Todos os sacos são selados na hora e seguem para a entrega em caixas térmicas.
      </p>

      {produtos.length === 0 ? (
        <p className="mt-12 text-steel">
          Nenhum produto disponível agora. Chame a gente no{" "}
          <a href="https://wa.me/5511947253161" className="font-semibold text-cobalto underline">WhatsApp</a>{" "}
          para fazer seu pedido.
        </p>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {produtos.map((p) => (
            <ProductCard key={p.id} produto={p} />
          ))}
        </div>
      )}
    </section>
  );
}
