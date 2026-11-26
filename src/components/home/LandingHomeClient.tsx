"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Code2,
  LayoutTemplate,
  Palette,
  MessageCircle,
  Users,
  Smartphone,
  HeartHandshake,
  Menu,
  X,
  Eye,
  Sparkles,
  Send,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { DevUpLogo } from "@/components/brand/DevUpLogo";
import { TEMPLATES } from "@/lib/templates";
import { TemplateDefinition } from "@/types/landing-page";
import { LandingPageRenderer } from "@/components/renderer/LandingPageRenderer";

interface LandingHomeClientProps {
  isAuthenticated: boolean;
  supportEmail?: string;
  supportWhatsapp?: string;
  companyLocation?: string;
}

const BENEFITS = [
  {
    icon: Compass,
    title: "Criação guiada",
    description:
      "Responda perguntas simples sobre o seu negócio e avance etapa por etapa sem ficar perdido.",
  },
  {
    icon: Code2,
    title: "Sem necessidade de programação",
    description:
      "Esqueça HTML, CSS ou configurações técnicas complexas. Tudo acontece em formulários claros.",
  },
  {
    icon: LayoutTemplate,
    title: "Modelos profissionais",
    description:
      "Templates pensados para pequenos negócios locais, prestadores de serviços e autônomos.",
  },
  {
    icon: Palette,
    title: "Personalização simplificada",
    description:
      "Altere textos, imagens, cores, botões e a ordem das seções visualizando tudo na hora.",
  },
  {
    icon: MessageCircle,
    title: "Integração com WhatsApp",
    description:
      "Adicione botão direto com mensagem pronta para transformar visitantes em conversas reais.",
  },
  {
    icon: Users,
    title: "Formulários para captar clientes",
    description:
      "Receba pedidos de orçamento e contatos organizados no painel seguro da sua conta.",
  },
  {
    icon: Smartphone,
    title: "Design responsivo",
    description:
      "Sua página funciona com fluidez em celulares, tablets e computadores desde o primeiro clique.",
  },
  {
    icon: HeartHandshake,
    title: "Suporte humanizado",
    description:
      "Linguagem acessível em português brasileiro pensada para quem quer focar no próprio negócio.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Conte sobre seu negócio",
    description:
      "Informe o nome, segmento, descrição, serviços oferecidos e canais de contato do seu empreendimento.",
  },
  {
    number: "02",
    title: "Escolha um modelo",
    description:
      "Selecione entre modelos prontos e profissionais desenhados especialmente para o seu segmento.",
  },
  {
    number: "03",
    title: "Personalize sua página",
    description:
      "Ajuste textos com sugestões automáticas, adicione imagens, escolha cores e revise no celular e desktop.",
  },
  {
    number: "04",
    title: "Publique e compartilhe",
    description:
      "Com um clique você gera seu link público e já pode divulgar no Instagram, WhatsApp e cartões.",
  },
];

const HERO_DEMO_PRESETS = [
  {
    label: "Barbearia",
    name: "Barbearia Corte Fino",
    headline: "Seu visual no mais alto nível, sem espera.",
    cta: "Agendar pelo WhatsApp",
    color: "#087CFF",
    accent: "#00D9E8",
    slug: "barbearia-corte-fino",
  },
  {
    label: "Salão de Beleza",
    name: "Studio Bela Forma",
    headline: "Realce sua beleza natural com atendimento exclusivo.",
    cta: "Reservar horário",
    color: "#7C3AED",
    accent: "#EC4899",
    slug: "studio-bela-forma",
  },
  {
    label: "Manutenção",
    name: "EletroPro Reparos",
    headline: "Manutenção confiável com orçamento transparente.",
    cta: "Solicitar orçamento",
    color: "#06143B",
    accent: "#00D9E8",
    slug: "eletropro-reparos",
  },
];

export function LandingHomeClient({
  isAuthenticated,
  supportEmail,
  supportWhatsapp,
  companyLocation,
}: LandingHomeClientProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoIndex, setDemoIndex] = useState(0);
  const [previewTemplate, setPreviewTemplate] = useState<TemplateDefinition | null>(null);

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website_hp: "",
  });
  const [contactStatus, setContactStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [sendingContact, setSendingContact] = useState(false);

  const currentDemo = HERO_DEMO_PRESETS[demoIndex];

  async function handleInstitutionalContact(e: React.FormEvent) {
    e.preventDefault();
    setContactStatus(null);
    setSendingContact(true);
    try {
      const res = await fetch("/api/platform-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setContactStatus({
          type: "error",
          text: data.error || "Não foi possível enviar sua mensagem.",
        });
      } else {
        setContactStatus({
          type: "success",
          text: data.message || "Mensagem enviada com sucesso!",
        });
        setContactForm({ name: "", email: "", subject: "", message: "", website_hp: "" });
      }
    } catch {
      setContactStatus({
        type: "error",
        text: "Erro de conexão. Tente novamente.",
      });
    } finally {
      setSendingContact(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-[#07151D]">
      {/* Cabeçalho */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Dev Up - Página inicial">
            <DevUpLogo size="md" />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex" aria-label="Navegação principal">
            <a href="#inicio" className="transition hover:text-[#087CFF]">
              Início
            </a>
            <a href="#recursos" className="transition hover:text-[#087CFF]">
              Recursos
            </a>
            <a href="#como-funciona" className="transition hover:text-[#087CFF]">
              Como funciona
            </a>
            <a href="#modelos" className="transition hover:text-[#087CFF]">
              Modelos
            </a>
            <a href="#sobre-nos" className="transition hover:text-[#087CFF]">
              Sobre nós
            </a>
            <a href="#contato" className="transition hover:text-[#087CFF]">
              Contato
            </a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#087CFF]/25 transition hover:opacity-95"
              >
                Acessar painel
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link
                  href="/entrar"
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[#06143B] transition hover:bg-[#F4F7FB]"
                >
                  Entrar
                </Link>
                <Link
                  href="/cadastro"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#087CFF]/25 transition hover:opacity-95"
                >
                  Começar agora
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-[#06143B] lg:hidden"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-2 text-sm font-medium text-slate-700">
              {[
                { href: "#inicio", label: "Início" },
                { href: "#recursos", label: "Recursos" },
                { href: "#como-funciona", label: "Como funciona" },
                { href: "#modelos", label: "Modelos" },
                { href: "#sobre-nos", label: "Sobre nós" },
                { href: "#contato", label: "Contato" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 transition hover:bg-[#F4F7FB] hover:text-[#087CFF]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
              {isAuthenticated ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-4 py-3 text-sm font-semibold text-white"
                >
                  Acessar painel
                </Link>
              ) : (
                <>
                  <Link
                    href="/entrar"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-center text-sm font-semibold text-[#06143B]"
                  >
                    Entrar
                  </Link>
                  <Link
                    href="/cadastro"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    Começar agora
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-gradient-to-br from-[#06143B] via-[#092058] to-[#07151D] text-white"
        >
          <div
            className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#00D9E8]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#087CFF]/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00D9E8]/35 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#00D9E8] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Páginas que impulsionam seus planos
              </div>

              <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Crie sua landing page de forma{" "}
                <span className="bg-gradient-to-r from-[#38BDF8] to-[#00D9E8] bg-clip-text text-transparent">
                  simples e profissional.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Ideal para pequenos negócios, prestadores de serviços e quem está começando.
                Transforme suas ideias em uma presença digital profissional, sem complicações.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href={isAuthenticated ? "/dashboard/nova" : "/cadastro"}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00D9E8] px-7 py-3.5 text-sm font-bold text-[#06143B] shadow-lg shadow-[#087CFF]/30 transition hover:brightness-105"
                >
                  Criar minha página
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#como-funciona"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Conhecer a plataforma
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#00D9E8]" aria-hidden="true" />
                  Zero código necessário
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#00D9E8]" aria-hidden="true" />
                  Link público imediato
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#00D9E8]" aria-hidden="true" />
                  WhatsApp e captação de clientes
                </span>
              </div>
            </div>

            {/* Demonstração visual interativa da plataforma criando uma landing page */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-[#0A1B47]/90 p-3 shadow-2xl shadow-black/40 backdrop-blur-md">
                {/* Barra superior do mockup */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 pb-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="rounded-lg bg-white/10 px-3 py-1 text-[11px] font-medium text-slate-200">
                    devup/p/{currentDemo.slug}
                  </div>
                  <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                    Publicada
                  </span>
                </div>

                {/* Seletor interativo de negócio */}
                <div className="mt-3 flex flex-wrap items-center gap-2 px-2">
                  <span className="text-[11px] font-medium text-slate-300">
                    Simular segmento:
                  </span>
                  {HERO_DEMO_PRESETS.map((preset, idx) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setDemoIndex(idx)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        idx === demoIndex
                          ? "bg-[#00D9E8] text-[#06143B]"
                          : "bg-white/10 text-slate-200 hover:bg-white/20"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                {/* Editor + Pré-visualização lado a lado */}
                <div className="mt-3 grid gap-3 sm:grid-cols-12">
                  {/* Painel esquerdo simulado */}
                  <div className="rounded-xl bg-[#07151D]/90 p-3.5 text-left sm:col-span-5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#00D9E8]">
                      Editor Dev Up
                    </p>
                    <div className="mt-3 space-y-2.5 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400">Nome do negócio</span>
                        <div className="mt-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-medium text-white">
                          {currentDemo.name}
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400">Botão principal</span>
                        <div className="mt-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-slate-200">
                          {currentDemo.cta}
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400">Cores da marca</span>
                        <div className="mt-1 flex items-center gap-2">
                          <span
                            className="h-5 w-5 rounded-md border border-white/30"
                            style={{ backgroundColor: currentDemo.color }}
                          />
                          <span
                            className="h-5 w-5 rounded-md border border-white/30"
                            style={{ backgroundColor: currentDemo.accent }}
                          />
                          <span className="text-[10px] text-slate-300">Atualizado ao vivo</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pré-visualização direita */}
                  <div className="rounded-xl bg-white p-4 text-[#07151D] shadow-inner sm:col-span-7">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="text-xs font-extrabold text-[#06143B]">
                        {currentDemo.name}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                        style={{ backgroundColor: currentDemo.color }}
                      >
                        WhatsApp
                      </span>
                    </div>
                    <div className="mt-3">
                      <span
                        className="inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold"
                        style={{
                          backgroundColor: `${currentDemo.color}18`,
                          color: currentDemo.color,
                        }}
                      >
                        {currentDemo.label}
                      </span>
                      <h3 className="mt-2 text-base font-extrabold leading-snug text-[#06143B]">
                        {currentDemo.headline}
                      </h3>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                        Página responsiva com apresentação dos serviços, formulário de contato e
                        botão direto para atendimento.
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <span
                          className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-bold text-white"
                          style={{ backgroundColor: currentDemo.color }}
                        >
                          <MessageCircle className="h-3 w-3" />
                          {currentDemo.cta}
                        </span>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <div className="rounded-lg bg-[#F4F7FB] p-2">
                          <div className="h-1.5 w-12 rounded bg-slate-300" />
                          <div className="mt-1.5 h-1.5 w-20 rounded bg-slate-200" />
                        </div>
                        <div className="rounded-lg bg-[#F4F7FB] p-2">
                          <div className="h-1.5 w-14 rounded bg-slate-300" />
                          <div className="mt-1.5 h-1.5 w-16 rounded bg-slate-200" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recursos / Benefícios */}
        <section id="recursos" className="bg-[#F4F7FB] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#087CFF]">
                Recursos da plataforma
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06143B] sm:text-4xl">
                Tudo o que seu negócio precisa para entrar no digital hoje
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Desenvolvida para MEIs, prestadores de serviços e empreendedores que precisam de
                resultado rápido sem depender de código.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <article
                    key={benefit.title}
                    className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#087CFF]/40 hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#087CFF]/15 to-[#00D9E8]/20 text-[#087CFF] transition group-hover:from-[#087CFF] group-hover:to-[#00C4D6] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#06143B]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {benefit.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section id="como-funciona" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#087CFF]">
                Passo a passo simples
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06143B] sm:text-4xl">
                Como funciona a Dev Up
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Do zero à página publicada em quatro etapas claras e guiadas.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-slate-200 bg-[#F4F7FB]/60 p-6 transition hover:bg-white hover:shadow-md"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#06143B] font-display text-sm font-bold text-[#00D9E8]">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#06143B]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Modelos / Demonstração */}
        <section id="modelos" className="bg-[#F4F7FB] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-[#087CFF]">
                  Modelos prontos para personalizar
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06143B] sm:text-4xl">
                  Exemplos criados para diferentes segmentos
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Clique em qualquer modelo para visualizar uma demonstração completa antes mesmo de
                  criar sua conta.
                </p>
              </div>
              <Link
                href={isAuthenticated ? "/dashboard/nova" : "/cadastro"}
                className="inline-flex items-center gap-2 rounded-xl bg-[#06143B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#087CFF]"
              >
                Usar um modelo agora
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TEMPLATES.map((tpl) => (
                <article
                  key={tpl.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative bg-slate-100 p-4">
                    <img
                      src={tpl.previewImage}
                      alt={`Pré-visualização do modelo ${tpl.name} para ${tpl.segment}`}
                      className="h-44 w-full rounded-xl object-cover shadow-sm"
                    />
                    <span className="absolute left-6 top-6 rounded-full bg-[#06143B]/90 px-3 py-1 text-[11px] font-semibold text-[#00D9E8] backdrop-blur-sm">
                      {tpl.segment}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold text-[#06143B]">{tpl.name}</h3>
                    <p className="mt-2 flex-1 text-sm text-slate-600">{tpl.description}</p>
                    <div className="mt-5 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(tpl)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-[#06143B] transition hover:bg-[#F4F7FB]"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        Visualizar modelo
                      </button>
                      <Link
                        href={
                          isAuthenticated
                            ? `/dashboard/nova?modelo=${tpl.id}`
                            : `/cadastro?modelo=${tpl.id}`
                        }
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#087CFF] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0667D6]"
                      >
                        Usar modelo
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Sobre nós */}
        <section id="sobre-nos" className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#087CFF]">
                Sobre a Dev Up
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06143B] sm:text-4xl">
                Democratizando a presença digital de quem faz a economia acontecer
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                A <strong>Dev Up</strong> nasceu com uma missão clara: permitir que
                microempreendedores individuais, pequenos negócios e profissionais autônomos tenham
                uma página profissional de divulgação sem precisar aprender programação ou arcar com
                processos complexos.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Reunimos criação guiada, sugestões automáticas de textos, modelos prontos e recursos
                reais de captação de clientes — como botão de WhatsApp e formulário de contato — em
                uma única plataforma acessível e intuitiva.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-gradient-to-br from-[#06143B] to-[#0A2563] p-8 text-white shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00D9E8]/20 text-[#00D9E8]">
                    <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Compromisso com simplicidade e segurança</h3>
                    <p className="text-xs text-slate-300">Construído para ser útil desde o primeiro dia</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9E8]" />
                    <span>Interface 100% em português brasileiro, sem termos técnicos desnecessários.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9E8]" />
                    <span>Suas páginas ficam salvas na sua conta para editar, duplicar ou atualizar quando quiser.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9E8]" />
                    <span>Contatos recebidos protegidos e acessíveis apenas ao proprietário da página.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contato institucional */}
        <section id="contato" className="bg-[#F4F7FB] py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#087CFF]">
                Contato
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#06143B]">
                Tem dúvidas ou quer falar com a equipe?
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Envie sua mensagem pelo formulário ao lado. Responderemos com orientação clara para
                ajudar você a colocar sua página no ar.
              </p>

              {(supportEmail || supportWhatsapp || companyLocation) ? (
                <div className="mt-6 space-y-2.5 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
                  {supportEmail && (
                    <p>
                      <strong className="text-[#06143B]">E-mail:</strong> {supportEmail}
                    </p>
                  )}
                  {supportWhatsapp && (
                    <p>
                      <strong className="text-[#06143B]">WhatsApp:</strong> {supportWhatsapp}
                    </p>
                  )}
                  {companyLocation && (
                    <p>
                      <strong className="text-[#06143B]">Localização:</strong> {companyLocation}
                    </p>
                  )}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-600">
                  <p className="font-semibold text-[#06143B]">Atendimento via plataforma</p>
                  <p className="mt-1">
                    Os canais diretos adicionais podem ser configurados nas variáveis de ambiente do
                    projeto (`NEXT_PUBLIC_SUPPORT_EMAIL` e `NEXT_PUBLIC_SUPPORT_WHATSAPP`).
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleInstitutionalContact}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="inst_hp">Não preencha</label>
                  <input
                    id="inst_hp"
                    tabIndex={-1}
                    autoComplete="off"
                    value={contactForm.website_hp}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, website_hp: e.target.value }))
                    }
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                      Seu nome *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Nome completo"
                      className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-2.5 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                      Seu e-mail *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="voce@exemplo.com"
                      className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-2.5 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                    Assunto *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={contactForm.subject}
                    onChange={(e) => setContactForm((f) => ({ ...f, subject: e.target.value }))}
                    placeholder="Como podemos ajudar?"
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-2.5 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
                  />
                </div>
                <div className="mt-4">
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-[#06143B]">
                    Mensagem *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Escreva sua dúvida ou sugestão..."
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-2.5 text-sm text-[#07151D] focus:border-[#087CFF] focus:bg-white"
                  />
                </div>

                {contactStatus && (
                  <div
                    role="status"
                    className={`mt-4 rounded-xl px-4 py-3 text-xs font-medium ${
                      contactStatus.type === "success"
                        ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border border-red-200 bg-red-50 text-red-700"
                    }`}
                  >
                    {contactStatus.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sendingContact}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#087CFF] to-[#00C4D6] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#087CFF]/20 transition hover:opacity-95 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {sendingContact ? "Enviando..." : "Enviar mensagem"}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé */}
      <footer className="bg-[#06143B] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <DevUpLogo variant="light" size="md" showSlogan />
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
                Plataforma pensada para democratizar a presença digital de pequenos negócios, MEIs e
                profissionais autônomos em todo o Brasil.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">Navegação</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#inicio" className="transition hover:text-[#00D9E8]">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#recursos" className="transition hover:text-[#00D9E8]">
                    Recursos
                  </a>
                </li>
                <li>
                  <a href="#como-funciona" className="transition hover:text-[#00D9E8]">
                    Como funciona
                  </a>
                </li>
                <li>
                  <a href="#modelos" className="transition hover:text-[#00D9E8]">
                    Modelos
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">Institucional & Legal</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/privacidade" className="transition hover:text-[#00D9E8]">
                    Política de Privacidade
                  </Link>
                </li>
                <li>
                  <Link href="/termos" className="transition hover:text-[#00D9E8]">
                    Termos de Uso
                  </Link>
                </li>
                <li>
                  <Link href="/entrar" className="transition hover:text-[#00D9E8]">
                    Entrar na plataforma
                  </Link>
                </li>
                <li>
                  <Link href="/cadastro" className="transition hover:text-[#00D9E8]">
                    Criar conta gratuita
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} Dev Up. Páginas que impulsionam seus planos.</p>
            {supportEmail && <p>Suporte: {supportEmail}</p>}
          </div>
        </div>
      </footer>

      {/* Modal de pré-visualização real de um modelo */}
      {previewTemplate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06143B]/80 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Pré-visualização do modelo ${previewTemplate.name}`}
        >
          <div className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F4F7FB] px-5 py-3.5">
              <div>
                <p className="text-sm font-bold text-[#06143B]">{previewTemplate.name}</p>
                <p className="text-xs text-slate-500">
                  Segmento sugerido: {previewTemplate.segment}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Link
                  href={
                    isAuthenticated
                      ? `/dashboard/nova?modelo=${previewTemplate.id}`
                      : `/cadastro?modelo=${previewTemplate.id}`
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#087CFF] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0667D6]"
                >
                  Personalizar este modelo
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setPreviewTemplate(null)}
                  className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-100"
                  aria-label="Fechar pré-visualização"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              <LandingPageRenderer
                templateId={previewTemplate.id}
                businessInfo={previewTemplate.defaultBusinessInfo}
                content={previewTemplate.defaultContent}
                theme={previewTemplate.defaultTheme}
                isPreview
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

