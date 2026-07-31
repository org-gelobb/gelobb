"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCarrinho } from "@/components/CartContext";
import { formatarPreco } from "@/lib/format";

export default function CheckoutPage() {
  const { itens, totalCent, limpar } = useCarrinho();
  const router = useRouter();
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro(null);
    setCarregando(true);

    const form = new FormData(e.currentTarget);
    const dadosEndereco = {
      clienteNome: form.get("clienteNome"),
      clienteEmail: form.get("clienteEmail"),
      clienteTelefone: form.get("clienteTelefone"),
      endereco: form.get("endereco"),
      numero: form.get("numero"),
      complemento: form.get("complemento") || null,
      bairro: form.get("bairro"),
      cidade: form.get("cidade"),
      estado: form.get("estado"),
      cep: form.get("cep"),
    };
    const payload = {
      ...dadosEndereco,
      itens: itens.map((i) => ({ produtoId: i.produtoId, quantidade: i.quantidade })),
    };

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setErro(data.erro || "Não foi possível enviar o pedido. Tente novamente.");
        setCarregando(false);
        return;
      }

      // Guarda o endereço só no navegador do cliente, para a página de
      // confirmação montar a mensagem do WhatsApp. Não é enviado ao servidor
      // nem fica acessível por quem apenas tem o link do pedido.
      try {
        sessionStorage.setItem(
          `endereco-pedido-${data.pedidoId}`,
          JSON.stringify(dadosEndereco)
        );
      } catch {
        // se o navegador bloquear sessionStorage, seguimos sem o endereço na mensagem
      }

      limpar();
      router.push(`/checkout/confirmacao?pedido=${data.pedidoId}`);
    } catch {
      setErro("Falha de conexão. Verifique sua internet e tente novamente.");
      setCarregando(false);
    }
  }

  if (itens.length === 0) {
    return (
      <section className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-glacier-900">Seu carrinho está vazio</h1>
        <p className="mt-2 text-steel">Volte aos produtos para adicionar itens antes do check-in.</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-3xl font-bold text-glacier-900">Finalizar pedido</h1>
      <p className="mt-2 text-sm text-steel">
        Não há pagamento online neste site. Depois de enviar o pedido, você combina a forma de
        pagamento diretamente com a gente pelo WhatsApp ou e-mail.
      </p>

      <div className="mt-6 rounded-2xl border border-glacier-100 p-5">
        {itens.map((i) => (
          <div key={i.produtoId} className="flex justify-between py-1 text-sm">
            <span>{i.quantidade}x {i.nome}</span>
            <span className="font-mono">{formatarPreco(i.precoCent * i.quantidade)}</span>
          </div>
        ))}
        <div className="mt-3 flex justify-between border-t border-glacier-100 pt-3 font-medium">
          <span>Total estimado</span>
          <span className="font-mono">{formatarPreco(totalCent)}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
        <Campo label="Nome completo" name="clienteNome" required className="sm:col-span-2" />
        <Campo label="E-mail" name="clienteEmail" type="email" required />
        <Campo label="Telefone / WhatsApp" name="clienteTelefone" required />
        <Campo label="Endereço" name="endereco" required className="sm:col-span-2" />
        <Campo label="Número" name="numero" required />
        <Campo label="Complemento" name="complemento" />
        <Campo label="Bairro" name="bairro" required />
        <Campo label="Cidade" name="cidade" required />
        <Campo label="Estado (UF)" name="estado" required maxLength={2} placeholder="SP" />
        <Campo label="CEP" name="cep" required placeholder="00000-000" />

        {erro && <p className="sm:col-span-2 text-sm text-red-600">{erro}</p>}

        <button
          type="submit"
          disabled={carregando}
          className="sm:col-span-2 mt-2 rounded-full bg-glacier-900 py-4 font-medium text-white hover:bg-glacier-500 disabled:opacity-60"
        >
          {carregando ? "Enviando pedido..." : "Enviar pedido"}
        </button>
      </form>
    </section>
  );
}

function Campo({
  label,
  name,
  type = "text",
  required,
  className,
  ...rest
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  className?: string;
  [key: string]: unknown;
}) {
  return (
    <label className={`block text-sm ${className || ""}`}>
      <span className="text-frost">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        {...rest}
        className="mt-1 w-full rounded-lg border border-glacier-100 px-3 py-2 focus:border-glacier-500"
      />
    </label>
  );
}
