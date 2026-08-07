import { NextRequest, NextResponse } from "next/server";
import { limitarTaxa, obterIpCliente } from "@/lib/rate-limit";

const CEP_BASE = "01203001"; // ponto de referência: R. Conselheiro Nébias, 219
const RAIO_MAXIMO_KM = 5;

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number) {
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

async function buscarCoordenadas(cepLimpo: string) {
  const res = await fetch(`https://brasilapi.com.br/api/cep/v2/${cepLimpo}`);
  if (!res.ok) return null;
  const data = await res.json();
  const lat = data?.location?.coordinates?.latitude;
  const lng = data?.location?.coordinates?.longitude;
  if (!lat || !lng) return null;
  return { lat: Number(lat), lng: Number(lng) };
}

// Cacheia a coordenada da loja em memória entre requisições "quentes" da
// função serverless, pra não ficar buscando o mesmo CEP-base toda hora.
let coordenadaBaseCache: { lat: number; lng: number } | null = null;

export async function GET(req: NextRequest) {
  // Mesmo padrão de proteção do /api/checkout, contra abuso/spam de requisições.
  const ip = obterIpCliente(req.headers);
  const { permitido } = limitarTaxa(`cep:${ip}`, 20, 10 * 60 * 1000);
  if (!permitido) {
    return NextResponse.json(
      { erro: "Muitas tentativas. Aguarde alguns minutos e tente novamente." },
      { status: 429 }
    );
  }

  const cepBruto = req.nextUrl.searchParams.get("cep") || "";
  const cepLimpo = cepBruto.replace(/\D/g, "");
  if (cepLimpo.length !== 8) {
    return NextResponse.json({ erro: "CEP inválido." }, { status: 400 });
  }

  try {
    if (!coordenadaBaseCache) {
      coordenadaBaseCache = await buscarCoordenadas(CEP_BASE);
    }
    const coordenadaCliente = await buscarCoordenadas(cepLimpo);

    if (!coordenadaBaseCache || !coordenadaCliente) {
      // Não deu pra verificar (CEP sem coordenadas na base, API fora do ar etc).
      // Não bloqueamos o cliente por causa de uma falha externa.
      return NextResponse.json({ verificado: false, dentroDaArea: true });
    }

    const distanciaKm = haversineKm(
      coordenadaBaseCache.lat,
      coordenadaBaseCache.lng,
      coordenadaCliente.lat,
      coordenadaCliente.lng
    );

    return NextResponse.json({
      verificado: true,
      distanciaKm: Math.round(distanciaKm * 10) / 10,
      dentroDaArea: distanciaKm <= RAIO_MAXIMO_KM,
    });
  } catch (erro) {
    console.error("Erro ao verificar distância do CEP:", erro);
    return NextResponse.json({ verificado: false, dentroDaArea: true });
  }
}
