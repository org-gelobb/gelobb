// Coordenadas aproximadas do CEP de referência (01203-001, Rua Conselheiro
// Nébias, Campos Elíseos, São Paulo - SP). Se a origem/loja mudar de
// endereço, atualize aqui.
export const CEP_ORIGEM = "01203-001";
export const COORDENADAS_ORIGEM = { lat: -23.5336, lon: -46.6459 };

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
 * Geocodifica um CEP brasileiro usando o Nominatim (OpenStreetMap).
 * Retorna null se não encontrar coordenadas para o CEP.
 */
export async function geocodificarCep(
  cep: string
): Promise<{ lat: number; lon: number } | null> {
  const cepLimpo = cep.replace(/\D/g, "");
  const url = `https://nominatim.openstreetmap.org/search?postalcode=${cepLimpo}&country=Brazil&format=json&limit=1`;

  const res = await fetch(url, {
    headers: {
      // Política de uso do Nominatim exige identificar o app nas requisições.
      "User-Agent": "gelo-bb-checkout (contato@gelobb.com.br)",
    },
  });
  if (!res.ok) return null;

  const data = (await res.json()) as { lat: string; lon: string }[];
  if (!data.length) return null;

  return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
}
