export const CEP_ORIGEM = "01203-001";
export const RAIO_ENTREGA_KM = 5;

/** Distância em km entre dois pontos (fórmula de Haversine). */
export function distanciaKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // raio médio da Terra em km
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

/**
 * Busca latitude/longitude de um CEP usando a AwesomeAPI (gratuita, sem
 * chave de API, feita especificamente para CEPs brasileiros).
 */
export async function geocodificarCep(
  cep: string
): Promise<{ lat: number; lon: number } | null> {
  const cepLimpo = cep.replace(/\D/g, "");
  if (cepLimpo.length !== 8) return null;

  const res = await fetch(`https://cep.awesomeapi.com.br/json/${cepLimpo}`);
  if (!res.ok) return null;

  const data = (await res.json()) as { lat?: string; lng?: string };
  if (!data.lat || !data.lng) return null;

  return { lat: parseFloat(data.lat), lon: parseFloat(data.lng) };
}
