export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

const RESERVED_SLUGS = new Set([
  "api",
  "admin",
  "dashboard",
  "entrar",
  "cadastro",
  "login",
  "register",
  "privacidade",
  "termos",
  "recuperar-senha",
  "redefinir-senha",
  "preview",
  "p",
  "uploads",
  "devup",
  "suporte",
]);

export function validateSlugFormat(slug: string): { valid: boolean; error?: string } {
  if (!slug || slug.length < 3) {
    return { valid: false, error: "O endereço deve ter pelo menos 3 caracteres." };
  }
  if (slug.length > 60) {
    return { valid: false, error: "O endereço deve ter no máximo 60 caracteres." };
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return {
      valid: false,
      error: "Use apenas letras minúsculas, números e hífens (sem espaços ou acentos).",
    };
  }
  if (RESERVED_SLUGS.has(slug)) {
    return { valid: false, error: "Este endereço é reservado pelo sistema. Escolha outro." };
  }
  return { valid: true };
}

export function sanitizeUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  // Permite caminhos locais seguros de upload ou assets
  if (
    trimmed.startsWith("/api/uploads/") ||
    trimmed.startsWith("/uploads/") ||
    trimmed.startsWith("/templates/")
  ) {
    return trimmed;
  }

  // Se o usuário digitar @usuario do Instagram ou domínio sem protocolo
  try {
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(candidate);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeImageUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (
    trimmed.startsWith("/api/uploads/") ||
    trimmed.startsWith("/uploads/") ||
    trimmed.startsWith("/templates/")
  ) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function buildWhatsAppLink(phone?: string | null, message?: string): string | null {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10) return null;
  const withCountry = digits.length <= 11 ? `55${digits}` : digits;
  const encoded = encodeURIComponent(message?.trim() || "Olá! Gostaria de mais informações.");
  return `https://wa.me/${withCountry}?text=${encoded}`;
}

