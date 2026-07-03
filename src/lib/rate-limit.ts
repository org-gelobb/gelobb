// Limitador de taxa simples, em memória, para reduzir tentativas de força bruta
// no login do admin e abuso do checkout.
//
// ATENÇÃO: como fica em memória, ele reseta se o servidor reiniciar e não é
// compartilhado entre múltiplas instâncias (comum em produção na Vercel).
// Para um site com tráfego real, troque por um serviço como o Upstash Redis
// (tem plano gratuito e integra fácil com a Vercel: https://upstash.com).

type Registro = { tentativas: number; resetEm: number };
const memoria = new Map<string, Registro>();

export function limitarTaxa(
  chave: string,
  maxTentativas: number,
  janelaMs: number
): { permitido: boolean; restantes: number } {
  const agora = Date.now();
  const registro = memoria.get(chave);

  if (!registro || agora > registro.resetEm) {
    memoria.set(chave, { tentativas: 1, resetEm: agora + janelaMs });
    return { permitido: true, restantes: maxTentativas - 1 };
  }

  if (registro.tentativas >= maxTentativas) {
    return { permitido: false, restantes: 0 };
  }

  registro.tentativas += 1;
  return { permitido: true, restantes: maxTentativas - registro.tentativas };
}

// Extrai um identificador razoável do cliente a partir do request.
export function obterIpCliente(headers: Headers): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    headers.get("x-real-ip") ||
    "desconhecido"
  );
}
