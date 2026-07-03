import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { obterSessao } from "@/lib/auth";
import { produtoAdminSchema } from "@/lib/validations";

async function exigirAdmin() {
  const sessao = await obterSessao();
  return sessao;
}

export async function GET() {
  const sessao = await exigirAdmin();
  if (!sessao) return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });

  const produtos = await prisma.produto.findMany({ orderBy: { criadoEm: "desc" } });
  return NextResponse.json({ produtos });
}

export async function POST(req: NextRequest) {
  const sessao = await exigirAdmin();
  if (!sessao) return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });

  const parsed = produtoAdminSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ erro: "Dados inválidos.", detalhes: parsed.error.flatten() }, { status: 400 });
  }

  try {
    const produto = await prisma.produto.create({ data: parsed.data });
    return NextResponse.json({ produto });
  } catch {
    return NextResponse.json({ erro: "Já existe um produto com esse slug." }, { status: 409 });
  }
}

export async function PATCH(req: NextRequest) {
  const sessao = await exigirAdmin();
  if (!sessao) return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body?.id) return NextResponse.json({ erro: "ID do produto ausente." }, { status: 400 });

  const parsed = produtoAdminSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ erro: "Dados inválidos." }, { status: 400 });
  }

  const produto = await prisma.produto.update({
    where: { id: body.id },
    data: parsed.data,
  });
  return NextResponse.json({ produto });
}
