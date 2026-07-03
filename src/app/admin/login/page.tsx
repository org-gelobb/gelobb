"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro(null);
    setCarregando(true);
    const form = new FormData(e.currentTarget);

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), senha: form.get("senha") }),
    });

    if (res.ok) {
      router.push("/admin/dashboard");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setErro(data.erro || "Não foi possível entrar.");
      setCarregando(false);
    }
  }

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-sm items-center px-6">
      <div className="w-full">
        <h1 className="font-display text-2xl font-bold text-glacier-900">Painel administrativo</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm">
            <span>E-mail</span>
            <input
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-lg border border-glacier-100 px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            <span>Senha</span>
            <input
              name="senha"
              type="password"
              required
              className="mt-1 w-full rounded-lg border border-glacier-100 px-3 py-2"
            />
          </label>
          {erro && <p className="text-sm text-red-600">{erro}</p>}
          <button
            type="submit"
            disabled={carregando}
            className="w-full rounded-full bg-glacier-900 py-3 font-medium text-white hover:bg-glacier-500 disabled:opacity-60"
          >
            {carregando ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </section>
  );
}
