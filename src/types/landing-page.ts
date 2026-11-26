export type PageStatus = "DRAFT" | "PUBLISHED";

export type SectionId = "hero" | "about" | "services" | "cta" | "contact";

export type TemplateId =
  | "barbearia-premium"
  | "salao-elegance"
  | "gastronomia-sabor"
  | "servicos-pro"
  | "consultoria-impacto"
  | "autonomo-moderno";

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  linkedin?: string;
  website?: string;
}

export interface BusinessInfo {
  businessName: string;
  segment: string;
  description: string;
  mainService: string;
  targetAudience: string;
  city?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  socialLinks: SocialLinks;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  price?: string;
  highlight?: string;
}

export interface LandingPageContent {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  heroSecondaryCtaText?: string;
  heroImageUrl?: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutHighlights: string[];
  aboutImageUrl?: string;
  servicesTitle: string;
  servicesSubtitle: string;
  services: ServiceItem[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButtonText: string;
  contactTitle: string;
  contactSubtitle: string;
  whatsappMessage: string;
  showWhatsappButton: boolean;
  showContactForm: boolean;
  footerText: string;
  sectionOrder: SectionId[];
  hiddenSections: SectionId[];
}

export interface LandingPageTheme {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  fontFamily: "inter" | "poppins";
  buttonStyle: "rounded" | "pill" | "sharp";
}

export interface LandingPageData {
  id: string;
  userId: string;
  templateId: TemplateId;
  name: string;
  slug: string;
  status: PageStatus;
  businessInfo: BusinessInfo;
  content: LandingPageContent;
  theme: LandingPageTheme;
  publishedAt: string | null;
  viewsCount: number;
  createdAt: string;
  updatedAt: string;
  leadsCount?: number;
}

export interface TemplateDefinition {
  id: TemplateId;
  name: string;
  segment: string;
  description: string;
  layoutVariant: "editorial-dark" | "elegant-soft" | "warm-banner" | "trust-conversion" | "executive-split" | "modern-gradient";
  previewImage: string;
  defaultTheme: LandingPageTheme;
  defaultContent: LandingPageContent;
  defaultBusinessInfo: BusinessInfo;
}

export interface ContentSuggestions {
  titles: string[];
  subtitles: string[];
  descriptions: string[];
  ctas: string[];
  services: ServiceItem[];
  whatsappMessage: string;
}

