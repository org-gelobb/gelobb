"use client";

import { forwardRef, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCarrinho } from "@/components/CartContext";
import { formatarPreco } from "@/lib/format";

const OPCOES_PAGAMENTO = ["Pix", "Cartão", "Dinheiro"] as const;

export default function CheckoutPage() {
  const { itens, totalCent, limpar } = useCarrinho();
  const router = useRouter();
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [buscandoCep, setBuscandoCep] = useState(false);
  const [erroCep, setErroCep] = useState<string | null>(null);
  const [foraDaArea, setForaDaArea] = useState(false);
  const [verificandoArea, setVerificandoArea] = useState(false);

  const enderecoRef = useRef<HTMLInputElement>(null);
  const numeroRef = useRef<HTMLInputElement>(null);
  const bairroRef = useRef<HTMLInputElement>(null);
  const cidadeRef = useRef<HTMLInputElement>(null);
  const estadoRef = useRef<HTMLInputElement>(null);

  const numeroWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const linkWhatsappForaArea = numeroWhatsapp
    ? `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(
        "Olá! Digitei meu CEP no checkout e ele apareceu fora da área de entrega. Podemos combinar a entrega por aqui?"
      )}`
    : null;

  async function verificarAreaDeEntrega(cepLimpo: string) {
    setVerificandoArea(true);
    try {
      const res = await fetch(`/api/cep?cep=${cepLimpo}`);
      if (!res.ok) {
        setForaDaArea(false);
        return;
      }
      const data = await res.json();
      setForaDaArea(data.verificado ? !data.dentroDaArea : false);
    } catch {
      setForaDaArea(false);
    } finally {
      setVerificandoArea(false);
    }
  }

  async function buscarCep(cepDigitado: string) {
    const cepLimpo = cepDigitado.replace(/\D/g, "");
    if (cepLimpo.length !== 8) return;
    setErroCep(null);
    setForaDaArea(false);
    setBuscandoCep(true);
    try {
      const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await res.json();
      if (data.erro) {
        setErroCep("CEP não encontrado. Preencha o endereço manualmente.");
        return;
      }
      if (enderecoRef.current) enderecoRef.current.value = data.logradouro || "";
      if (bairroRef.current) bairroRef.current.value = data.bairro || "";
      if (cidadeRef.current) cidadeRef.current.value = data.localidade || "";
      if (estadoRef.current) estadoRef.current.value = data.uf || "";
      numeroRef.current?.focus();
    } catch {
      setErroCep("Não foi possível buscar o CEP agora. Preencha manualmente.");
    } finally {
      setBuscandoCep(false);
    }
    // roda em paralelo, não trava o preenchimento do endereço
    verificarAreaDeEntrega(cepLimpo);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (foraDaArea) {
      setErro("Endereço fora de nossa área de entregas.");
      return;
    }
    setErro(null);
    setCarregando(true);

    const form = new FormData(e.currentTarget);
    const formaPagamento = form.get("formaPagamento");

    // Esses campos vão para a API e definem o pedido salvo no banco.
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

      // Guarda endereço + forma de pagamento só no navegador do cliente,
      // para montar a mensagem do WhatsApp na página de confirmação.
      try {
        sessionStorage.setItem(
          `endereco-pedido-${data.pedidoId}`,
          JSON.stringify({ ...dadosEndereco, formaPagamento })
        );
      } catch {
        // se o navegador bloquear sessionStorage, seguimos sem esses dados na mensagem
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
        Não há pagamento online neste site. Depois de enviar o pedido, você combina o pagamento
        diretamente com a gente pelo WhatsApp ou e-mail.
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

        <div className="sm:col-span-2">
          <Campo
            label="CEP"
            name="cep"
            required
            placeholder="00000-000"
            onBlur={(e) => buscarCep(e.target.value)}
          />
          {buscandoCep && <p className="mt-1 text-xs text-steel">Buscando endereço...</p>}
          {erroCep && <p className="mt-1 text-xs text-red-600">{erroCep}</p>}
          {verificandoArea && (
            <p className="mt-1 text-xs text-steel">Verificando área de entrega...</p>
          )}
          {foraDaArea && (
            <div className="mt-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <p className="font-medium">
                Endereço fora de nossa área de entregas. Entre em contato conosco.
              </p>
              {linkWhatsappForaArea && (
                
                  <a href={linkWhatsappForaArea}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block rounded-full bg-red-600 px-5 py-2 font-medium text-white hover:bg-red-700"
                >
                  Falar no WhatsApp
                </a>
              )}
            </div>
          )}
        </div>

        <Campo ref={enderecoRef} label="Endereço" name="endereco" required className="sm:col-span-2" />
        <Campo ref={numeroRef} label="Número" name="numero" required />
        <Campo label="Complemento" name="complemento" />
        <Campo ref={bairroRef} label="Bairro" name="bairro" required />
        <Campo ref={cidadeRef} label="Cidade" name="cidade" required />
        <Campo ref={estadoRef} label="Estado (UF)" name="estado" required maxLength={2} placeholder="SP" />

        <div className="sm:col-span-2">
          <p className="text-sm text-frost">Forma de pagamento</p>
          <div className="mt-2 flex flex-wrap gap-3">
            {OPCOES_PAGAMENTO.map((opcao) => (
              <label
                key={opcao}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-glacier-100 px-4 py-2 text-sm has-[:checked]:border-glacier-900 has-[:checked]:bg-glacier-900 has-[:checked]:text-white"
              >
                <input
                  type="radio"
                  name="formaPagamento"
                  value={opcao}
                  required
                  className="sr-only"
                />
                {opcao}
              </label>
            ))}
          </div>
        </div>

        {erro && <p className="sm:col-span-2 text-sm text-red-600">{erro}</p>}

        <button
          type="submit"
          disabled={carregando || foraDaArea}
          className="sm:col-span-2 mt-2 rounded-full bg-glacier-900 py-4 font-medium text-white hover:bg-glacier-500 disabled:opacity-60"
        >
          {carregando ? "Enviando pedido..." : "Enviar pedido"}
        </button>
      </form>
    </section>
  );
}

type CampoProps = {
  label: string;
  className?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "className">;

const Campo = forwardRef<HTMLInputElement, CampoProps>(function Campo(
  { label, className, ...rest },
  ref
) {
  return (
    <label className={`block text-sm ${className || ""}`}>
      <span className="text-frost">{label}</span>
      <input
        ref={ref}
        {...rest}
        className="mt-1 w-full rounded-lg border border-glacier-100 px-3 py-2 focus:border-glacier-500"
      />
    </label>
  );
});
