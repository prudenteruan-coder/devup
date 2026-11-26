"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe,
  Save,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import {
  BusinessInfo,
  LandingPageContent,
  LandingPageTheme,
  TemplateId,
} from "@/types/landing-page";
import {
  BUSINESS_SEGMENTS,
  TEMPLATES,
  cloneTemplateDefaults,
  getRecommendedTemplateForSegment,
} from "@/lib/templates";
import { slugify } from "@/lib/slug";
import { PageEditorPanel } from "@/components/editor/PageEditorPanel";
import { DevicePreviewFrame } from "@/components/editor/DevicePreviewFrame";

interface PageCreatorWizardProps {
  defaultCompanyName?: string;
  initialTemplateId?: string;
}

const STEPS = [
  { id: 1, title: "Negócio", subtitle: "Informações principais" },
  { id: 2, title: "Modelo", subtitle: "Visual da página" },
  { id: 3, title: "Personalizar", subtitle: "Textos, cores e seções" },
  { id: 4, title: "Visualizar", subtitle: "Desktop, tablet e celular" },
  { id: 5, title: "Publicar", subtitle: "Link e publicação" },
];

export function PageCreatorWizard({
  defaultCompanyName = "",
  initialTemplateId,
}: PageCreatorWizardProps) {
  const router = useRouter();
  const validInitialTemplate = TEMPLATES.some((t) => t.id === initialTemplateId)
    ? (initialTemplateId as TemplateId)
    : "servicos-pro";

  const initialDefaults = cloneTemplateDefaults(validInitialTemplate);

  const [step, setStep] = useState(1);
  const [templateId, setTemplateId] = useState<TemplateId>(validInitialTemplate);
  const [hasAppliedTemplateOnce, setHasAppliedTemplateOnce] = useState(false);

  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>({
    businessName: defaultCompanyName,
    segment: BUSINESS_SEGMENTS[0],
    description: "",
    mainService: "",
    targetAudience: "",
    city: "",
    phone: "",
    whatsapp: "",
    email: "",
    socialLinks: {
      instagram: "",
      facebook: "",
      linkedin: "",
      website: "",
    },
  });

  const [content, setContent] = useState<LandingPageContent>(initialDefaults.content);
  const [theme, setTheme] = useState<LandingPageTheme>(initialDefaults.theme);
  const [pageName, setPageName] = useState(defaultCompanyName);
  const [slug, setSlug] = useState(slugify(defaultCompanyName));
  const [slugCheck, setSlugCheck] = useState<{
    checking: boolean;
    available?: boolean;
    error?: string;
    suggestion?: string;
  }>({ checking: false });

  const [stepError, setStepError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [createdPage, setCreatedPage] = useState<{
    id: string;
    name: string;
    slug: string;
    status: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // Validação ao vivo do slug na Etapa 5
  useEffect(() => {
    if (step !== 5) return;
    const normalized = slugify(slug);
    if (!normalized || normalized.length < 3) {
      setSlugCheck({
        checking: false,
        available: false,
        error: "O endereço precisa ter pelo menos 3 caracteres.",
      });
      return;
    }

    const timer = setTimeout(async () => {
      setSlugCheck({ checking: true });
      try {
        const res = await fetch(
          `/api/pages/check-slug?slug=${encodeURIComponent(normalized)}`
        );
        const data = await res.json();
        setSlugCheck({
          checking: false,
          available: data.available,
          error: data.error,
          suggestion: data.suggestion,
        });
      } catch {
        setSlugCheck({ checking: false });
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [slug, step]);

  async function applyTemplateAndSuggestions(selectedTplId: TemplateId) {
    const defaults = cloneTemplateDefaults(selectedTplId);
    setTemplateId(selectedTplId);
    setTheme(defaults.theme);

    // Gera sugestões automáticas personalizadas com base no que o usuário preencheu na Etapa 1
    try {
      const res = await fetch("/api/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(businessInfo),
      });
      if (res.ok) {
        const sug = await res.json();
        setContent({
          ...defaults.content,
          heroTitle: sug.titles?.[0] || defaults.content.heroTitle,
          heroSubtitle: sug.subtitles?.[0] || defaults.content.heroSubtitle,
          aboutDescription: sug.descriptions?.[0] || businessInfo.description,
          heroCtaText: sug.ctas?.[0] || defaults.content.heroCtaText,
          ctaButtonText: sug.ctas?.[0] || defaults.content.ctaButtonText,
          services: sug.services?.length ? sug.services : defaults.content.services,
          whatsappMessage: sug.whatsappMessage || defaults.content.whatsappMessage,
        });
        return;
      }
    } catch {
      // fallback silencioso para os padrões do modelo
    }

    setContent({
      ...defaults.content,
      aboutDescription: businessInfo.description || defaults.content.aboutDescription,
    });
  }

  async function handleNextStep() {
    setStepError(null);

    if (step === 1) {
      if (businessInfo.businessName.trim().length < 2) {
        setStepError("Informe o nome do seu negócio para continuar.");
        return;
      }
      if (businessInfo.mainService.trim().length < 2) {
        setStepError("Informe qual é o principal serviço ou produto oferecido.");
        return;
      }
      if (businessInfo.description.trim().length < 10) {
        setStepError("Escreva uma breve descrição do negócio (pelo menos 10 caracteres).");
        return;
      }

      if (!pageName) setPageName(businessInfo.businessName.trim());
      if (!slug) setSlug(slugify(businessInfo.businessName.trim()));

      // Pré-seleciona o modelo recomendado caso o usuário não tenha vindo com um modelo específico
      if (!initialTemplateId && !hasAppliedTemplateOnce) {
        const recommended = getRecommendedTemplateForSegment(businessInfo.segment);
        setTemplateId(recommended);
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (!hasAppliedTemplateOnce) {
        await applyTemplateAndSuggestions(templateId);
        setHasAppliedTemplateOnce(true);
      }
      setStep(3);
      return;
    }

    if (step === 3) {
      if (content.heroTitle.trim().length < 3) {
        setStepError("Informe um título principal para sua landing page.");
        return;
      }
      setStep(4);
      return;
    }

    if (step === 4) {
      if (!pageName.trim()) setPageName(businessInfo.businessName.trim());
      if (!slug.trim()) setSlug(slugify(businessInfo.businessName.trim()));
      setStep(5);
    }
  }

  async function handleSelectTemplate(id: TemplateId) {
    setTemplateId(id);
    await applyTemplateAndSuggestions(id);
    setHasAppliedTemplateOnce(true);
  }

  async function handleSavePage(status: "DRAFT" | "PUBLISHED") {
    setStepError(null);
    const normalizedSlug = slugify(slug || pageName || businessInfo.businessName);
    if (normalizedSlug.length < 3) {
      setStepError("Defina um endereço público com pelo menos 3 caracteres.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: pageName.trim() || businessInfo.businessName.trim(),
          slug: normalizedSlug,
          templateId,
          status,
          businessInfo,
          content,
          theme,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStepError(data.error || "Não foi possível salvar sua página.");
        if (data.suggestedSlug) {
          setSlugCheck({
            checking: false,
            available: false,
            error: data.error,
            suggestion: data.suggestedSlug,
          });
        }
        return;
      }

      setCreatedPage({
        id: data.page.id,
        name: data.page.name,
        slug: data.page.slug,
        status: data.page.status,
      });
      router.refresh();
    } catch {
      setStepError("Erro de conexão ao salvar sua página. Tente novamente.");
    } finally {
      setSaving(false);
    }
  }

  // Tela de sucesso após criar/publicar
  if (createdPage) {
    const publicPath = `/p/${createdPage.slug}`;
    const isPublished = createdPage.status === "PUBLISHED";
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="mt-5 text-2xl font-extrabold text-[#06143B] sm:text-3xl">
          {isPublished ? "Sua landing page está no ar!" : "Rascunho salvo com sucesso!"}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {isPublished
            ? "Agora você já pode divulgar o link abaixo nas suas redes sociais, WhatsApp e cartões de visita."
            : "Sua página foi salva como rascunho. Você pode continuar editando e publicar quando estiver pronta."}
        </p>

        {isPublished && (
          <div className="mt-6 flex flex-col items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-4 sm:flex-row">
            <span className="truncate font-mono text-sm font-semibold text-[#06143B]">
              {typeof window !== "undefined" ? `${window.location.origin}${publicPath}` : publicPath}
            </span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(`${window.location.origin}${publicPath}`);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#087CFF] px-4 py-2 text-xs font-bold text-white hover:bg-[#0667D6]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Link copiado!" : "Copiar link"}
            </button>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {isPublished && (
            <Link
              href={publicPath}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-5 py-3 text-sm font-bold text-white shadow-md"
            >
              Abrir página publicada
              <ExternalLink className="h-4 w-4" />
            </Link>
          )}
          <Link
            href={`/dashboard/paginas/${createdPage.id}/editar`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#06143B] px-5 py-3 text-sm font-bold text-white hover:bg-[#087CFF]"
          >
            Abrir editor visual
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-[#F4F7FB]"
          >
            Voltar ao painel
          </Link>
        </div>
      </div>
    );
  }

  const recommendedTemplate = getRecommendedTemplateForSegment(businessInfo.segment);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Cabeçalho e progresso das 5 etapas */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#087CFF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar para minhas páginas
            </Link>
            <h1 className="mt-1 text-2xl font-extrabold text-[#06143B]">
              Criar nova landing page
            </h1>
          </div>
          <span className="rounded-full bg-[#087CFF]/10 px-3 py-1 text-xs font-bold text-[#087CFF]">
            Etapa {step} de 5
          </span>
        </div>

        {/* Barra de etapas */}
        <ol className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {STEPS.map((s) => {
            const done = step > s.id;
            const current = step === s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  disabled={s.id > step && !hasAppliedTemplateOnce}
                  onClick={() => {
                    if (s.id <= step) setStep(s.id);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                    current
                      ? "border-[#087CFF] bg-[#087CFF]/5"
                      : done
                        ? "border-emerald-200 bg-emerald-50/70"
                        : "border-slate-200 bg-[#F4F7FB]/50 opacity-70"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      current
                        ? "bg-[#087CFF] text-white"
                        : done
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : s.id}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#06143B]">{s.title}</p>
                    <p className="hidden truncate text-[10px] text-slate-500 sm:block">
                      {s.subtitle}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {stepError && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{stepError}</span>
        </div>
      )}

      {/* ETAPA 1 — Informações do negócio */}
      {step === 1 && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="max-w-2xl">
            <h2 className="text-xl font-extrabold text-[#06143B]">
              Etapa 1 — Conte sobre seu negócio
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Essas informações serão usadas para montar automaticamente os textos, serviços e
              botões de contato da sua página.
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="w-name" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                Nome do negócio *
              </label>
              <input
                id="w-name"
                type="text"
                required
                value={businessInfo.businessName}
                onChange={(e) =>
                  setBusinessInfo((b) => ({ ...b, businessName: e.target.value }))
                }
                placeholder="Ex.: Barbearia Estilo Urbano"
                className={wizardInputClass}
              />
            </div>

            <div>
              <label htmlFor="w-segment" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                Segmento de atuação *
              </label>
              <select
                id="w-segment"
                value={businessInfo.segment}
                onChange={(e) =>
                  setBusinessInfo((b) => ({ ...b, segment: e.target.value }))
                }
                className={wizardInputClass}
              >
                {BUSINESS_SEGMENTS.map((seg) => (
                  <option key={seg} value={seg}>
                    {seg}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="w-desc" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                Descrição do negócio *
              </label>
              <textarea
                id="w-desc"
                rows={3}
                required
                value={businessInfo.description}
                onChange={(e) =>
                  setBusinessInfo((b) => ({ ...b, description: e.target.value }))
                }
                placeholder="Conte o que sua empresa faz, seus diferenciais e como ajuda os clientes..."
                className={wizardInputClass}
              />
            </div>

            <div>
              <label htmlFor="w-service" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                Principal serviço ou produto *
              </label>
              <input
                id="w-service"
                type="text"
                required
                value={businessInfo.mainService}
                onChange={(e) =>
                  setBusinessInfo((b) => ({ ...b, mainService: e.target.value }))
                }
                placeholder="Ex.: Corte masculino e barba, Bolos artesanais..."
                className={wizardInputClass}
              />
            </div>

            <div>
              <label htmlFor="w-audience" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                Público-alvo
              </label>
              <input
                id="w-audience"
                type="text"
                value={businessInfo.targetAudience}
                onChange={(e) =>
                  setBusinessInfo((b) => ({ ...b, targetAudience: e.target.value }))
                }
                placeholder="Ex.: Moradores da região, pequenas empresas..."
                className={wizardInputClass}
              />
            </div>

            <div>
              <label htmlFor="w-city" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                Cidade (opcional)
              </label>
              <input
                id="w-city"
                type="text"
                value={businessInfo.city || ""}
                onChange={(e) =>
                  setBusinessInfo((b) => ({ ...b, city: e.target.value }))
                }
                placeholder="Ex.: Curitiba - PR"
                className={wizardInputClass}
              />
            </div>

            <div>
              <label htmlFor="w-whatsapp" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                Telefone ou WhatsApp
              </label>
              <input
                id="w-whatsapp"
                type="tel"
                value={businessInfo.whatsapp || ""}
                onChange={(e) =>
                  setBusinessInfo((b) => ({
                    ...b,
                    whatsapp: e.target.value,
                    phone: e.target.value,
                  }))
                }
                placeholder="(00) 90000-0000"
                className={wizardInputClass}
              />
            </div>

            <div>
              <label htmlFor="w-email" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                E-mail comercial (opcional)
              </label>
              <input
                id="w-email"
                type="email"
                value={businessInfo.email || ""}
                onChange={(e) =>
                  setBusinessInfo((b) => ({ ...b, email: e.target.value }))
                }
                placeholder="contato@seunegocio.com"
                className={wizardInputClass}
              />
            </div>

            <div>
              <label htmlFor="w-instagram" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                Instagram ou rede social (opcional)
              </label>
              <input
                id="w-instagram"
                type="text"
                value={businessInfo.socialLinks.instagram || ""}
                onChange={(e) =>
                  setBusinessInfo((b) => ({
                    ...b,
                    socialLinks: { ...b.socialLinks, instagram: e.target.value },
                  }))
                }
                placeholder="@seunegocio"
                className={wizardInputClass}
              />
            </div>
          </div>
        </div>
      )}

      {/* ETAPA 2 — Escolha do modelo */}
      {step === 2 && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="max-w-2xl">
            <h2 className="text-xl font-extrabold text-[#06143B]">
              Etapa 2 — Escolha o modelo da sua página
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Todos os modelos são responsivos e podem ter cores, textos e seções ajustados na
              próxima etapa.
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATES.map((tpl) => {
              const selected = templateId === tpl.id;
              const isRecommended = recommendedTemplate === tpl.id;
              return (
                <article
                  key={tpl.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border-2 transition ${
                    selected
                      ? "border-[#087CFF] bg-[#087CFF]/5 shadow-lg shadow-[#087CFF]/15"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="relative bg-slate-100 p-3">
                    <img
                      src={tpl.previewImage}
                      alt={`Prévia do modelo ${tpl.name}`}
                      className="h-40 w-full rounded-xl object-cover"
                    />
                    {isRecommended && (
                      <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-[#00D9E8] px-2.5 py-0.5 text-[10px] font-bold text-[#06143B]">
                        <Sparkles className="h-3 w-3" />
                        Recomendado
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="text-[11px] font-semibold text-[#087CFF]">
                      {tpl.segment}
                    </span>
                    <h3 className="mt-0.5 text-base font-bold text-[#06143B]">{tpl.name}</h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                      {tpl.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSelectTemplate(tpl.id)}
                      className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                        selected
                          ? "bg-[#087CFF] text-white"
                          : "bg-[#F4F7FB] text-[#06143B] hover:bg-[#06143B] hover:text-white"
                      }`}
                    >
                      {selected ? (
                        <>
                          <Check className="h-4 w-4" />
                          Modelo selecionado
                        </>
                      ) : (
                        "Selecionar este modelo"
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ETAPA 3 — Personalização */}
      {step === 3 && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <PageEditorPanel
              businessInfo={businessInfo}
              content={content}
              theme={theme}
              onChangeBusinessInfo={setBusinessInfo}
              onChangeContent={setContent}
              onChangeTheme={setTheme}
            />
          </div>
          <div className="lg:col-span-7">
            <div className="sticky top-4">
              <DevicePreviewFrame
                templateId={templateId}
                slug={slug || slugify(businessInfo.businessName)}
                businessInfo={businessInfo}
                content={content}
                theme={theme}
                statusLabel="Prévia em tempo real"
              />
            </div>
          </div>
        </div>
      )}

      {/* ETAPA 4 — Pré-visualização completa */}
      {step === 4 && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#06143B]">
              Etapa 4 — Revise sua landing page em todos os dispositivos
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Alterne entre Desktop, Tablet e Celular para conferir como seus clientes verão a
              página.
            </p>
          </div>
          <DevicePreviewFrame
            templateId={templateId}
            slug={slug || slugify(businessInfo.businessName)}
            businessInfo={businessInfo}
            content={content}
            theme={theme}
            statusLabel="Pronta para publicar"
            heightClass="h-[74vh]"
          />
        </div>
      )}

      {/* ETAPA 5 — Publicação */}
      {step === 5 && (
        <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-extrabold text-[#06143B]">
            Etapa 5 — Defina o endereço e publique
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Escolha o endereço público da sua landing page. Qualquer pessoa com o link poderá
            acessar sem precisar fazer login.
          </p>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="pub-name" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                Nome interno da página *
              </label>
              <input
                id="pub-name"
                type="text"
                value={pageName}
                onChange={(e) => setPageName(e.target.value)}
                placeholder="Ex.: Página Principal - Barbearia"
                className={wizardInputClass}
              />
            </div>

            <div>
              <label htmlFor="pub-slug" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                Endereço público (URL) *
              </label>
              <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-[#F4F7FB] focus-within:border-[#087CFF] focus-within:bg-white">
                <span className="border-r border-slate-200 px-3.5 py-2.5 font-mono text-xs text-slate-500">
                  /p/
                </span>
                <input
                  id="pub-slug"
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(slugify(e.target.value))}
                  placeholder="nome-do-negocio"
                  className="w-full bg-transparent px-3 py-2.5 font-mono text-sm text-[#06143B] outline-none"
                />
              </div>

              <div className="mt-2 text-xs">
                {slugCheck.checking && (
                  <span className="text-slate-500">Verificando disponibilidade...</span>
                )}
                {!slugCheck.checking && slugCheck.available === true && (
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Endereço disponível! Seu link será /p/{slugify(slug)}
                  </span>
                )}
                {!slugCheck.checking && slugCheck.available === false && (
                  <div className="space-y-1 text-red-600">
                    <p className="font-semibold">{slugCheck.error}</p>
                    {slugCheck.suggestion && (
                      <button
                        type="button"
                        onClick={() => setSlug(slugCheck.suggestion!)}
                        className="font-bold text-[#087CFF] underline"
                      >
                        Usar sugestão disponível: /p/{slugCheck.suggestion}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F4F7FB] p-4 text-xs text-slate-600">
              <p className="font-bold text-[#06143B]">Resumo antes de publicar:</p>
              <ul className="mt-2 space-y-1">
                <li>
                  <strong>Negócio:</strong> {businessInfo.businessName} ({businessInfo.segment})
                </li>
                <li>
                  <strong>Serviços listados:</strong> {content.services.length}
                </li>
                <li>
                  <strong>WhatsApp ativo:</strong>{" "}
                  {content.showWhatsappButton && (businessInfo.whatsapp || businessInfo.phone)
                    ? "Sim"
                    : "Não configurado ainda (você pode ativar depois)"}
                </li>
                <li>
                  <strong>Formulário de captação:</strong>{" "}
                  {content.showContactForm ? "Ativado" : "Desativado"}
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button
                type="button"
                disabled={saving || slugCheck.available === false}
                onClick={() => handleSavePage("PUBLISHED")}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:opacity-95 disabled:opacity-50"
              >
                <Globe className="h-4 w-4" />
                {saving ? "Publicando..." : "Publicar página agora"}
              </button>
              <button
                type="button"
                disabled={saving || slugCheck.available === false}
                onClick={() => handleSavePage("DRAFT")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-[#06143B] transition hover:bg-[#F4F7FB] disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                Salvar como rascunho
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rodapé de navegação do assistente */}
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <button
          type="button"
          disabled={step === 1}
          onClick={() => {
            setStepError(null);
            setStep((s) => Math.max(1, s - 1));
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-[#F4F7FB] disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar etapa
        </button>

        {step < 5 && (
          <button
            type="button"
            onClick={handleNextStep}
            className="inline-flex items-center gap-2 rounded-xl bg-[#06143B] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#087CFF]"
          >
            Próxima etapa
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

const wizardInputClass =
  "w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-2.5 text-sm text-[#07151D] transition focus:border-[#087CFF] focus:bg-white";

