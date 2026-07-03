"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function sair() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      onClick={sair}
      className="rounded-full border border-glacier-900 px-4 py-2 text-sm font-medium text-glacier-900 hover:bg-glacier-100"
    >
      Sair
    </button>
  );
}
