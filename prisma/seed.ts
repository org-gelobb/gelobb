// Popula o banco com produtos iniciais e cria o usuário admin.
// Rode com: npm run db:seed

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const produtos = [
    {
      nome: "Gelo em Cubo Cristal - Saco 5kg",
      slug: "gelo-cubo-cristal-5kg",
      descricao:
        "Gelo em cubo 100% cristalino, produzido com água filtrada e purificada. Ideal para bares, restaurantes e eventos. Derretimento lento e sem sabor residual.",
      precoCent: 1590,
      unidade: "saco 5kg",
      estoque: 200,
      imagemUrl: null,
    },
    {
      nome: "Gelo em Cubo Cristal - Saco 20kg",
      slug: "gelo-cubo-cristal-20kg",
      descricao:
        "Nossa embalagem econômica para grandes volumes: bares, buffets e distribuidoras. Mesmo padrão de pureza do saco de 5kg.",
      precoCent: 5290,
      unidade: "saco 20kg",
      estoque: 120,
      imagemUrl: null,
    },
    {
      nome: "Gelo em Cubo Premium (formato bala)",
      slug: "gelo-cubo-premium-bala",
      descricao:
        "Formato alongado, derretimento ainda mais lento, pensado para coquetelaria e drinks autorais.",
      precoCent: 2190,
      unidade: "saco 5kg",
      estoque: 80,
      imagemUrl: null,
    },
  ];

  for (const p of produtos) {
    await prisma.produto.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }

  const email = process.env.ADMIN_EMAIL || "admin@geloexemplo.com.br";
  const senhaPadrao = process.env.ADMIN_SEED_PASSWORD || "TrocarSenha123!";
  const senhaHash = await bcrypt.hash(senhaPadrao, 12);

  await prisma.admin.upsert({
    where: { email },
    update: {},
    create: { email, senhaHash },
  });

  console.log("Seed concluído.");
  console.log(`Produtos criados: ${produtos.length}`);
  console.log(`Admin: ${email} (senha inicial: ${senhaPadrao} - TROQUE DEPOIS DO PRIMEIRO LOGIN)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
