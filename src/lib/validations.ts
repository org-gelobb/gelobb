import { z } from "zod";

// Toda entrada vinda do usuário (formulários, API) passa por aqui antes de
// tocar no banco de dados. Isso bloqueia dados malformados ou maliciosos.

export const itemCarrinhoSchema = z.object({
  produtoId: z.string().min(1),
  quantidade: z.number().int().positive().max(500),
});

export const checkoutSchema = z.object({
  clienteNome: z.string().trim().min(2).max(120),
  clienteEmail: z.string().trim().email().max(160),
  clienteTelefone: z.string().trim().min(8).max(20),
  endereco: z.string().trim().min(3).max(160),
  numero: z.string().trim().min(1).max(20),
  complemento: z.string().trim().max(120).optional().nullable(),
  bairro: z.string().trim().min(2).max(120),
  cidade: z.string().trim().min(2).max(120),
  estado: z.string().trim().length(2),
  cep: z
    .string()
    .trim()
    .regex(/^\d{5}-?\d{3}$/, "CEP inválido"),
  itens: z.array(itemCarrinhoSchema).min(1).max(50),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  senha: z.string().min(8).max(200),
});

export const produtoAdminSchema = z.object({
  nome: z.string().trim().min(2).max(160),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "Use apenas letras minúsculas, números e hífens"),
  descricao: z.string().trim().min(10).max(2000),
  precoCent: z.number().int().positive(),
  unidade: z.string().trim().min(2).max(40),
  estoque: z.number().int().min(0),
  ativo: z.boolean().optional(),
  imagemUrl: z.string().trim().url().max(500).optional().nullable(),
});
