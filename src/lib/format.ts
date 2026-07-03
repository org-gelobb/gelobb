export function formatarPreco(cent: number): string {
  return (cent / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
