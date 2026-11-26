"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Edit3,
  Eye,
  Copy,
  Trash2,
  Globe,
  GlobeLock,
  ExternalLink,
  Check,
  Inbox,
  Sparkles,
  FileText,
} from "lucide-react";
import { LandingPageData } from "@/types/landing-page";
import { getTemplateById } from "@/lib/templates";

interface DashboardPagesClientProps {
  userName: string;
  initialPages: LandingPageData[];
  totalLeads: number;
  unreadLeads: number;
}

export function DashboardPagesClient({
  userName,
  initialPages,
  totalLeads,
  unreadLeads,
}: DashboardPagesClientProps) {
  const router = useRouter();
  const [pages, setPages] = useState<LandingPageData[]>(initialPages);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<LandingPageData | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const firstName = userName.split(" ")[0] || userName;
  const publishedCount = pages.filter((p) => p.status === "PUBLISHED").length;

  async function handleTogglePublish(page: LandingPageData) {
    setBusyId(page.id);
    setFeedback(null);
    const nextStatus = page.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";

    try {
      const res = await fetch(`/api/pages/${page.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "Erro ao alterar status." });
        return;
      }
      setPages((prev) => prev.map((p) => (p.id === page.id ? data.page : p)));
      setFeedback({
        type: "success",
        text:
          nextStatus === "PUBLISHED"
            ? `Página "${page.name}" publicada! O link público já está acessível.`
            : `Página "${page.name}" retirada do ar e salva como rascunho.`,
      });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function handleDuplicate(page: LandingPageData) {
    setBusyId(page.id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/pages/${page.id}/duplicate`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "Erro ao duplicar página." });
        return;
      }
      setPages((prev) => [data.page, ...prev]);
      setFeedback({
        type: "success",
        text: `Cópia "${data.page.name}" criada como rascunho.`,
      });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(page: LandingPageData) {
    setBusyId(page.id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/pages/${page.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setFeedback({ type: "error", text: data.error || "Não foi possível excluir a página." });
        return;
      }
      setPages((prev) => prev.filter((p) => p.id !== page.id));
      setConfirmDelete(null);
      setFeedback({ type: "success", text: `Página "${page.name}" excluída permanentemente.` });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  function handleCopyLink(page: LandingPageData) {
    const url = `${window.location.origin}/p/${page.slug}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(page.id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Cabeçalho de boas-vindas */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#06143B] via-[#0A2563] to-[#087CFF] p-6 text-white shadow-lg sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00D9E8]">
            Painel Dev Up
          </p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
            Olá, {firstName}!
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-slate-200">
            Gerencie suas landing pages, publique novidades e acompanhe os contatos enviados pelos
            seus clientes.
          </p>
        </div>
        <Link
          href="/dashboard/nova"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-bold text-[#06143B] shadow-md transition hover:bg-[#F4F7FB]"
        >
          <Plus className="h-4 w-4 text-[#087CFF]" />
          Criar nova página
        </Link>
      </div>

      {/* Cards de resumo */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Páginas criadas
            </span>
            <FileText className="h-4 w-4 text-[#087CFF]" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#06143B]">{pages.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Páginas publicadas
            </span>
            <Globe className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#06143B]">{publishedCount}</p>
        </div>
        <Link
          href="/dashboard/contatos"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#087CFF]/50 hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Contatos recebidos
            </span>
            <Inbox className="h-4 w-4 text-[#087CFF]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <p className="text-3xl font-extrabold text-[#06143B]">{totalLeads}</p>
            {unreadLeads > 0 && (
              <span className="rounded-full bg-[#087CFF]/10 px-2.5 py-0.5 text-xs font-bold text-[#087CFF]">
                {unreadLeads} novo{unreadLeads > 1 ? "s" : ""}
              </span>
            )}
          </div>
        </Link>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-2xl border px-4 py-3 text-sm font-medium ${
            feedback.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Lista de páginas ou estado vazio */}
      {pages.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#087CFF]/15 to-[#00D9E8]/20 text-[#087CFF]">
            <Sparkles className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-xl font-extrabold text-[#06143B]">
            Vamos criar sua primeira landing page?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Responda algumas perguntas rápidas sobre o seu negócio, escolha um modelo profissional e
            tenha seu link pronto para compartilhar com clientes em poucos minutos.
          </p>
          <Link
            href="/dashboard/nova"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:opacity-95"
          >
            <Plus className="h-4 w-4" />
            Criar minha primeira página
          </Link>
        </div>
      ) : (
        <section aria-label="Suas landing pages">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#06143B]">Minhas landing pages</h2>
            <span className="text-xs text-slate-500">
              {pages.length} {pages.length === 1 ? "página" : "páginas"}
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {pages.map((page) => {
              const tpl = getTemplateById(page.templateId);
              const isPublished = page.status === "PUBLISHED";
              const isBusy = busyId === page.id;

              return (
                <article
                  key={page.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="truncate text-lg font-bold text-[#06143B]">
                            {page.name}
                          </h3>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              isPublished
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isPublished ? "bg-emerald-600" : "bg-amber-600"
                              }`}
                            />
                            {isPublished ? "Publicada" : "Rascunho"}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          Modelo: {tpl.name} • {page.businessInfo.segment}
                        </p>
                      </div>

                      <span
                        className="h-7 w-7 shrink-0 rounded-lg border border-slate-200"
                        style={{
                          background: `linear-gradient(135deg, ${page.theme.primaryColor}, ${page.theme.secondaryColor})`,
                        }}
                        title="Cores da página"
                      />
                    </div>

                    {/* Endereço público */}
                    <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-[#F4F7FB] px-3 py-2 text-xs">
                      <span className="truncate font-mono text-slate-700">/p/{page.slug}</span>
                      <div className="flex shrink-0 items-center gap-1">
                        {isPublished && (
                          <button
                            type="button"
                            onClick={() => handleCopyLink(page)}
                            className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[11px] font-semibold text-[#06143B] shadow-xs hover:bg-slate-100"
                          >
                            {copiedId === page.id ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-600" />
                                Copiado
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copiar link
                              </>
                            )}
                          </button>
                        )}
                        {isPublished && (
                          <Link
                            href={`/p/${page.slug}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 rounded-lg bg-[#087CFF]/10 px-2 py-1 text-[11px] font-semibold text-[#087CFF] hover:bg-[#087CFF]/20"
                          >
                            Abrir
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span>{page.leadsCount ?? 0} contatos recebidos</span>
                      <span>{page.viewsCount} visualizações</span>
                      <span>
                        Atualizada em{" "}
                        {new Date(page.updatedAt).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                  </div>

                  {/* Ações */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                    <Link
                      href={`/dashboard/paginas/${page.id}/editar`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#06143B] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#087CFF]"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Editar
                    </Link>
                    <Link
                      href={isPublished ? `/p/${page.slug}` : `/preview/${page.id}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-[#06143B] transition hover:bg-[#F4F7FB]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Visualizar
                    </Link>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleTogglePublish(page)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition disabled:opacity-50 ${
                        isPublished
                          ? "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100"
                          : "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                      }`}
                    >
                      {isPublished ? (
                        <>
                          <GlobeLock className="h-3.5 w-3.5" />
                          Retirar do ar
                        </>
                      ) : (
                        <>
                          <Globe className="h-3.5 w-3.5" />
                          Publicar
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDuplicate(page)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-[#F4F7FB] disabled:opacity-50"
                      title="Duplicar página"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Duplicar
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => setConfirmDelete(page)}
                      className="ml-auto inline-flex items-center gap-1 rounded-xl border border-red-200 px-2.5 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                      aria-label={`Excluir página ${page.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Modal de confirmação de exclusão */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06143B]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 id="delete-title" className="text-lg font-bold text-[#06143B]">
              Excluir landing page?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Tem certeza de que deseja excluir <strong>{confirmDelete.name}</strong>? Essa ação
              removerá a página e os contatos vinculados a ela permanentemente.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={busyId === confirmDelete.id}
                onClick={() => handleDelete(confirmDelete)}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {busyId === confirmDelete.id ? "Excluindo..." : "Sim, excluir"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

