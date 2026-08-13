"use client";

import { forwardRef, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCarrinho } from "@/components/CartContext";
import { formatarPreco } from "@/lib/format";

const OPCOES_PAGAMENTO = ["Pix", "Cartão", "Dinheiro"] as const;

// Coordenadas da base (R. Conselheiro Nébias, 219 - Campos Elíseos, São Paulo/SP)
const ORIGEM_LAT = -23.5349;
const ORIGEM_LON = -46.6462;
const RAIO_MAXIMO_KM = 5;
const NUMERO_WHATSAPP_AREA = "5511965448554";

// Fórmula de Haversine: calcula a distância em km entre duas coordenadas geográficas
function calcularDistanciaKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

async function geocodificarEndereco(rua: string, cidade: string, uf: string) {
  try {
    const params = new URLSearchParams({
      format: "json",
      street: rua,
      city: cidade,
      state: uf,
      country: "Brazil",
      limit: "1",
    });
    const res = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
    }
    return null;
  } catch {
    return null;
  }
}

export default function CheckoutPage() {
  const { itens, totalCent, limpar } = useCarrinho();
  const router = useRouter();
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [buscandoCep, setBuscandoCep] = useState(false);
  const [erroCep, setErroCep] = useState<string | null>(null);
  const [foraDaArea, setForaDaArea] = useState(false);
  const [distanciaKm, setDistanciaKm] = useState<number | null>(null);

  const enderecoRef = useRef<HTMLInputElement>(null);
  const numeroRef = useRef<HTMLInputElement>(null);
  const bairroRef = useRef<HTMLInputElement>(null);
  const cidadeRef = useRef<HTMLInputElement>(null);
  const estadoRef = useRef<HTMLInputElement>(null);
  const cepRef = useRef<HTMLInputElement>(null);

  async function buscarCep(cepDigitado: string) {
    const cepLimpo = cepDigitado.replace(/\D/g, "");
    if (cepLimpo.length !== 8) return;

    setErroCep(null);
    setForaDaArea(false);
    setDistanciaKm(null);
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

      // Verifica a distância até a nossa base, para avisar se estiver fora
      // do raio de entrega. Isso não bloqueia o envio do pedido - só avisa.
      if (data.logradouro && data.localidade && data.uf) {
        const coordenadas = await geocodificarEndereco(data.logradouro, data.localidade, data.uf);
        if (coordenadas) {
          const distancia = calcularDistanciaKm(
            ORIGEM_LAT,
            ORIGEM_LON,
            coordenadas.lat,
            coordenadas.lon
          );
          setDistanciaKm(distancia);
          if (distancia > RAIO_MAXIMO_KM) {
            setForaDaArea(true);
          }
        }
      }
    } catch {
      setErroCep("Não foi possível buscar o CEP agora. Preencha manualmente.");
    } finally {
      setBuscandoCep(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (foraDaArea) {
      setErro("Não é possível finalizar pedidos fora da nossa área de entrega. Fale com a gente pelo WhatsApp.");
      return;
    }

    setErro(null);
    setCarregando(true);

    const form = new FormData(e.currentTarget);
    const formaPagamento = form.get("formaPagamento");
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
            ref={cepRef}
            label="CEP"
            name="cep"
            required
            placeholder="00000-000"
            onBlur={(e) => buscarCep(e.target.value)}
            onChange={(e) => {
              const digitos = e.target.value.replace(/\D/g, "");
              if (digitos.length === 8) buscarCep(e.target.value);
            }}
            onAnimationStart={(e) => {
              // Detecta quando o navegador faz autofill no campo (o valor
              // "aparece" sem disparar as digitações normais em alguns
              // navegadores, então usamos esse truque de animação via CSS).
              if (e.animationName === "onAutoFillStart" && cepRef.current) {
                buscarCep(cepRef.current.value);
              }
            }}
          />
          {buscandoCep && <p className="mt-1 text-xs text-steel">Verificando endereço e área de entrega...</p>}
          {erroCep && <p className="mt-1 text-xs text-red-600">{erroCep}</p>}
        </div>

        {foraDaArea && (
          <div className="sm:col-span-2 rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-medium text-amber-900">
              Endereço fora de nossa área de entrega
              {distanciaKm && ` (aprox. ${distanciaKm.toFixed(1)}km da nossa base)`}.
            </p>
            <p className="mt-1 text-sm text-amber-800">
              Não é possível finalizar o pedido para esse endereço pelo site. Fale com a gente
              pelo WhatsApp para avaliarmos sua entrega.
            </p>
            <a
              href={`https://wa.me/${NUMERO_WHATSAPP_AREA}?text=${encodeURIComponent(
                "Olá! Meu endereço parece estar fora da área de entrega do site, gostaria de confirmar se conseguem atender."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block rounded-full bg-glacier-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-glacier-500"
            >
              Falar no WhatsApp
            </a>
          </div>
        )}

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
                <input type="radio" name="formaPagamento" value={opcao} required className="sr-only" />
                {opcao}
              </label>
            ))}
          </div>
        </div>

        {erro && <p className="sm:col-span-2 text-sm text-red-600">{erro}</p>}

        <button
          type="submit"
          disabled={carregando || foraDaArea}
          className="sm:col-span-2 mt-2 rounded-full bg-glacier-900 py-4 font-medium text-white hover:bg-glacier-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {foraDaArea
            ? "Fora da área de entrega"
            : carregando
              ? "Enviando pedido..."
              : "Enviar pedido"}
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
