import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkoutSchema } from "@/lib/validations";
import { limitarTaxa, obterIpCliente } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  // Limita tentativas por IP para evitar abuso (ex: criação em massa de pedidos falsos)
  const ip = obterIpCliente(req.headers);
  const { permitido } = limitarTaxa(`checkout:${ip}`, 10, 10 * 60 * 1000);
  if (!permitido) {
    return NextResponse.json(
      { erro: "Muitas tentativas. Aguarde alguns minutos e tente novamente." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ erro: "Corpo da requisição inválido." }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { erro: "Dados inválidos.", detalhes: parsed.error.flatten() },
      { status: 400 }
    );
  }
  const dados = parsed.data;

  // IMPORTANTE: nunca confiamos no preço que vem do navegador. Buscamos os
  // produtos reais no banco e recalculamos o total no servidor, para que
  // ninguém consiga manipular o preço alterando o JavaScript do site.
  const idsProdutos = dados.itens.map((i) => i.produtoId);
  const produtos = await prisma.produto.findMany({
    where: { id: { in: idsProdutos }, ativo: true },
  });

  const mapaProdutos = new Map(produtos.map((p) => [p.id, p]));

  let totalCent = 0;
  const itensParaCriar: { produtoId: string; quantidade: number; precoUnitCent: number }[] = [];
  const resumoItens: string[] = [];

  for (const item of dados.itens) {
    const produto = mapaProdutos.get(item.produtoId);
    if (!produto) {
      return NextResponse.json(
        { erro: `Produto indisponível no pedido (id: ${item.produtoId}).` },
        { status: 400 }
      );
    }
    if (produto.estoque < item.quantidade) {
      return NextResponse.json(
        { erro: `Estoque insuficiente para "${produto.nome}".` },
        { status: 400 }
      );
    }
    totalCent += produto.precoCent * item.quantidade;
    itensParaCriar.push({
      produtoId: produto.id,
      quantidade: item.quantidade,
      precoUnitCent: produto.precoCent,
    });
    resumoItens.push(`${item.quantidade}x ${produto.nome}`);
  }

  try {
    // Cria o pedido como PENDENTE. Não há pagamento automático - o pagamento
    // é combinado depois, por WhatsApp ou e-mail, entre você e o cliente.
    // O estoque já é reservado (debitado) na criação do pedido, para evitar
    // vender o mesmo item duas vezes para clientes diferentes enquanto o
    // combinado de pagamento acontece.
    const pedido = await prisma.$transaction(async (tx) => {
      const criado = await tx.pedido.create({
        data: {
          clienteNome: dados.clienteNome,
          clienteEmail: dados.clienteEmail,
          clienteTelefone: dados.clienteTelefone,
          endereco: dados.endereco,
          numero: dados.numero,
          complemento: dados.complemento || null,
          bairro: dados.bairro,
          cidade: dados.cidade,
          estado: dados.estado.toUpperCase(),
          cep: dados.cep,
          totalCent,
          itens: { create: itensParaCriar },
        },
      });

      for (const item of itensParaCriar) {
        await tx.produto.update({
          where: { id: item.produtoId },
          data: { estoque: { decrement: item.quantidade } },
        });
      }

      return criado;
    });

    return NextResponse.json({
      pedidoId: pedido.id,
      resumoItens,
      totalCent,
    });
  } catch (erro) {
    console.error("Erro ao criar pedido:", erro);
    return NextResponse.json(
      { erro: "Não foi possível registrar o pedido. Tente novamente em instantes." },
      { status: 500 }
    );
  }
}
