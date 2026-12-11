// Busca as avaliações do Gelo B&B direto do Google, pela Places API (New).
// Precisa da variável de ambiente GOOGLE_PLACES_API_KEY (veja o README).
// O Google entrega no máximo 5 avaliações por consulta. O resultado fica em
// cache por 1 dia, para não gastar a cota da API a cada visita.
// Sem a chave, ou se o Google falhar, a função devolve null e o site
// mostra só o botão "Ver avaliações no Google".

export type Avaliacao = {
  nome: string;
  fotoUrl?: string;
  perfilUrl?: string;
  estrelas: number;
  texto: string;
  quando: string;
};

export type ResumoAvaliacoes = {
  nota: number;
  total: number;
  linkGoogle?: string;
  avaliacoes: Avaliacao[];
};

const BUSCA_PADRAO = "Gelo B&B, R. Conselheiro Nébias, 219 - Campos Elíseos, São Paulo - SP";

type ReviewGoogle = {
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  relativePublishTimeDescription?: string;
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
};

type PlaceGoogle = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: ReviewGoogle[];
};

const CAMPOS = "rating,userRatingCount,googleMapsUri,reviews";

async function buscarLugar(chave: string): Promise<PlaceGoogle | null> {
  const placeId = process.env.GOOGLE_PLACE_ID;
  const opcoesCache = { next: { revalidate: 60 * 60 * 24 } };

  if (placeId) {
    const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=pt-BR`, {
      headers: { "X-Goog-Api-Key": chave, "X-Goog-FieldMask": CAMPOS },
      ...opcoesCache,
    });
    if (!r.ok) return null;
    return (await r.json()) as PlaceGoogle;
  }

  // Sem o ID do lugar, procura pelo nome e endereço.
  const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": chave,
      "X-Goog-FieldMask": CAMPOS.split(",").map((c) => `places.${c}`).join(","),
    },
    body: JSON.stringify({ textQuery: process.env.GOOGLE_PLACE_BUSCA || BUSCA_PADRAO, languageCode: "pt-BR", pageSize: 1 }),
    ...opcoesCache,
  });
  if (!r.ok) return null;
  const dados = (await r.json()) as { places?: PlaceGoogle[] };
  return dados.places?.[0] ?? null;
}

export async function obterAvaliacoesGoogle(): Promise<ResumoAvaliacoes | null> {
  const chave = process.env.GOOGLE_PLACES_API_KEY;
  if (!chave) return null;

  try {
    const lugar = await buscarLugar(chave);
    if (!lugar) return null;

    const avaliacoes = (lugar.reviews ?? [])
      .map((rv) => ({
        nome: rv.authorAttribution?.displayName ?? "Cliente do Google",
        fotoUrl: rv.authorAttribution?.photoUri,
        perfilUrl: rv.authorAttribution?.uri,
        estrelas: Math.round(rv.rating ?? 0),
        texto: (rv.text?.text ?? rv.originalText?.text ?? "").trim(),
        quando: rv.relativePublishTimeDescription ?? "",
      }))
      // Mostra só avaliações com texto e nota boa, das melhores para as piores.
      .filter((a) => a.texto && a.estrelas >= 4)
      .sort((a, b) => b.estrelas - a.estrelas)
      .slice(0, 3);

    return {
      nota: lugar.rating ?? 0,
      total: lugar.userRatingCount ?? 0,
      linkGoogle: lugar.googleMapsUri,
      avaliacoes,
    };
  } catch {
    return null;
  }
}
