"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, KeyRound } from "lucide-react";
import { DevUpLogo } from "@/components/brand/DevUpLogo";

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ message: string; devResetUrl?: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Erro ao solicitar recuperação.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-center bg-gradient-to-br from-[#06143B] via-[#092058] to-[#07151D] px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link href="/">
            <DevUpLogo variant="light" size="lg" />
          </Link>
        </div>

        <div className="rounded-3xl bg-white p-7 shadow-2xl sm:p-8">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#087CFF]/10 text-[#087CFF]">
            <KeyRound className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#06143B]">Recuperar senha</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Informe o e-mail da sua conta para gerar um link seguro de redefinição de senha.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                E-mail cadastrado
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seuemail@exemplo.com"
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] py-2.5 pl-10 pr-4 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
                />
              </div>
            </div>

            {error && (
              <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            {result && (
              <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
                <p className="font-semibold">{result.message}</p>
                {result.devResetUrl && (
                  <div className="mt-3 rounded-lg border border-emerald-300 bg-white p-3">
                    <p className="font-semibold text-[#06143B]">
                      Ambiente local detectado — acesse o link de redefinição:
                    </p>
                    <Link
                      href={result.devResetUrl}
                      className="mt-1.5 inline-block break-all font-bold text-[#087CFF] underline"
                    >
                      Redefinir minha senha agora
                    </Link>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
            >
              {loading ? "Gerando link..." : "Enviar instruções"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/entrar"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#087CFF]"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar para o login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

