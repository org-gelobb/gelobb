import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { obterSessao } from "@/lib/auth";

export async function GET() {
  const sessao = await obterSessao();
  if (!sessao) return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });

  const pedidos = await prisma.pedido.findMany({
    orderBy: { criadoEm: "desc" },
    take: 100,
    include: { itens: { include: { produto: true } } },
  });

  return NextResponse.json({ pedidos });
}
