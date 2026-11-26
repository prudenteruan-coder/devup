"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  Globe,
  Instagram,
  Facebook,
  Linkedin,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import {
  BusinessInfo,
  LandingPageContent,
  LandingPageTheme,
  SectionId,
  TemplateId,
} from "@/types/landing-page";
import { getTemplateById } from "@/lib/templates";
import { buildWhatsAppLink, sanitizeImageUrl, sanitizeUrl } from "@/lib/slug";

interface LandingPageRendererProps {
  templateId: TemplateId;
  slug?: string;
  businessInfo: BusinessInfo;
  content: LandingPageContent;
  theme: LandingPageTheme;
  isPreview?: boolean;
}

export function LandingPageRenderer({
  templateId,
  slug,
  businessInfo,
  content,
  theme,
  isPreview = false,
}: LandingPageRendererProps) {
  const template = getTemplateById(templateId);
  const variant = template.layoutVariant;
  const isDarkBg = isColorDark(theme.backgroundColor);

  const [leadForm, setLeadForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    consent: true,
    website_hp: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const whatsappUrl = buildWhatsAppLink(
    businessInfo.whatsapp || businessInfo.phone,
    content.whatsappMessage
  );

  const buttonRadiusClass =
    theme.buttonStyle === "pill"
      ? "rounded-full"
      : theme.buttonStyle === "sharp"
        ? "rounded-md"
        : "rounded-xl";

  const fontClass =
    theme.fontFamily === "poppins"
      ? "font-[family-name:var(--font-poppins)]"
      : "font-[family-name:var(--font-inter)]";

  const heroImage = sanitizeImageUrl(content.heroImageUrl);
  const aboutImage = sanitizeImageUrl(content.aboutImageUrl);

  const socialItems = [
    {
      key: "instagram",
      label: "Instagram",
      url: sanitizeUrl(
        businessInfo.socialLinks?.instagram?.startsWith("@")
          ? `https://instagram.com/${businessInfo.socialLinks.instagram.slice(1)}`
          : businessInfo.socialLinks?.instagram
      ),
      icon: Instagram,
    },
    {
      key: "facebook",
      label: "Facebook",
      url: sanitizeUrl(businessInfo.socialLinks?.facebook),
      icon: Facebook,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      url: sanitizeUrl(businessInfo.socialLinks?.linkedin),
      icon: Linkedin,
    },
    {
      key: "website",
      label: "Site",
      url: sanitizeUrl(businessInfo.socialLinks?.website),
      icon: Globe,
    },
  ].filter((item) => Boolean(item.url));

  const defaultOrder: SectionId[] = ["hero", "about", "services", "cta", "contact"];
  const visibleSections: SectionId[] = (
    content.sectionOrder?.length ? content.sectionOrder : defaultOrder
  ).filter((s) => !content.hiddenSections?.includes(s));

  async function handleLeadSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitState(null);

    if (isPreview || !slug) {
      setSubmitState({
        type: "success",
        text: "Modo de pré-visualização: quando publicada, esta mensagem será salva no painel Contatos da sua conta.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/public/pages/${encodeURIComponent(slug)}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitState({
          type: "error",
          text: data.error || "Não foi possível enviar sua mensagem.",
        });
      } else {
        setSubmitState({
          type: "success",
          text: data.message || "Mensagem enviada com sucesso!",
        });
        setLeadForm({
          name: "",
          email: "",
          phone: "",
          message: "",
          consent: true,
          website_hp: "",
        });
      }
    } catch {
      setSubmitState({
        type: "error",
        text: "Erro de conexão. Tente novamente em instantes.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const mutedTextColor = isDarkBg ? "rgba(255,255,255,0.74)" : "rgba(7,21,29,0.72)";
  const borderColor = isDarkBg ? "rgba(255,255,255,0.12)" : "rgba(6,20,59,0.1)";

  const renderSection = (section: SectionId) => {
    switch (section) {
      case "hero":
        return (
          <section
            key="hero"
            id="inicio"
            className="relative overflow-hidden px-6 py-16 md:py-24"
            style={{
              background:
                variant === "modern-gradient"
                  ? `linear-gradient(135deg, ${theme.secondaryColor} 0%, ${theme.primaryColor} 65%, ${theme.accentColor} 100%)`
                  : variant === "editorial-dark"
                    ? `radial-gradient(circle at top right, ${theme.secondaryColor}33, transparent 50%), ${theme.backgroundColor}`
                    : variant === "warm-banner"
                      ? `linear-gradient(180deg, ${theme.surfaceColor} 0%, ${theme.backgroundColor} 100%)`
                      : theme.backgroundColor,
              color: variant === "modern-gradient" ? "#FFFFFF" : theme.textColor,
            }}
          >
            <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-12">
              <div
                className={
                  variant === "elegant-soft"
                    ? "md:col-span-12 mx-auto max-w-3xl text-center"
                    : "md:col-span-7"
                }
              >
                {content.heroBadge && (
                  <span
                    className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide"
                    style={{
                      backgroundColor:
                        variant === "modern-gradient"
                          ? "rgba(255,255,255,0.16)"
                          : `${theme.secondaryColor}1A`,
                      color:
                        variant === "modern-gradient"
                          ? "#FFFFFF"
                          : isDarkBg
                            ? theme.accentColor
                            : theme.secondaryColor,
                      border: `1px solid ${variant === "modern-gradient" ? "rgba(255,255,255,0.28)" : `${theme.secondaryColor}33`}`,
                    }}
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {content.heroBadge}
                  </span>
                )}

                <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                  {content.heroTitle || businessInfo.businessName}
                </h1>

                {content.heroSubtitle && (
                  <p
                    className="mt-5 text-base leading-relaxed sm:text-lg"
                    style={{
                      color:
                        variant === "modern-gradient"
                          ? "rgba(255,255,255,0.88)"
                          : mutedTextColor,
                    }}
                  >
                    {content.heroSubtitle}
                  </p>
                )}

                <div
                  className={`mt-8 flex flex-wrap gap-3 ${
                    variant === "elegant-soft" ? "justify-center" : "justify-start"
                  }`}
                >
                  {content.showWhatsappButton && whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-95 ${buttonRadiusClass}`}
                      style={{
                        backgroundColor:
                          variant === "modern-gradient"
                            ? "#06143B"
                            : theme.secondaryColor,
                      }}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {content.heroCtaText || "Falar no WhatsApp"}
                    </a>
                  ) : (
                    <a
                      href="#contato"
                      className={`inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-95 ${buttonRadiusClass}`}
                      style={{
                        backgroundColor:
                          variant === "modern-gradient"
                            ? "#06143B"
                            : theme.secondaryColor,
                      }}
                    >
                      {content.heroCtaText || "Entrar em contato"}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}

                  {content.heroSecondaryCtaText && (
                    <a
                      href="#servicos"
                      className={`inline-flex items-center gap-2 border px-6 py-3.5 text-sm font-semibold transition hover:opacity-85 ${buttonRadiusClass}`}
                      style={{
                        borderColor:
                          variant === "modern-gradient"
                            ? "rgba(255,255,255,0.45)"
                            : borderColor,
                        color:
                          variant === "modern-gradient" ? "#FFFFFF" : theme.textColor,
                      }}
                    >
                      {content.heroSecondaryCtaText}
                    </a>
                  )}
                </div>

                {businessInfo.city && (
                  <p
                    className={`mt-6 inline-flex items-center gap-1.5 text-xs font-medium ${
                      variant === "elegant-soft" ? "justify-center" : ""
                    }`}
                    style={{
                      color:
                        variant === "modern-gradient"
                          ? "rgba(255,255,255,0.8)"
                          : mutedTextColor,
                    }}
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Atendendo em {businessInfo.city}
                  </p>
                )}
              </div>

              {variant !== "elegant-soft" && (
                <div className="md:col-span-5">
                  {heroImage ? (
                    <div className="overflow-hidden rounded-2xl border shadow-2xl" style={{ borderColor }}>
                      <img
                        src={heroImage}
                        alt={`Imagem principal de ${businessInfo.businessName}`}
                        className="h-72 w-full object-cover sm:h-80"
                      />
                    </div>
                  ) : (
                    <div
                      className="rounded-2xl border p-6 shadow-xl backdrop-blur-sm"
                      style={{
                        backgroundColor:
                          variant === "modern-gradient"
                            ? "rgba(255,255,255,0.12)"
                            : theme.surfaceColor,
                        borderColor:
                          variant === "modern-gradient"
                            ? "rgba(255,255,255,0.22)"
                            : borderColor,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2 pb-4 border-b" style={{ borderColor }}>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider opacity-70">
                            {businessInfo.segment}
                          </p>
                          <p className="mt-1 text-lg font-bold">
                            {businessInfo.businessName}
                          </p>
                        </div>
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                          style={{ backgroundColor: theme.secondaryColor }}
                        >
                          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed opacity-85">
                        {businessInfo.description}
                      </p>
                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div
                          className="rounded-xl p-3 text-xs"
                          style={{
                            backgroundColor:
                              variant === "modern-gradient"
                                ? "rgba(6,20,59,0.28)"
                                : `${theme.secondaryColor}12`,
                          }}
                        >
                          <p className="font-semibold opacity-70">Destaque</p>
                          <p className="mt-1 font-bold line-clamp-2">
                            {businessInfo.mainService}
                          </p>
                        </div>
                        <div
                          className="rounded-xl p-3 text-xs"
                          style={{
                            backgroundColor:
                              variant === "modern-gradient"
                                ? "rgba(6,20,59,0.28)"
                                : `${theme.accentColor}1A`,
                          }}
                        >
                          <p className="font-semibold opacity-70">Atendimento</p>
                          <p className="mt-1 font-bold">
                            {businessInfo.city || "Rápido e personalizado"}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {variant === "elegant-soft" && heroImage && (
                <div className="md:col-span-12 mx-auto mt-2 w-full max-w-4xl overflow-hidden rounded-3xl border shadow-xl" style={{ borderColor }}>
                  <img
                    src={heroImage}
                    alt={`Imagem de destaque de ${businessInfo.businessName}`}
                    className="h-72 w-full object-cover sm:h-96"
                  />
                </div>
              )}
            </div>
          </section>
        );

      case "about":
        return (
          <section
            key="about"
            id="sobre"
            className="px-6 py-16"
            style={{
              backgroundColor: theme.surfaceColor,
              color: theme.textColor,
            }}
          >
            <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-12">
              <div className={aboutImage ? "md:col-span-7" : "md:col-span-12 max-w-3xl"}>
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: isDarkBg ? theme.accentColor : theme.secondaryColor }}
                >
                  Sobre {businessInfo.businessName}
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  {content.aboutTitle}
                </h2>
                <p
                  className="mt-4 text-base leading-relaxed"
                  style={{ color: mutedTextColor }}
                >
                  {content.aboutDescription || businessInfo.description}
                </p>

                {content.aboutHighlights?.length > 0 && (
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {content.aboutHighlights.filter(Boolean).map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl border p-3.5 text-sm font-medium"
                        style={{
                          backgroundColor: theme.backgroundColor,
                          borderColor,
                        }}
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: theme.secondaryColor }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {aboutImage && (
                <div className="md:col-span-5">
                  <div className="overflow-hidden rounded-2xl border shadow-lg" style={{ borderColor }}>
                    <img
                      src={aboutImage}
                      alt={`Sobre ${businessInfo.businessName}`}
                      className="h-72 w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </section>
        );

      case "services":
        return (
          <section
            key="services"
            id="servicos"
            className="px-6 py-16"
            style={{
              backgroundColor: theme.backgroundColor,
              color: theme.textColor,
            }}
          >
            <div className="mx-auto max-w-6xl">
              <div className="max-w-2xl">
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: isDarkBg ? theme.accentColor : theme.secondaryColor }}
                >
                  Soluções
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  {content.servicesTitle}
                </h2>
                {content.servicesSubtitle && (
                  <p className="mt-3 text-base" style={{ color: mutedTextColor }}>
                    {content.servicesSubtitle}
                  </p>
                )}
              </div>

              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {content.services.map((service) => (
                  <article
                    key={service.id}
                    className="flex flex-col justify-between rounded-2xl border p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                    style={{
                      backgroundColor: theme.surfaceColor,
                      borderColor,
                    }}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-bold">{service.title}</h3>
                        {service.highlight && (
                          <span
                            className="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                            style={{ backgroundColor: theme.secondaryColor }}
                          >
                            {service.highlight}
                          </span>
                        )}
                      </div>
                      <p
                        className="mt-3 text-sm leading-relaxed"
                        style={{ color: mutedTextColor }}
                      >
                        {service.description}
                      </p>
                    </div>
                    {service.price && (
                      <div
                        className="mt-5 border-t pt-4 text-sm font-bold"
                        style={{
                          borderColor,
                          color: isDarkBg ? theme.accentColor : theme.primaryColor,
                        }}
                      >
                        {service.price}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
        );

      case "cta":
        return (
          <section key="cta" className="px-6 py-12" style={{ backgroundColor: theme.backgroundColor }}>
            <div
              className="mx-auto max-w-6xl rounded-3xl px-8 py-12 text-center text-white shadow-xl"
              style={{
                background: `linear-gradient(135deg, ${theme.primaryColor} 0%, ${theme.secondaryColor} 100%)`,
              }}
            >
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {content.ctaTitle}
              </h2>
              {content.ctaSubtitle && (
                <p className="mx-auto mt-3 max-w-2xl text-sm text-white/90 sm:text-base">
                  {content.ctaSubtitle}
                </p>
              )}
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                {content.showWhatsappButton && whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 bg-white px-7 py-3.5 text-sm font-bold shadow-md transition hover:bg-slate-100 ${buttonRadiusClass}`}
                    style={{ color: theme.primaryColor }}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {content.ctaButtonText || "Chamar no WhatsApp"}
                  </a>
                ) : (
                  <a
                    href="#contato"
                    className={`inline-flex items-center gap-2 bg-white px-7 py-3.5 text-sm font-bold shadow-md transition hover:bg-slate-100 ${buttonRadiusClass}`}
                    style={{ color: theme.primaryColor }}
                  >
                    {content.ctaButtonText || "Entrar em contato"}
                  </a>
                )}
              </div>
            </div>
          </section>
        );

      case "contact":
        return (
          <section
            key="contact"
            id="contato"
            className="px-6 py-16"
            style={{
              backgroundColor: theme.surfaceColor,
              color: theme.textColor,
            }}
          >
            <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: isDarkBg ? theme.accentColor : theme.secondaryColor }}
                >
                  Contato
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  {content.contactTitle}
                </h2>
                {content.contactSubtitle && (
                  <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: mutedTextColor }}>
                    {content.contactSubtitle}
                  </p>
                )}

                <div className="mt-6 space-y-3 text-sm">
                  {(businessInfo.whatsapp || businessInfo.phone) && (
                    <div className="flex items-center gap-3">
                      <Phone
                        className="h-4 w-4 shrink-0"
                        style={{ color: theme.secondaryColor }}
                        aria-hidden="true"
                      />
                      <span>{businessInfo.whatsapp || businessInfo.phone}</span>
                    </div>
                  )}
                  {businessInfo.email && (
                    <div className="flex items-center gap-3">
                      <Mail
                        className="h-4 w-4 shrink-0"
                        style={{ color: theme.secondaryColor }}
                        aria-hidden="true"
                      />
                      <span>{businessInfo.email}</span>
                    </div>
                  )}
                  {businessInfo.city && (
                    <div className="flex items-center gap-3">
                      <MapPin
                        className="h-4 w-4 shrink-0"
                        style={{ color: theme.secondaryColor }}
                        aria-hidden="true"
                      />
                      <span>{businessInfo.city}</span>
                    </div>
                  )}
                </div>

                {content.showWhatsappButton && whatsappUrl && (
                  <div className="mt-6">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#15803D] ${buttonRadiusClass}`}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Conversar pelo WhatsApp
                    </a>
                  </div>
                )}

                {socialItems.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {socialItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.key}
                          href={item.url!}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={item.label}
                          className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition hover:opacity-80"
                          style={{
                            borderColor,
                            backgroundColor: theme.backgroundColor,
                          }}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.label}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>

              {content.showContactForm && (
                <div className="lg:col-span-7">
                  <form
                    onSubmit={handleLeadSubmit}
                    className="rounded-2xl border p-6 shadow-sm sm:p-8"
                    style={{
                      backgroundColor: theme.backgroundColor,
                      borderColor,
                    }}
                  >
                    {/* Campo honeypot invisível para proteção anti-spam */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website_hp">Não preencha</label>
                      <input
                        id="website_hp"
                        name="website_hp"
                        tabIndex={-1}
                        autoComplete="off"
                        value={leadForm.website_hp}
                        onChange={(e) =>
                          setLeadForm((f) => ({ ...f, website_hp: e.target.value }))
                        }
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="lead-name" className="block text-xs font-semibold mb-1.5">
                          Seu nome *
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          required
                          value={leadForm.name}
                          onChange={(e) =>
                            setLeadForm((f) => ({ ...f, name: e.target.value }))
                          }
                          placeholder="Como podemos chamar você?"
                          className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                          style={{
                            backgroundColor: theme.surfaceColor,
                            borderColor,
                            color: theme.textColor,
                          }}
                        />
                      </div>

                      <div>
                        <label htmlFor="lead-email" className="block text-xs font-semibold mb-1.5">
                          Seu e-mail *
                        </label>
                        <input
                          id="lead-email"
                          type="email"
                          required
                          value={leadForm.email}
                          onChange={(e) =>
                            setLeadForm((f) => ({ ...f, email: e.target.value }))
                          }
                          placeholder="voce@exemplo.com"
                          className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                          style={{
                            backgroundColor: theme.surfaceColor,
                            borderColor,
                            color: theme.textColor,
                          }}
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label htmlFor="lead-phone" className="block text-xs font-semibold mb-1.5">
                        Telefone ou WhatsApp (opcional)
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        value={leadForm.phone}
                        onChange={(e) =>
                          setLeadForm((f) => ({ ...f, phone: e.target.value }))
                        }
                        placeholder="(00) 90000-0000"
                        className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                        style={{
                          backgroundColor: theme.surfaceColor,
                          borderColor,
                          color: theme.textColor,
                        }}
                      />
                    </div>

                    <div className="mt-4">
                      <label htmlFor="lead-message" className="block text-xs font-semibold mb-1.5">
                        Mensagem *
                      </label>
                      <textarea
                        id="lead-message"
                        rows={4}
                        required
                        value={leadForm.message}
                        onChange={(e) =>
                          setLeadForm((f) => ({ ...f, message: e.target.value }))
                        }
                        placeholder="Conte como podemos ajudar você..."
                        className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition"
                        style={{
                          backgroundColor: theme.surfaceColor,
                          borderColor,
                          color: theme.textColor,
                        }}
                      />
                    </div>

                    <label className="mt-4 flex items-start gap-2.5 text-xs" style={{ color: mutedTextColor }}>
                      <input
                        type="checkbox"
                        required
                        checked={leadForm.consent}
                        onChange={(e) =>
                          setLeadForm((f) => ({ ...f, consent: e.target.checked }))
                        }
                        className="mt-0.5 h-4 w-4 rounded accent-[#087CFF]"
                      />
                      <span>
                        Concordo em compartilhar meus dados para que{" "}
                        <strong>{businessInfo.businessName}</strong> responda ao meu contato, em
                        conformidade com a LGPD.
                      </span>
                    </label>

                    {submitState && (
                      <div
                        role="status"
                        className={`mt-4 rounded-xl px-4 py-3 text-xs font-medium ${
                          submitState.type === "success"
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                            : "bg-red-500/15 text-red-600 border border-red-500/30"
                        }`}
                      >
                        {submitState.text}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className={`mt-5 inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:opacity-95 disabled:opacity-60 ${buttonRadiusClass}`}
                      style={{ backgroundColor: theme.secondaryColor }}
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {submitting ? "Enviando mensagem..." : "Enviar mensagem"}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </section>
        );
    }
  };

  return (
    <div
      className={`min-h-full w-full ${fontClass}`}
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      {/* Cabeçalho da landing page criada */}
      <header
        className="sticky top-0 z-20 border-b px-6 py-4 backdrop-blur-md"
        style={{
          backgroundColor: `${theme.backgroundColor}EB`,
          borderColor,
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <a href="#inicio" className="text-base font-extrabold tracking-tight sm:text-lg">
            {businessInfo.businessName || "Meu Negócio"}
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex" aria-label="Navegação da página">
            {visibleSections.includes("about") && (
              <a href="#sobre" className="opacity-80 transition hover:opacity-100">
                Sobre
              </a>
            )}
            {visibleSections.includes("services") && (
              <a href="#servicos" className="opacity-80 transition hover:opacity-100">
                Serviços
              </a>
            )}
            {visibleSections.includes("contact") && (
              <a href="#contato" className="opacity-80 transition hover:opacity-100">
                Contato
              </a>
            )}
          </nav>
          {content.showWhatsappButton && whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-90 ${buttonRadiusClass}`}
              style={{ backgroundColor: theme.secondaryColor }}
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
          ) : (
            <a
              href="#contato"
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-90 ${buttonRadiusClass}`}
              style={{ backgroundColor: theme.secondaryColor }}
            >
              Contato
            </a>
          )}
        </div>
      </header>

      <main>{visibleSections.map((section) => renderSection(section))}</main>

      <footer
        className="border-t px-6 py-8 text-center text-xs"
        style={{
          backgroundColor: theme.backgroundColor,
          borderColor,
          color: mutedTextColor,
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {businessInfo.businessName}. {content.footerText}
          </p>
          <p className="opacity-75">
            Criado com <span className="font-semibold">Dev Up</span>
          </p>
        </div>
      </footer>

      {/* Botão flutuante de WhatsApp quando ativado e fora do modo preview compacto */}
      {!isPreview && content.showWhatsappButton && whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar pelo WhatsApp"
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:scale-105 hover:bg-[#15803D]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      )}
    </div>
  );
}

function isColorDark(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.48;
}
