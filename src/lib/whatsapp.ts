// Ajuste para o número real do WhatsApp da loja: DDI 55 + DDD + número,
// só dígitos (ex: 5511987654321).
export const WHATSAPP_NUMERO = "5511947253161";

export function montarLinkWhatsApp(mensagem: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}
