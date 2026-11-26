import { z } from "zod";
import { LandingPageData, TemplateId, PageStatus } from "@/types/landing-page";

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome completo (mínimo de 2 caracteres).")
    .max(80, "O nome pode ter no máximo 80 caracteres."),
  email: z.string().trim().email("Informe um e-mail válido.").toLowerCase(),
  password: z
    .string()
    .min(8, "A senha precisa ter pelo menos 8 caracteres.")
    .max(72, "A senha pode ter no máximo 72 caracteres."),
  companyName: z.string().trim().max(80).optional().or(z.literal("")),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Informe um e-mail válido.").toLowerCase(),
  password: z.string().min(1, "Informe sua senha."),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Informe um e-mail válido.").toLowerCase(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(10, "Token de recuperação inválido."),
  password: z
    .string()
    .min(8, "A nova senha precisa ter pelo menos 8 caracteres.")
    .max(72, "A senha pode ter no máximo 72 caracteres."),
});

export const profileUpdateSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(80),
  email: z.string().trim().email("E-mail inválido.").toLowerCase(),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  companyName: z.string().trim().max(80).optional().or(z.literal("")),
  currentPassword: z.string().optional().or(z.literal("")),
  newPassword: z.string().optional().or(z.literal("")),
});

export const businessInfoSchema = z.object({
  businessName: z.string().trim().min(2, "Informe o nome do negócio.").max(100),
  segment: z.string().trim().min(2, "Selecione ou informe o segmento.").max(80),
  description: z.string().trim().min(10, "Descreva brevemente o seu negócio.").max(1000),
  mainService: z.string().trim().min(2, "Informe o principal serviço ou produto.").max(140),
  targetAudience: z.string().trim().max(200).optional().default(""),
  city: z.string().trim().max(80).optional().default(""),
  phone: z.string().trim().max(30).optional().default(""),
  whatsapp: z.string().trim().max(30).optional().default(""),
  email: z.string().trim().max(120).optional().default(""),
  socialLinks: z
    .object({
      instagram: z.string().trim().max(200).optional().default(""),
      facebook: z.string().trim().max(200).optional().default(""),
      linkedin: z.string().trim().max(200).optional().default(""),
      website: z.string().trim().max(200).optional().default(""),
    })
    .default({}),
});

export const serviceItemSchema = z.object({
  id: z.string().min(1).max(60),
  title: z.string().trim().min(1, "Informe o nome do serviço.").max(100),
  description: z.string().trim().max(400).default(""),
  price: z.string().trim().max(60).optional().default(""),
  highlight: z.string().trim().max(40).optional().default(""),
});

const sectionIdEnum = z.enum(["hero", "about", "services", "cta", "contact"]);

export const contentSchema = z.object({
  heroBadge: z.string().trim().max(80).default(""),
  heroTitle: z.string().trim().min(3, "Informe o título principal.").max(180),
  heroSubtitle: z.string().trim().max(400).default(""),
  heroCtaText: z.string().trim().min(1, "Informe o texto do botão.").max(60),
  heroSecondaryCtaText: z.string().trim().max(60).optional().default(""),
  heroImageUrl: z.string().trim().max(500).optional().default(""),
  aboutTitle: z.string().trim().max(140).default("Sobre nós"),
  aboutDescription: z.string().trim().max(1500).default(""),
  aboutHighlights: z.array(z.string().trim().max(140)).max(6).default([]),
  aboutImageUrl: z.string().trim().max(500).optional().default(""),
  servicesTitle: z.string().trim().max(120).default("Nossos Serviços"),
  servicesSubtitle: z.string().trim().max(250).default(""),
  services: z.array(serviceItemSchema).max(12).default([]),
  ctaTitle: z.string().trim().max(160).default(""),
  ctaSubtitle: z.string().trim().max(300).default(""),
  ctaButtonText: z.string().trim().max(60).default("Falar agora"),
  contactTitle: z.string().trim().max(120).default("Fale conosco"),
  contactSubtitle: z.string().trim().max(250).default(""),
  whatsappMessage: z.string().trim().max(300).default("Olá! Gostaria de mais informações."),
  showWhatsappButton: z.boolean().default(true),
  showContactForm: z.boolean().default(true),
  footerText: z.string().trim().max(200).default("Todos os direitos reservados."),
  sectionOrder: z.array(sectionIdEnum).min(1).default(["hero", "about", "services", "cta", "contact"]),
  hiddenSections: z.array(sectionIdEnum).default([]),
});

const hexColor = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Cor inválida (use formato #RRGGBB).");

export const themeSchema = z.object({
  primaryColor: hexColor,
  secondaryColor: hexColor,
  accentColor: hexColor,
  backgroundColor: hexColor,
  surfaceColor: hexColor,
  textColor: hexColor,
  fontFamily: z.enum(["inter", "poppins"]).default("poppins"),
  buttonStyle: z.enum(["rounded", "pill", "sharp"]).default("rounded"),
});

export const createLandingPageSchema = z.object({
  name: z.string().trim().min(2, "Informe o nome da página.").max(100),
  slug: z.string().trim().min(3).max(60),
  templateId: z.enum([
    "barbearia-premium",
    "salao-elegance",
    "gastronomia-sabor",
    "servicos-pro",
    "consultoria-impacto",
    "autonomo-moderno",
  ]),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  businessInfo: businessInfoSchema,
  content: contentSchema,
  theme: themeSchema,
});

export const updateLandingPageSchema = createLandingPageSchema.partial();

export const contactLeadSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(100),
  email: z.string().trim().email("Informe um e-mail válido.").max(140),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Escreva uma mensagem com pelo menos 5 caracteres.").max(2000),
  consent: z.boolean().refine((val) => val === true, {
    message: "É necessário concordar com o envio dos dados para contato.",
  }),
  website_hp: z.string().max(0).optional(), // honeypot anti-spam
});

export const platformContactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(100),
  email: z.string().trim().email("Informe um e-mail válido.").max(140),
  subject: z.string().trim().min(2, "Informe o assunto.").max(120),
  message: z.string().trim().min(10, "Escreva sua mensagem (mínimo 10 caracteres).").max(2000),
  website_hp: z.string().max(0).optional(),
});

export function serializeLandingPage(row: {
  id: string;
  userId: string;
  templateId: string;
  name: string;
  slug: string;
  status: string;
  businessInfo: string;
  content: string;
  theme: string;
  publishedAt: Date | null;
  viewsCount: number;
  createdAt: Date;
  updatedAt: Date;
  _count?: { leads: number };
}): LandingPageData {
  return {
    id: row.id,
    userId: row.userId,
    templateId: row.templateId as TemplateId,
    name: row.name,
    slug: row.slug,
    status: row.status as PageStatus,
    businessInfo: JSON.parse(row.businessInfo),
    content: JSON.parse(row.content),
    theme: JSON.parse(row.theme),
    publishedAt: row.publishedAt ? row.publishedAt.toISOString() : null,
    viewsCount: row.viewsCount,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    leadsCount: row._count?.leads,
  };
}

