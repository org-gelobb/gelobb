import { redirect } from "next/navigation";
import { obterSessao } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatarPreco } from "@/lib/format";
import LogoutButton from "./LogoutButton";

export default async function DashboardPage() {
  const sessao = await obterSessao();
  if (!sessao) redirect("/admin/login");

  const pedidos = await prisma.pedido.findMany({
    orderBy: { criadoEm: "desc" },
    take: 50,
    include: { itens: true },
  });

  const produtos = await prisma.produto.findMany({ orderBy: { criadoEm: "desc" } });

  const statusCor: Record<string, string> = {
    PENDENTE: "bg-yellow-100 text-yellow-800",
    CONFIRMADO: "bg-green-100 text-green-800",
    CANCELADO: "bg-red-100 text-red-800",
    ENVIADO: "bg-blue-100 text-blue-800",
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold text-glacier-900">Painel</h1>
        <LogoutButton />
      </div>

      <h2 className="mt-10 font-display text-xl font-semibold text-glacier-900">Pedidos recentes</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-glacier-100">
        <table className="w-full text-left text-sm">
          <thead className="bg-glacier-50 spec-label">
            <tr>
              <th className="p-3">Cliente</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
              <th className="p-3">Data</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-glacier-100">
            {pedidos.map((p) => (
              <tr key={p.id}>
                <td className="p-3">
                  <p className="font-medium">{p.clienteNome}</p>
                  <p className="text-xs text-steel">{p.clienteEmail}</p>
                </td>
                <td className="p-3 font-mono">{formatarPreco(p.totalCent)}</td>
                <td className="p-3">
                  <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusCor[p.status]}`}>
                    {p.status}
                  </span>
                </td>
                <td className="p-3 text-steel">{new Date(p.criadoEm).toLocaleString("pt-BR")}</td>
              </tr>
            ))}
            {pedidos.length === 0 && (
              <tr><td className="p-3 text-steel" colSpan={4}>Nenhum pedido ainda.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <h2 className="mt-12 font-display text-xl font-semibold text-glacier-900">Produtos</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-glacier-100">
        <table className="w-full text-left text-sm">
          <thead className="bg-glacier-50 spec-label">
            <tr>
              <th className="p-3">Nome</th>
              <th className="p-3">Preço</th>
              <th className="p-3">Estoque</th>
              <th className="p-3">Ativo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-glacier-100">
            {produtos.map((p) => (
              <tr key={p.id}>
                <td className="p-3">{p.nome}</td>
                <td className="p-3 font-mono">{formatarPreco(p.precoCent)}</td>
                <td className="p-3">{p.estoque}</td>
                <td className="p-3">{p.ativo ? "Sim" : "Não"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-steel">
        Para editar produtos, use o Prisma Studio (<code>npm run db:studio</code>) até você decidir
        adicionar um formulário de edição aqui.
      </p>
    </section>
  );
}
