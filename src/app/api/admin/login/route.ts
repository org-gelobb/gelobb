import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validations";
import { criarSessao } from "@/lib/auth";
import { limitarTaxa, obterIpCliente } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip = obterIpCliente(req.headers);

  // No máximo 5 tentativas a cada 15 minutos por IP - dificulta força bruta.
  const { permitido } = limitarTaxa(`login:${ip}`, 5, 15 * 60 * 1000);
  if (!permitido) {
    return NextResponse.json(
      { erro: "Muitas tentativas de login. Aguarde 15 minutos." },
      { status: 429 }
    );
  }

  const parsed = loginSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ erro: "E-mail ou senha inválidos." }, { status: 400 });
  }

  const { email, senha } = parsed.data;

  const admin = await prisma.admin.findUnique({ where: { email } });

  // Mensagem de erro genérica de propósito: não revela se foi o e-mail
  // ou a senha que estava errada, dificultando enumeração de contas.
  if (!admin) {
    return NextResponse.json({ erro: "E-mail ou senha inválidos." }, { status: 401 });
  }

  const senhaCorreta = await bcrypt.compare(senha, admin.senhaHash);
  if (!senhaCorreta) {
    return NextResponse.json({ erro: "E-mail ou senha inválidos." }, { status: 401 });
  }

  await criarSessao(admin.id, admin.email);

  return NextResponse.json({ ok: true });
}
