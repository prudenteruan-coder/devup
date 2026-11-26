"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Eye,
  Globe,
  GlobeLock,
  Check,
  Copy,
  AlertTriangle,
  LayoutTemplate,
} from "lucide-react";
import {
  LandingPageData,
  TemplateId,
} from "@/types/landing-page";
import { TEMPLATES } from "@/lib/templates";
import { slugify } from "@/lib/slug";
import { PageEditorPanel } from "@/components/editor/PageEditorPanel";
import { DevicePreviewFrame } from "@/components/editor/DevicePreviewFrame";

interface VisualEditorClientProps {
  initialPage: LandingPageData;
}

export function VisualEditorClient({ initialPage }: VisualEditorClientProps) {
  const router = useRouter();

  const [savedSnapshot, setSavedSnapshot] = useState(
    JSON.stringify({
      name: initialPage.name,
      slug: initialPage.slug,
      templateId: initialPage.templateId,
      businessInfo: initialPage.businessInfo,
      content: initialPage.content,
      theme: initialPage.theme,
    })
  );

  const [name, setName] = useState(initialPage.name);
  const [slug, setSlug] = useState(initialPage.slug);
  const [status, setStatus] = useState(initialPage.status);
  const [templateId, setTemplateId] = useState<TemplateId>(initialPage.templateId);
  const [businessInfo, setBusinessInfo] = useState(initialPage.businessInfo);
  const [content, setContent] = useState(initialPage.content);
  const [theme, setTheme] = useState(initialPage.theme);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );
  const [copied, setCopied] = useState(false);
  const [showDiscardModal, setShowDiscardModal] = useState(false);

  const currentSnapshot = useMemo(
    () =>
      JSON.stringify({
        name,
        slug,
        templateId,
        businessInfo,
        content,
        theme,
      }),
    [name, slug, templateId, businessInfo, content, theme]
  );

  const hasUnsavedChanges = currentSnapshot !== savedSnapshot;

  // Alerta nativo do navegador ao tentar fechar aba com alterações não salvas
  useEffect(() => {
    function handleBeforeUnload(e: BeforeUnloadEvent) {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = "";
      }
    }
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);

  async function saveChanges(nextStatus?: "DRAFT" | "PUBLISHED") {
    setSaving(true);
    setFeedback(null);
    const normalizedSlug = slugify(slug);

    try {
      const res = await fetch(`/api/pages/${initialPage.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || businessInfo.businessName,
          slug: normalizedSlug,
          templateId,
          status: nextStatus ?? status,
          businessInfo,
          content,
          theme,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Não foi possível salvar as alterações.",
        });
        return;
      }

      setName(data.page.name);
      setSlug(data.page.slug);
      setStatus(data.page.status);
      setSavedSnapshot(
        JSON.stringify({
          name: data.page.name,
          slug: data.page.slug,
          templateId: data.page.templateId,
          businessInfo: data.page.businessInfo,
          content: data.page.content,
          theme: data.page.theme,
        })
      );

      setFeedback({
        type: "success",
        text:
          nextStatus === "PUBLISHED"
            ? "Alterações salvas e página publicada com sucesso!"
            : nextStatus === "DRAFT"
              ? "Página retirada do ar e salva como rascunho."
              : "Alterações salvas com sucesso!",
      });
      router.refresh();
    } catch {
      setFeedback({ type: "error", text: "Erro de conexão ao salvar." });
    } finally {
      setSaving(false);
    }
  }

  function handleBackClick() {
    if (hasUnsavedChanges) {
      setShowDiscardModal(true);
    } else {
      router.push("/dashboard");
    }
  }

  function handleCopyLink() {
    const url = `${window.location.origin}/p/${slug}`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const isPublished = status === "PUBLISHED";

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB]">
      {/* Barra superior fixa do editor */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white px-4 py-3 shadow-xs">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={handleBackClick}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-[#06143B] hover:bg-[#F4F7FB]"
            >
              <ArrowLeft className="h-4 w-4" />
              Painel
            </button>

            <div className="min-w-0">
              <input
                type="text"
                aria-label="Nome da página"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-44 truncate rounded-lg border border-transparent bg-transparent px-1.5 py-0.5 text-sm font-extrabold text-[#06143B] hover:border-slate-200 focus:border-[#087CFF] focus:bg-white sm:w-64"
              />
              <div className="flex flex-wrap items-center gap-2 px-1.5 text-[11px]">
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    isPublished ? "text-emerald-700" : "text-amber-700"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isPublished ? "bg-emerald-600" : "bg-amber-600"
                    }`}
                  />
                  {isPublished ? "Publicada" : "Rascunho"}
                </span>
                <span className="text-slate-300">•</span>
                {hasUnsavedChanges ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                    <AlertTriangle className="h-3 w-3" />
                    Alterações não salvas
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-medium text-slate-500">
                    <Check className="h-3 w-3 text-emerald-600" />
                    Tudo salvo
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isPublished && (
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F4F7FB]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copiado" : "Copiar link"}
              </button>
            )}

            <Link
              href={isPublished ? `/p/${slug}` : `/preview/${initialPage.id}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-[#06143B] hover:bg-[#F4F7FB]"
            >
              <Eye className="h-3.5 w-3.5" />
              Visualizar
            </Link>

            <button
              type="button"
              disabled={saving}
              onClick={() => saveChanges()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#06143B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#087CFF] disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Salvando..." : "Salvar"}
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => saveChanges(isPublished ? "DRAFT" : "PUBLISHED")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-xs transition disabled:opacity-50 ${
                isPublished
                  ? "border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100"
                  : "bg-gradient-to-r from-[#087CFF] to-[#00C4D6] text-white hover:opacity-95"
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
          </div>
        </div>

        {feedback && (
          <div className="mx-auto mt-2.5 max-w-[1600px]">
            <div
              role="status"
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium ${
                feedback.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {feedback.text}
            </div>
          </div>
        )}
      </header>

      {/* Interface dividida em duas áreas: Painel esquerdo + Pré-visualização direita */}
      <div className="mx-auto grid w-full max-w-[1600px] flex-1 gap-5 p-4 lg:grid-cols-12">
        {/* Painel esquerdo */}
        <div className="space-y-4 lg:col-span-5 xl:col-span-4 lg:max-h-[calc(100vh-108px)] lg:overflow-y-auto lg:pr-1">
          {/* Configurações rápidas: Modelo e Endereço URL */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#06143B]">
              <LayoutTemplate className="h-4 w-4 text-[#087CFF]" />
              Configurações gerais da página
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[#06143B]">
                  Modelo visual
                </span>
                <select
                  value={templateId}
                  onChange={(e) => setTemplateId(e.target.value as TemplateId)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-3 py-2 text-xs text-[#07151D] focus:border-[#087CFF] focus:bg-white"
                >
                  {TEMPLATES.map((tpl) => (
                    <option key={tpl.id} value={tpl.id}>
                      {tpl.name} ({tpl.segment})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[#06143B]">
                  Endereço público
                </span>
                <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-[#F4F7FB] focus-within:border-[#087CFF] focus-within:bg-white">
                  <span className="border-r border-slate-200 px-2.5 py-2 font-mono text-xs text-slate-500">
                    /p/
                  </span>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(slugify(e.target.value))}
                    className="w-full bg-transparent px-2.5 py-2 font-mono text-xs text-[#06143B] outline-none"
                  />
                </div>
              </label>
            </div>
          </div>

          <PageEditorPanel
            businessInfo={businessInfo}
            content={content}
            theme={theme}
            onChangeBusinessInfo={setBusinessInfo}
            onChangeContent={setContent}
            onChangeTheme={setTheme}
          />
        </div>

        {/* Painel direito: Pré-visualização ao vivo */}
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="lg:sticky lg:top-[84px]">
            <DevicePreviewFrame
              templateId={templateId}
              slug={slug}
              businessInfo={businessInfo}
              content={content}
              theme={theme}
              statusLabel={hasUnsavedChanges ? "Prévia com alterações não salvas" : "Sincronizado"}
              heightClass="h-[calc(100vh-165px)] min-h-[540px]"
            />
          </div>
        </div>
      </div>

      {/* Confirmação antes de descartar alterações */}
      {showDiscardModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06143B]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="discard-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 id="discard-title" className="text-lg font-bold text-[#06143B]">
              Sair sem salvar alterações?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Você possui alterações não salvas nesta landing page. Deseja salvar antes de voltar ao
              painel ou descartar as mudanças?
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowDiscardModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Continuar editando
              </button>
              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
              >
                Descartar e sair
              </button>
              <button
                type="button"
                onClick={async () => {
                  await saveChanges();
                  setShowDiscardModal(false);
                  router.push("/dashboard");
                }}
                className="rounded-xl bg-[#087CFF] px-4 py-2 text-xs font-bold text-white hover:bg-[#0667D6]"
              >
                Salvar e sair
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

