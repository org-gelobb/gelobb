import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

// Rota de configuração inicial: popula produtos de exemplo e cria o usuário
// admin, sem precisar rodar nada no terminal. Acesse pelo navegador:
//
//   https://SEUSITE.vercel.app/api/setup/seed?secret=SUA_SETUP_SECRET
//
// Protegida por SETUP_SECRET para que estranhos não consigam recriar/resetar
// seus dados só por adivinhar a URL. Depois de usar uma vez, você pode
// remover a variável SETUP_SECRET das configurações da Vercel para desativar
// esta rota (ela vai passar a responder "não autorizado").
export async function GET(req: NextRequest) {
  const secretEsperado = process.env.SETUP_SECRET;
  const secretRecebido = req.nextUrl.searchParams.get("secret");

  if (!secretEsperado) {
    return NextResponse.json(
      { erro: "SETUP_SECRET não configurado nas variáveis de ambiente." },
      { status: 500 }
    );
  }
  if (!secretRecebido || secretRecebido !== secretEsperado) {
    return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
  }

  const produtos = [
    {
      nome: "Gelo em Cubo Cristal - Saco 5kg",
      slug: "gelo-cubo-cristal-5kg",
      descricao:
        "Gelo em cubo 100% cristalino, produzido com água filtrada e purificada. Ideal para bares, restaurantes e eventos. Derretimento lento e sem sabor residual.",
      precoCent: 1590,
      unidade: "saco 5kg",
      estoque: 200,
    },
    {
      nome: "Gelo em Cubo Cristal - Saco 20kg",
      slug: "gelo-cubo-cristal-20kg",
      descricao:
        "Nossa embalagem econômica para grandes volumes: bares, buffets e distribuidoras. Mesmo padrão de pureza do saco de 5kg.",
      precoCent: 5290,
      unidade: "saco 20kg",
      estoque: 120,
    },
    {
      nome: "Gelo em Cubo Premium (formato bala)",
      slug: "gelo-cubo-premium-bala",
      descricao:
        "Formato alongado, derretimento ainda mais lento, pensado para coquetelaria e drinks autorais.",
      precoCent: 2190,
      unidade: "saco 5kg",
      estoque: 80,
    },
  ];

  for (const p of produtos) {
    await prisma.produto.upsert({ where: { slug: p.slug }, update: p, create: p });
  }

  const email = process.env.ADMIN_EMAIL;
  if (!email) {
    return NextResponse.json(
      { erro: "ADMIN_EMAIL não configurado nas variáveis de ambiente.", produtosCriados: produtos.length },
      { status: 500 }
    );
  }

  const adminExistente = await prisma.admin.findUnique({ where: { email } });
  let senhaGerada: string | null = null;

  if (!adminExistente) {
    // Gera uma senha aleatória, já que não há como digitar uma senha por essa rota.
    senhaGerada = Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 6);
    const senhaHash = await bcrypt.hash(senhaGerada, 12);
    await prisma.admin.create({ data: { email, senhaHash } });
  }

  return NextResponse.json({
    ok: true,
    produtosCriados: produtos.length,
    admin: adminExistente
      ? "Já existia - senha não foi alterada."
      : `Criado com sucesso. Anote agora, essa senha não será mostrada de novo: ${senhaGerada}`,
  });
}
