"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Building2, Lock, Mail, User } from "lucide-react";
import { DevUpLogo } from "@/components/brand/DevUpLogo";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const modelo = searchParams.get("modelo");

  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError("A senha precisa ter pelo menos 8 caracteres.");
      return;
    }
    if (password !== confirmPassword) {
      setError("As senhas informadas não coincidem.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, companyName }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Não foi possível criar sua conta.");
        return;
      }
      router.push(modelo ? `/dashboard/nova?modelo=${encodeURIComponent(modelo)}` : "/dashboard");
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
        <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
          Seu nome *
        </label>
        <div className="relative">
          <User className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            id="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex.: Maria Silva"
            className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] py-2.5 pl-10 pr-4 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label htmlFor="company" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
          Nome do seu negócio (opcional)
        </label>
        <div className="relative">
          <Building2 className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            id="company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Ex.: Studio Maria Beleza"
            className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] py-2.5 pl-10 pr-4 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
          E-mail *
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
            Senha *
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              id="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mín. 8 caracteres"
              className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] py-2.5 pl-10 pr-3 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
            />
          </div>
        </div>
        <div>
          <label htmlFor="confirm-password" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
            Confirmar senha *
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              id="confirm-password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repita a senha"
              className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] py-2.5 pl-10 pr-3 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
            />
          </div>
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
        {loading ? "Criando sua conta..." : "Criar conta e começar"}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <p className="text-center text-[11px] text-slate-500">
        Ao criar sua conta, você concorda com nossos{" "}
        <Link href="/termos" className="underline hover:text-[#087CFF]">
          Termos de Uso
        </Link>{" "}
        e{" "}
        <Link href="/privacidade" className="underline hover:text-[#087CFF]">
          Política de Privacidade
        </Link>
        .
      </p>
    </form>
  );
}

export default function CadastroPage() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-gradient-to-br from-[#06143B] via-[#092058] to-[#07151D] px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link href="/">
            <DevUpLogo variant="light" size="lg" />
          </Link>
        </div>

        <div className="rounded-3xl bg-white p-7 shadow-2xl sm:p-8">
          <h1 className="text-2xl font-extrabold text-[#06143B]">Crie sua conta na Dev Up</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Comece agora a criar a landing page profissional do seu negócio.
          </p>

          <Suspense fallback={<div className="mt-6 text-sm text-slate-500">Carregando...</div>}>
            <RegisterForm />
          </Suspense>

          <p className="mt-6 text-center text-sm text-slate-600">
            Já possui uma conta?{" "}
            <Link href="/entrar" className="font-bold text-[#087CFF] hover:underline">
              Fazer login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

