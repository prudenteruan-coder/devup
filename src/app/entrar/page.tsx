"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { DevUpLogo } from "@/components/brand/DevUpLogo";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Não foi possível entrar.");
        return;
      }
      router.push(nextPath.startsWith("/") ? nextPath : "/dashboard");
      router.refresh();
    } catch {
      setError("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
          E-mail
        </label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seuemail@exemplo.com"
            className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] py-2.5 pl-10 pr-4 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="password" className="block text-xs font-semibold text-[#06143B]">
            Senha
          </label>
          <Link
            href="/recuperar-senha"
            className="text-xs font-semibold text-[#087CFF] hover:underline"
          >
            Esqueci minha senha
          </Link>
        </div>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Digite sua senha"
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
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#087CFF]/25 transition hover:opacity-95 disabled:opacity-60"
      >
        {loading ? "Entrando..." : "Entrar na minha conta"}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}

export default function EntrarPage() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-gradient-to-br from-[#06143B] via-[#092058] to-[#07151D] px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link href="/">
            <DevUpLogo variant="light" size="lg" />
          </Link>
        </div>

        <div className="rounded-3xl bg-white p-7 shadow-2xl sm:p-8">
          <h1 className="text-2xl font-extrabold text-[#06143B]">Bem-vindo de volta</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Acesse seu painel para criar, editar e acompanhar suas landing pages.
          </p>

          <Suspense fallback={<div className="mt-6 text-sm text-slate-500">Carregando...</div>}>
            <LoginForm />
          </Suspense>

          <p className="mt-6 text-center text-sm text-slate-600">
            Ainda não tem conta?{" "}
            <Link href="/cadastro" className="font-bold text-[#087CFF] hover:underline">
              Criar conta agora
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

