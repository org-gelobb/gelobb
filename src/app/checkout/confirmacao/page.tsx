"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { formatarPreco } from "@/lib/format";

type ItemResumo = { nome: string; quantidade: number; precoUnitCent: number };
type Pedido = { id: string; totalCent: number; itens: ItemResumo[] };
type EnderecoLocal = {
  clienteNome?: string;
  endereco?: string;
  numero?: string;
  complemento?: string | null;
  bairro?: string;
  cidade?: string;
  estado?: string;
  cep?: string;
  formaPagamento?: string;
};

export default function ConfirmacaoPage() {
  return (
    <Suspense fallback={null}>
      <ConfirmacaoConteudo />
    </Suspense>
  );
}

function ConfirmacaoConteudo() {
  const searchParams = useSearchParams();
  const pedidoId = searchParams.get("pedido");
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [endereco, setEndereco] = useState<EnderecoLocal | null>(null);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    if (!pedidoId) return;
    fetch(`/api/pedidos/${pedidoId}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setPedido)
      .catch(() => setErro(true));

    try {
      const salvo = sessionStorage.getItem(`endereco-pedido-${pedidoId}`);
      if (salvo) setEndereco(JSON.parse(salvo));
    } catch {
      // sem dados locais disponíveis, a mensagem segue sem esse trecho
    }
  }, [pedidoId]);

  if (!pedidoId || erro) {
    return (
      <section className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-glacier-900">Pedido não encontrado</h1>
        <p className="mt-2 text-steel">Verifique o link ou volte para a loja.</p>
        <Link href="/produtos" className="mt-6 inline-block text-glacier-500 hover:underline">
          Voltar aos produtos
        </Link>
      </section>
    );
  }

  // wa.me só aceita dígitos: código do país + DDD + número, sem "+", espaços,
  // traços ou parênteses. Se a env var vier com qualquer um desses caracteres
  // (ex: "+55 (11) 98765-4321"), o link quebra e o WhatsApp mostra 404.
  // Aqui removemos tudo que não for dígito antes de montar o link.
  const numeroWhatsappBruto = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const numeroWhatsapp = numeroWhatsappBruto
    ? numeroWhatsappBruto.replace(/\D/g, "")
    : undefined;

  const linhaEndereco = endereco
    ? `${endereco.endereco}, ${endereco.numero}${
        endereco.complemento ? ` - ${endereco.complemento}` : ""
      } - ${endereco.bairro}, ${endereco.cidade}/${endereco.estado} - CEP ${endereco.cep}`
    : null;

  const linhaItens = pedido
    ? pedido.itens.map((i) => `${i.quantidade}x ${i.nome}`).join(", \n") + "."
    : "";

  const mensagem = pedido
    ? [
        `Olá! Acabei de fazer o pedido #${pedido.id.slice(-6).toUpperCase()} no site:`,
        linhaItens,
        " __________________ ",
        "",
        `Total: ${formatarPreco(pedido.totalCent)}`,
        `Forma de pagamento: ${endereco?.formaPagamento || "(a combinar)"}`,
        "__________________",
        "Endereço de entrega: ",
        linhaEndereco || "(a combinar)",
      ].join("\n")
    : "";

  const linkWhatsapp = numeroWhatsapp
    ? `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagem)}`
    : null;

  return (
    <section className="mx-auto max-w-xl px-6 py-20 text-center">
      <p className="spec-label text-glacier-500">Pedido recebido</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-glacier-900"> Escolha um canal de comunicação para concluir seu pedido. </h1>
      <p className="mt-4 text-steel">
        Este site ainda não processa pagamento online. Envie a mensagem abaixo para a gente
        combinar o pagamento e a entrega.
      </p>
      {pedido && (
        <div className="mt-8 rounded-2xl border border-glacier-100 p-5 text-left">
          <p className="spec-label">Pedido #{pedido.id.slice(-6).toUpperCase()}</p>
          {pedido.itens.map((i, idx) => (
            <div key={idx} className="flex justify-between py-1 text-sm">
              <span>{i.quantidade}x {i.nome}</span>
              <span className="font-mono">{formatarPreco(i.precoUnitCent * i.quantidade)}</span>
            </div>
          ))}
          <div className="mt-3 flex justify-between border-t border-glacier-100 pt-3 font-medium">
            <span>Total</span>
            <span className="font-mono">{formatarPreco(pedido.totalCent)}</span>
          </div>
          {endereco?.formaPagamento && (
            <div className="mt-3 border-t border-glacier-100 pt-3 text-sm">
              <span className="spec-label">Pagamento</span>
              <p className="mt-1 text-steel">{endereco.formaPagamento}</p>
            </div>
          )}
          {linhaEndereco && (
            <div className="mt-3 border-t border-glacier-100 pt-3 text-sm text-steel">
              <span className="spec-label">Entrega</span>
              <p className="mt-1">{linhaEndereco}</p>
            </div>
          )}
        </div>
      )}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        {linkWhatsapp && (
          <a
            href={linkWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-glacier-900 px-6 py-3 font-medium text-white hover:bg-glacier-500"
          >
            Enviar pelo WhatsApp
          </a>
        )}
        <Link
          href="/contato"
          className="rounded-full border border-glacier-900 px-6 py-3 font-medium text-glacier-900 hover:bg-glacier-100"
        >
          Ver outros contatos
        </Link>
      </div>
    </section>
  );
}
