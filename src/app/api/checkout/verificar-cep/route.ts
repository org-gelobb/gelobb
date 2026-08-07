import { NextRequest, NextResponse } from "next/server";
import {
  CEP_ORIGEM,
  RAIO_ENTREGA_KM,
  distanciaKm,
  geocodificarCep,
} from "@/lib/geo";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ erro: "Corpo da requisição inválido." }, { status: 400 });
  }

  const cep = (body as { cep?: string })?.cep;
  if (!cep || cep.replace(/\D/g, "").length !== 8) {
    return NextResponse.json({ erro: "CEP inválido." }, { status: 400 });
  }

  try {
    const [origem, destino] = await Promise.all([
      geocodificarCep(CEP_ORIGEM),
      geocodificarCep(cep),
    ]);

    if (!origem || !destino) {
      // Não conseguimos geocodificar: não bloqueamos o cliente, apenas
      // avisamos que não foi possível confirmar a área automaticamente.
      return NextResponse.json({ confirmado: false, dentroArea: null, distanciaKm: null });
    }

    const distancia = distanciaKm(origem.lat, origem.lon, destino.lat, destino.lon);

    return NextResponse.json({
      confirmado: true,
      dentroArea: distancia <= RAIO_ENTREGA_KM,
      distanciaKm: Math.round(distancia * 10) / 10,
    });
  } catch (erro) {
    console.error("Erro ao verificar CEP:", erro);
    return NextResponse.json({ confirmado: false, dentroArea: null, distanciaKm: null });
  }
}
