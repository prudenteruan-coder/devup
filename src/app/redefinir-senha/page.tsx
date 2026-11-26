"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Lock } from "lucide-react";
import { DevUpLogo } from "@/components/brand/DevUpLogo";

function ResetForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!token) {
      setError("Link inválido. Solicite uma nova recuperação de senha.");
      return;
    }
    if (password.length < 8) {
      setError("A nova senha precisa ter pelo menos 8 caracteres.");
      return;
    }
    if (password !== confirm) {
      setError("As senhas não coincidem.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Não foi possível redefinir a senha.");
      } else {
        setSuccess(data.message);
      }
    } catch {
      setError("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <p className="mt-3 text-sm font-semibold text-emerald-900">{success}</p>
        <Link
          href="/entrar"
          className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-[#087CFF] px-5 py-3 text-sm font-bold text-white"
        >
          Ir para o login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
          Nova senha *
        </label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            id="password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 8 caracteres"
            className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] py-2.5 pl-10 pr-4 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label htmlFor="confirm" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
          Confirmar nova senha *
        </label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            id="confirm"
            type="password"
            required
            minLength={8}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Repita a nova senha"
            className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] py-2.5 pl-10 pr-4 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
          />
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
      >
        {loading ? "Salvando..." : "Salvar nova senha"}
      </button>
    </form>
  );
}

export default function RedefinirSenhaPage() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-gradient-to-br from-[#06143B] via-[#092058] to-[#07151D] px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link href="/">
            <DevUpLogo variant="light" size="lg" />
          </Link>
        </div>
        <div className="rounded-3xl bg-white p-7 shadow-2xl sm:p-8">
          <h1 className="text-2xl font-extrabold text-[#06143B]">Definir nova senha</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Escolha uma nova senha segura para acessar sua conta Dev Up.
          </p>
          <Suspense fallback={<div className="mt-6 text-sm text-slate-500">Carregando...</div>}>
            <ResetForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

