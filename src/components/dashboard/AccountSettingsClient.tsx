"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ShieldCheck } from "lucide-react";

interface AccountSettingsClientProps {
  user: {
    name: string;
    email: string;
    phone: string | null;
    companyName: string | null;
  };
}

export function AccountSettingsClient({ user }: AccountSettingsClientProps) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || "");
  const [companyName, setCompanyName] = useState(user.companyName || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setSaving(true);
    try {
      const res = await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          companyName,
          currentPassword,
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: data.error || "Não foi possível atualizar a conta." });
      } else {
        setStatus({ type: "success", text: "Dados da conta atualizados com sucesso!" });
        setCurrentPassword("");
        setNewPassword("");
        router.refresh();
      }
    } catch {
      setStatus({ type: "error", text: "Erro de conexão." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#06143B]">Configurações da conta</h1>
        <p className="mt-1 text-sm text-slate-600">
          Mantenha seus dados pessoais, informações do negócio e senha sempre atualizados.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="acc-name" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
              Nome completo *
            </label>
            <input
              id="acc-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-2.5 text-sm focus:border-[#087CFF] focus:bg-white"
            />
          </div>

          <div>
            <label htmlFor="acc-email" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
              E-mail de acesso *
            </label>
            <input
              id="acc-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-2.5 text-sm focus:border-[#087CFF] focus:bg-white"
            />
          </div>

          <div>
            <label htmlFor="acc-company" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
              Nome do negócio
            </label>
            <input
              id="acc-company"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-2.5 text-sm focus:border-[#087CFF] focus:bg-white"
            />
          </div>

          <div>
            <label htmlFor="acc-phone" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
              Telefone / WhatsApp
            </label>
            <input
              id="acc-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(00) 90000-0000"
              className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-2.5 text-sm focus:border-[#087CFF] focus:bg-white"
            />
          </div>
        </div>

        <hr className="border-slate-100" />

        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-[#06143B]">
            <ShieldCheck className="h-4 w-4 text-[#087CFF]" />
            Alterar senha (opcional)
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Preencha os campos abaixo somente se quiser definir uma nova senha.
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="acc-curr-pass"
                className="mb-1.5 block text-xs font-semibold text-[#06143B]"
              >
                Senha atual
              </label>
              <input
                id="acc-curr-pass"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-2.5 text-sm focus:border-[#087CFF] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="acc-new-pass"
                className="mb-1.5 block text-xs font-semibold text-[#06143B]"
              >
                Nova senha (mín. 8 caracteres)
              </label>
              <input
                id="acc-new-pass"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-2.5 text-sm focus:border-[#087CFF] focus:bg-white"
              />
            </div>
          </div>
        </div>

        {status && (
          <div
            role="status"
            className={`rounded-xl border px-4 py-3 text-xs font-medium ${
              status.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {status.text}
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {saving ? "Salvando..." : "Salvar alterações"}
        </button>
      </form>
    </div>
  );
}

