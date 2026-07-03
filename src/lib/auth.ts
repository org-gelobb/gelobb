import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE_NAME = "gelo_admin_session";
const SESSION_DURATION = 60 * 60 * 8; // 8 horas

function getSecretKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error(
      "AUTH_SECRET não configurado ou muito curto. Defina uma string aleatória longa nas variáveis de ambiente."
    );
  }
  return new TextEncoder().encode(secret);
}

// Cria um token assinado (JWT) - não pode ser forjado sem conhecer o AUTH_SECRET.
export async function criarSessao(adminId: string, email: string) {
  const token = await new SignJWT({ sub: adminId, email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION}s`)
    .sign(getSecretKey());

  cookies().set(COOKIE_NAME, token, {
    httpOnly: true, // JavaScript no navegador não consegue ler o cookie (protege contra XSS)
    secure: process.env.NODE_ENV === "production", // só envia via HTTPS em produção
    sameSite: "lax", // ajuda a mitigar CSRF
    path: "/",
    maxAge: SESSION_DURATION,
  });
}

export async function obterSessao() {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload as { sub: string; email: string };
  } catch {
    return null; // token inválido, expirado ou adulterado
  }
}

export function encerrarSessao() {
  cookies().delete(COOKIE_NAME);
}
