"use client";

import React, { useState } from "react";
import {
  Type,
  Briefcase,
  Image as ImageIcon,
  Palette,
  Layers,
  PhoneCall,
  Sparkles,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Upload,
  Wand2,
} from "lucide-react";
import {
  BusinessInfo,
  ContentSuggestions,
  LandingPageContent,
  LandingPageTheme,
  SectionId,
} from "@/types/landing-page";

interface PageEditorPanelProps {
  businessInfo: BusinessInfo;
  content: LandingPageContent;
  theme: LandingPageTheme;
  onChangeBusinessInfo: (next: BusinessInfo) => void;
  onChangeContent: (next: LandingPageContent) => void;
  onChangeTheme: (next: LandingPageTheme) => void;
}

type EditorTab = "textos" | "servicos" | "imagens" | "cores" | "secoes" | "contato";

const SECTION_LABELS: Record<SectionId, string> = {
  hero: "Seção Principal (Hero)",
  about: "Sobre o Negócio",
  services: "Serviços e Produtos",
  cta: "Chamada para Ação (Banner)",
  contact: "Contato e Formulário",
};

const COLOR_PRESETS: Array<{ name: string; theme: Partial<LandingPageTheme> }> = [
  {
    name: "Dev Up Azul",
    theme: {
      primaryColor: "#06143B",
      secondaryColor: "#087CFF",
      accentColor: "#00D9E8",
      backgroundColor: "#FFFFFF",
      surfaceColor: "#F4F7FB",
      textColor: "#07151D",
    },
  },
  {
    name: "Noturno Premium",
    theme: {
      primaryColor: "#06143B",
      secondaryColor: "#087CFF",
      accentColor: "#00D9E8",
      backgroundColor: "#07151D",
      surfaceColor: "#0F2233",
      textColor: "#FFFFFF",
    },
  },
  {
    name: "Elegância Violeta",
    theme: {
      primaryColor: "#6D28D9",
      secondaryColor: "#EC4899",
      accentColor: "#00D9E8",
      backgroundColor: "#FDFBFF",
      surfaceColor: "#F5F3FF",
      textColor: "#1E1B4B",
    },
  },
  {
    name: "Gastronomia Quente",
    theme: {
      primaryColor: "#B45309",
      secondaryColor: "#EA580C",
      accentColor: "#F59E0B",
      backgroundColor: "#FFFDF8",
      surfaceColor: "#FEF3C7",
      textColor: "#291807",
    },
  },
  {
    name: "Verde Confiança",
    theme: {
      primaryColor: "#065F46",
      secondaryColor: "#10B981",
      accentColor: "#34D399",
      backgroundColor: "#FFFFFF",
      surfaceColor: "#ECFDF5",
      textColor: "#064E3B",
    },
  },
];

export function PageEditorPanel({
  businessInfo,
  content,
  theme,
  onChangeBusinessInfo,
  onChangeContent,
  onChangeTheme,
}: PageEditorPanelProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>("textos");
  const [suggestions, setSuggestions] = useState<ContentSuggestions | null>(null);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [uploadingField, setUploadingField] = useState<"hero" | "about" | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function handleGenerateSuggestions() {
    setLoadingSuggestions(true);
    try {
      const res = await fetch("/api/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(businessInfo),
      });
      if (res.ok) {
        const data = await res.json();
        setSuggestions(data);
      }
    } finally {
      setLoadingSuggestions(false);
    }
  }

  async function handleImageUpload(
    field: "heroImageUrl" | "aboutImageUrl",
    file: File | undefined
  ) {
    if (!file) return;
    setUploadError(null);
    setUploadingField(field === "heroImageUrl" ? "hero" : "about");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || "Não foi possível enviar a imagem.");
      } else {
        onChangeContent({ ...content, [field]: data.url });
      }
    } catch {
      setUploadError("Erro de rede ao enviar a imagem.");
    } finally {
      setUploadingField(null);
    }
  }

  function addService() {
    onChangeContent({
      ...content,
      services: [
        ...content.services,
        {
          id: `srv-${Date.now()}`,
          title: "Novo serviço",
          description: "Descreva os benefícios deste serviço para seus clientes.",
          price: "",
          highlight: "",
        },
      ],
    });
  }

  function updateService(index: number, patch: Partial<LandingPageContent["services"][number]>) {
    const next = content.services.map((item, idx) =>
      idx === index ? { ...item, ...patch } : item
    );
    onChangeContent({ ...content, services: next });
  }

  function removeService(index: number) {
    onChangeContent({
      ...content,
      services: content.services.filter((_, idx) => idx !== index),
    });
  }

  function moveSection(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= content.sectionOrder.length) return;
    const copy = [...content.sectionOrder];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    onChangeContent({ ...content, sectionOrder: copy });
  }

  function toggleSectionVisibility(id: SectionId) {
    if (id === "hero") return; // Mantém a seção principal sempre visível
    const hidden = content.hiddenSections || [];
    const next = hidden.includes(id)
      ? hidden.filter((s) => s !== id)
      : [...hidden, id];
    onChangeContent({ ...content, hiddenSections: next });
  }

  const tabs: Array<{ id: EditorTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: "textos", label: "Textos", icon: Type },
    { id: "servicos", label: "Serviços", icon: Briefcase },
    { id: "imagens", label: "Imagens", icon: ImageIcon },
    { id: "cores", label: "Cores", icon: Palette },
    { id: "secoes", label: "Seções", icon: Layers },
    { id: "contato", label: "Contato", icon: PhoneCall },
  ];

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Navegação por abas */}
      <div
        className="flex flex-wrap gap-1 border-b border-slate-200 bg-[#F4F7FB] p-2 rounded-t-2xl"
        role="tablist"
        aria-label="Seções de personalização"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                isActive
                  ? "bg-[#06143B] text-white shadow-xs"
                  : "text-slate-600 hover:bg-white hover:text-[#06143B]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Barra de sugestões automáticas */}
      <div className="border-b border-slate-100 bg-gradient-to-r from-[#087CFF]/5 to-[#00D9E8]/10 px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#06143B]">
            <Sparkles className="h-4 w-4 text-[#087CFF]" />
            <span>Sugestões automáticas para {businessInfo.segment || "seu negócio"}</span>
          </div>
          <button
            type="button"
            disabled={loadingSuggestions}
            onClick={handleGenerateSuggestions}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#087CFF] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#0667D6] disabled:opacity-60"
          >
            <Wand2 className="h-3.5 w-3.5" />
            {loadingSuggestions ? "Gerando..." : suggestions ? "Atualizar ideias" : "Gerar sugestões"}
          </button>
        </div>

        {suggestions && (
          <div className="mt-3 space-y-3 rounded-xl border border-[#087CFF]/20 bg-white p-3 text-xs">
            <div>
              <p className="font-bold text-[#06143B]">Títulos sugeridos (clique para aplicar):</p>
              <div className="mt-1.5 flex flex-col gap-1.5">
                {suggestions.titles.map((title, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onChangeContent({ ...content, heroTitle: title })}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-left text-slate-700 transition hover:border-[#087CFF] hover:bg-[#F4F7FB]"
                  >
                    {title}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-bold text-[#06143B]">Chamadas para botão:</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {suggestions.ctas.map((cta, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      onChangeContent({
                        ...content,
                        heroCtaText: cta,
                        ctaButtonText: cta,
                      })
                    }
                    className="rounded-full border border-[#087CFF]/30 bg-[#087CFF]/5 px-2.5 py-1 font-semibold text-[#087CFF] hover:bg-[#087CFF] hover:text-white"
                  >
                    {cta}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  onChangeContent({
                    ...content,
                    heroTitle: suggestions.titles[0] || content.heroTitle,
                    heroSubtitle: suggestions.subtitles[0] || content.heroSubtitle,
                    aboutDescription: suggestions.descriptions[0] || content.aboutDescription,
                    heroCtaText: suggestions.ctas[0] || content.heroCtaText,
                    ctaButtonText: suggestions.ctas[0] || content.ctaButtonText,
                    services: suggestions.services,
                    whatsappMessage: suggestions.whatsappMessage,
                  })
                }
                className="rounded-lg bg-[#06143B] px-3 py-1.5 font-bold text-white hover:bg-[#087CFF]"
              >
                Aplicar pacote completo sugerido
              </button>
              <button
                type="button"
                onClick={() => setSuggestions(null)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-600 hover:bg-slate-50"
              >
                Ocultar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Conteúdo das abas */}
      <div className="space-y-5 p-4 sm:p-5">
        {activeTab === "textos" && (
          <div className="space-y-4">
            <Field label="Nome do negócio">
              <input
                type="text"
                value={businessInfo.businessName}
                onChange={(e) =>
                  onChangeBusinessInfo({ ...businessInfo, businessName: e.target.value })
                }
                className={inputClass}
              />
            </Field>
            <Field label="Selo de destaque (acima do título)">
              <input
                type="text"
                value={content.heroBadge}
                onChange={(e) => onChangeContent({ ...content, heroBadge: e.target.value })}
                placeholder="Ex.: Atendimento com hora marcada"
                className={inputClass}
              />
            </Field>
            <Field label="Título principal">
              <textarea
                rows={2}
                value={content.heroTitle}
                onChange={(e) => onChangeContent({ ...content, heroTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Subtítulo">
              <textarea
                rows={3}
                value={content.heroSubtitle}
                onChange={(e) => onChangeContent({ ...content, heroSubtitle: e.target.value })}
                className={inputClass}
              />
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Texto do botão principal">
                <input
                  type="text"
                  value={content.heroCtaText}
                  onChange={(e) => onChangeContent({ ...content, heroCtaText: e.target.value })}
                  className={inputClass}
                />
              </Field>
              <Field label="Botão secundário (opcional)">
                <input
                  type="text"
                  value={content.heroSecondaryCtaText || ""}
                  onChange={(e) =>
                    onChangeContent({ ...content, heroSecondaryCtaText: e.target.value })
                  }
                  className={inputClass}
                />
              </Field>
            </div>

            <hr className="border-slate-100" />

            <Field label="Título da seção Sobre">
              <input
                type="text"
                value={content.aboutTitle}
                onChange={(e) => onChangeContent({ ...content, aboutTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Descrição do negócio">
              <textarea
                rows={4}
                value={content.aboutDescription}
                onChange={(e) =>
                  onChangeContent({ ...content, aboutDescription: e.target.value })
                }
                className={inputClass}
              />
            </Field>
            <Field label="Diferenciais (um por linha)">
              <textarea
                rows={3}
                value={(content.aboutHighlights || []).join("\n")}
                onChange={(e) =>
                  onChangeContent({
                    ...content,
                    aboutHighlights: e.target.value.split("\n").slice(0, 6),
                  })
                }
                className={inputClass}
              />
            </Field>

            <hr className="border-slate-100" />

            <Field label="Título da faixa de chamada (CTA)">
              <input
                type="text"
                value={content.ctaTitle}
                onChange={(e) => onChangeContent({ ...content, ctaTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Subtítulo da faixa de chamada">
              <input
                type="text"
                value={content.ctaSubtitle}
                onChange={(e) => onChangeContent({ ...content, ctaSubtitle: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Texto do botão da faixa de chamada">
              <input
                type="text"
                value={content.ctaButtonText}
                onChange={(e) => onChangeContent({ ...content, ctaButtonText: e.target.value })}
                className={inputClass}
              />
            </Field>
          </div>
        )}

        {activeTab === "servicos" && (
          <div className="space-y-4">
            <Field label="Título da seção de serviços">
              <input
                type="text"
                value={content.servicesTitle}
                onChange={(e) => onChangeContent({ ...content, servicesTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Subtítulo da seção de serviços">
              <input
                type="text"
                value={content.servicesSubtitle}
                onChange={(e) =>
                  onChangeContent({ ...content, servicesSubtitle: e.target.value })
                }
                className={inputClass}
              />
            </Field>

            <div className="space-y-3">
              {content.services.map((srv, idx) => (
                <div
                  key={srv.id}
                  className="rounded-xl border border-slate-200 bg-[#F4F7FB]/70 p-3.5 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#06143B]">
                      Serviço #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeService(idx)}
                      className="rounded-lg p-1 text-red-600 hover:bg-red-50"
                      aria-label={`Remover serviço ${srv.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={srv.title}
                    onChange={(e) => updateService(idx, { title: e.target.value })}
                    placeholder="Nome do serviço"
                    className={inputClass}
                  />
                  <textarea
                    rows={2}
                    value={srv.description}
                    onChange={(e) => updateService(idx, { description: e.target.value })}
                    placeholder="Descrição curta"
                    className={inputClass}
                  />
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      type="text"
                      value={srv.price || ""}
                      onChange={(e) => updateService(idx, { price: e.target.value })}
                      placeholder="Preço (opcional, ex.: R$ 50)"
                      className={inputClass}
                    />
                    <input
                      type="text"
                      value={srv.highlight || ""}
                      onChange={(e) => updateService(idx, { highlight: e.target.value })}
                      placeholder="Etiqueta (ex.: Mais pedido)"
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addService}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#087CFF] bg-[#087CFF]/5 py-2.5 text-xs font-bold text-[#087CFF] transition hover:bg-[#087CFF]/10"
            >
              <Plus className="h-4 w-4" />
              Adicionar serviço ou produto
            </button>
          </div>
        )}

        {activeTab === "imagens" && (
          <div className="space-y-5">
            {uploadError && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {uploadError}
              </div>
            )}

            <div className="rounded-xl border border-slate-200 bg-[#F4F7FB]/60 p-4 space-y-3">
              <p className="text-xs font-bold text-[#06143B]">Imagem principal (Topo / Hero)</p>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#06143B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#087CFF]">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadingField === "hero" ? "Enviando..." : "Enviar do computador"}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => handleImageUpload("heroImageUrl", e.target.files?.[0])}
                  />
                </label>
                {content.heroImageUrl && (
                  <button
                    type="button"
                    onClick={() => onChangeContent({ ...content, heroImageUrl: "" })}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    Remover imagem
                  </button>
                )}
              </div>
              <Field label="Ou cole a URL da imagem (HTTPS)">
                <input
                  type="url"
                  value={content.heroImageUrl || ""}
                  onChange={(e) =>
                    onChangeContent({ ...content, heroImageUrl: e.target.value })
                  }
                  placeholder="https://..."
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F4F7FB]/60 p-4 space-y-3">
              <p className="text-xs font-bold text-[#06143B]">Imagem da seção Sobre (opcional)</p>
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#06143B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#087CFF]">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadingField === "about" ? "Enviando..." : "Enviar do computador"}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => handleImageUpload("aboutImageUrl", e.target.files?.[0])}
                  />
                </label>
                {content.aboutImageUrl && (
                  <button
                    type="button"
                    onClick={() => onChangeContent({ ...content, aboutImageUrl: "" })}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    Remover imagem
                  </button>
                )}
              </div>
              <Field label="Ou cole a URL da imagem (HTTPS)">
                <input
                  type="url"
                  value={content.aboutImageUrl || ""}
                  onChange={(e) =>
                    onChangeContent({ ...content, aboutImageUrl: e.target.value })
                  }
                  placeholder="https://..."
                  className={inputClass}
                />
              </Field>
            </div>
            <p className="text-[11px] text-slate-500">
              Formatos aceitos para upload: PNG, JPG ou WebP com tamanho máximo de 3 MB.
            </p>
          </div>
        )}

        {activeTab === "cores" && (
          <div className="space-y-5">
            <div>
              <p className="mb-2 text-xs font-bold text-[#06143B]">Paletas prontas</p>
              <div className="grid grid-cols-2 gap-2">
                {COLOR_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => onChangeTheme({ ...theme, ...preset.theme })}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 p-2 text-left text-xs font-semibold text-[#06143B] transition hover:border-[#087CFF] hover:bg-[#F4F7FB]"
                  >
                    <span className="flex shrink-0 -space-x-1">
                      <span
                        className="h-4 w-4 rounded-full border border-white"
                        style={{ backgroundColor: preset.theme.primaryColor }}
                      />
                      <span
                        className="h-4 w-4 rounded-full border border-white"
                        style={{ backgroundColor: preset.theme.secondaryColor }}
                      />
                      <span
                        className="h-4 w-4 rounded-full border border-white"
                        style={{ backgroundColor: preset.theme.accentColor }}
                      />
                    </span>
                    <span className="truncate">{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <ColorPicker
                label="Cor primária"
                value={theme.primaryColor}
                onChange={(v) => onChangeTheme({ ...theme, primaryColor: v })}
              />
              <ColorPicker
                label="Cor dos botões"
                value={theme.secondaryColor}
                onChange={(v) => onChangeTheme({ ...theme, secondaryColor: v })}
              />
              <ColorPicker
                label="Cor de destaque"
                value={theme.accentColor}
                onChange={(v) => onChangeTheme({ ...theme, accentColor: v })}
              />
              <ColorPicker
                label="Fundo da página"
                value={theme.backgroundColor}
                onChange={(v) => onChangeTheme({ ...theme, backgroundColor: v })}
              />
              <ColorPicker
                label="Fundo dos cards"
                value={theme.surfaceColor}
                onChange={(v) => onChangeTheme({ ...theme, surfaceColor: v })}
              />
              <ColorPicker
                label="Cor do texto"
                value={theme.textColor}
                onChange={(v) => onChangeTheme({ ...theme, textColor: v })}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Fonte principal">
                <select
                  value={theme.fontFamily}
                  onChange={(e) =>
                    onChangeTheme({
                      ...theme,
                      fontFamily: e.target.value as "inter" | "poppins",
                    })
                  }
                  className={inputClass}
                >
                  <option value="poppins">Poppins (moderna e expressiva)</option>
                  <option value="inter">Inter (limpa e corporativa)</option>
                </select>
              </Field>
              <Field label="Formato dos botões">
                <select
                  value={theme.buttonStyle}
                  onChange={(e) =>
                    onChangeTheme({
                      ...theme,
                      buttonStyle: e.target.value as "rounded" | "pill" | "sharp",
                    })
                  }
                  className={inputClass}
                >
                  <option value="rounded">Arredondado</option>
                  <option value="pill">Pílula (totalmente redondo)</option>
                  <option value="sharp">Reto e discreto</option>
                </select>
              </Field>
            </div>
          </div>
        )}

        {activeTab === "secoes" && (
          <div className="space-y-3">
            <p className="text-xs text-slate-600">
              Reorganize a ordem das seções da sua landing page ou oculte blocos que você não
              precisa no momento.
            </p>
            {content.sectionOrder.map((secId, idx) => {
              const isHidden = content.hiddenSections?.includes(secId);
              return (
                <div
                  key={secId}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F4F7FB]/70 px-3.5 py-2.5"
                >
                  <span
                    className={`text-xs font-semibold ${
                      isHidden ? "text-slate-400 line-through" : "text-[#06143B]"
                    }`}
                  >
                    {idx + 1}. {SECTION_LABELS[secId]}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveSection(idx, -1)}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                      aria-label={`Mover ${SECTION_LABELS[secId]} para cima`}
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === content.sectionOrder.length - 1}
                      onClick={() => moveSection(idx, 1)}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                      aria-label={`Mover ${SECTION_LABELS[secId]} para baixo`}
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    {secId !== "hero" && (
                      <button
                        type="button"
                        onClick={() => toggleSectionVisibility(secId)}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100"
                        aria-label={isHidden ? "Exibir seção" : "Ocultar seção"}
                      >
                        {isHidden ? (
                          <EyeOff className="h-3.5 w-3.5 text-amber-600" />
                        ) : (
                          <Eye className="h-3.5 w-3.5 text-emerald-600" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "contato" && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="WhatsApp (com DDD)">
                <input
                  type="tel"
                  value={businessInfo.whatsapp || ""}
                  onChange={(e) =>
                    onChangeBusinessInfo({ ...businessInfo, whatsapp: e.target.value })
                  }
                  placeholder="(11) 99999-9999"
                  className={inputClass}
                />
              </Field>
              <Field label="Telefone (opcional)">
                <input
                  type="tel"
                  value={businessInfo.phone || ""}
                  onChange={(e) =>
                    onChangeBusinessInfo({ ...businessInfo, phone: e.target.value })
                  }
                  placeholder="(11) 3333-3333"
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Mensagem pré-definida do WhatsApp">
              <textarea
                rows={2}
                value={content.whatsappMessage}
                onChange={(e) =>
                  onChangeContent({ ...content, whatsappMessage: e.target.value })
                }
                className={inputClass}
              />
            </Field>

            <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-[#F4F7FB] p-3.5 text-xs font-semibold text-[#06143B]">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={content.showWhatsappButton}
                  onChange={(e) =>
                    onChangeContent({ ...content, showWhatsappButton: e.target.checked })
                  }
                  className="h-4 w-4 rounded accent-[#087CFF]"
                />
                Exibir botões de WhatsApp na página
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={content.showContactForm}
                  onChange={(e) =>
                    onChangeContent({ ...content, showContactForm: e.target.checked })
                  }
                  className="h-4 w-4 rounded accent-[#087CFF]"
                />
                Exibir formulário de captação de clientes
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="E-mail de contato">
                <input
                  type="email"
                  value={businessInfo.email || ""}
                  onChange={(e) =>
                    onChangeBusinessInfo({ ...businessInfo, email: e.target.value })
                  }
                  placeholder="contato@seunegocio.com"
                  className={inputClass}
                />
              </Field>
              <Field label="Cidade / Região">
                <input
                  type="text"
                  value={businessInfo.city || ""}
                  onChange={(e) =>
                    onChangeBusinessInfo({ ...businessInfo, city: e.target.value })
                  }
                  placeholder="Ex.: São Paulo - SP"
                  className={inputClass}
                />
              </Field>
            </div>

            <hr className="border-slate-100" />
            <p className="text-xs font-bold text-[#06143B]">Redes sociais</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Instagram">
                <input
                  type="text"
                  value={businessInfo.socialLinks?.instagram || ""}
                  onChange={(e) =>
                    onChangeBusinessInfo({
                      ...businessInfo,
                      socialLinks: {
                        ...businessInfo.socialLinks,
                        instagram: e.target.value,
                      },
                    })
                  }
                  placeholder="@seunegocio ou link completo"
                  className={inputClass}
                />
              </Field>
              <Field label="Facebook">
                <input
                  type="text"
                  value={businessInfo.socialLinks?.facebook || ""}
                  onChange={(e) =>
                    onChangeBusinessInfo({
                      ...businessInfo,
                      socialLinks: {
                        ...businessInfo.socialLinks,
                        facebook: e.target.value,
                      },
                    })
                  }
                  placeholder="https://facebook.com/..."
                  className={inputClass}
                />
              </Field>
              <Field label="LinkedIn">
                <input
                  type="text"
                  value={businessInfo.socialLinks?.linkedin || ""}
                  onChange={(e) =>
                    onChangeBusinessInfo({
                      ...businessInfo,
                      socialLinks: {
                        ...businessInfo.socialLinks,
                        linkedin: e.target.value,
                      },
                    })
                  }
                  placeholder="https://linkedin.com/in/..."
                  className={inputClass}
                />
              </Field>
              <Field label="Outro site (opcional)">
                <input
                  type="text"
                  value={businessInfo.socialLinks?.website || ""}
                  onChange={(e) =>
                    onChangeBusinessInfo({
                      ...businessInfo,
                      socialLinks: {
                        ...businessInfo.socialLinks,
                        website: e.target.value,
                      },
                    })
                  }
                  placeholder="https://..."
                  className={inputClass}
                />
              </Field>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-3 py-2 text-xs text-[#07151D] transition focus:border-[#087CFF] focus:bg-white";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-[#06143B]">{label}</span>
      {children}
    </label>
  );
}

function ColorPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F4F7FB] px-3 py-2">
      <span className="text-xs font-semibold text-[#06143B]">{label}</span>
      <span className="flex items-center gap-1.5">
        <span className="font-mono text-[10px] text-slate-500">{value}</span>
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
        />
      </span>
    </label>
  );
}

