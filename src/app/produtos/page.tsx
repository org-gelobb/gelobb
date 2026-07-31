import { prisma } from "@/lib/prisma";
import ProdutosGrid from "@/components/ProdutosGrid";

export const revalidate = 60;

export default async function ProdutosPage() {
  const produtos = await prisma.produto.findMany({
    where: { ativo: true },
    orderBy: { criadoEm: "asc" },
  });

  return <ProdutosGrid produtos={produtos} />;
}
