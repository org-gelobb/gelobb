import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Rota pública, mas só retorna dados não sensíveis (itens e total), nunca
// e-mail/telefone/endereço do cliente. O ID do pedido é um cuid praticamente
// impossível de adivinhar, então isso é seguro o suficiente para uma página
// de confirmação de pedido.
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const pedido = await prisma.pedido.findUnique({
    where: { id: params.id },
    include: { itens: { include: { produto: { select: { nome: true } } } } },
  });

  if (!pedido) {
    return NextResponse.json({ erro: "Pedido não encontrado." }, { status: 404 });
  }

  return NextResponse.json({
    id: pedido.id,
    status: pedido.status,
    totalCent: pedido.totalCent,
    criadoEm: pedido.criadoEm,
    itens: pedido.itens.map((i) => ({
      nome: i.produto.nome,
      quantidade: i.quantidade,
      precoUnitCent: i.precoUnitCent,
    })),
  });
}
