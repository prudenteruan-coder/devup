import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createLandingPageSchema, serializeLandingPage } from "@/lib/validators";
import { slugify, validateSlugFormat } from "@/lib/slug";
import { ensureTemplatesSeeded } from "@/lib/ensure-templates";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const pages = await prisma.landingPage.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    include: {
      _count: {
        select: { leads: true },
      },
    },
  });

  return NextResponse.json({
    pages: pages.map(serializeLandingPage),
  });
}

async function ensureUniqueSlug(desired: string): Promise<string> {
  const base = slugify(desired) || "minha-pagina";
  let candidate = base;
  let counter = 2;

  while (true) {
    const existing = await prisma.landingPage.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });
    if (!existing) return candidate;
    candidate = `${base}-${counter}`;
    counter += 1;
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
    }

    const body = await request.json();
    const rawSlug = slugify(typeof body.slug === "string" ? body.slug : body.name || "");
    const parsed = createLandingPageSchema.safeParse({
      ...body,
      slug: rawSlug,
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Dados da página inválidos.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const slugCheck = validateSlugFormat(parsed.data.slug);
    if (!slugCheck.valid) {
      return NextResponse.json({ error: slugCheck.error }, { status: 400 });
    }

    // Verifica se o slug já está em uso; caso o usuário tenha pedido slug específico e já exista, retorna conflito amigável com sugestão
    const existingSlug = await prisma.landingPage.findUnique({
      where: { slug: parsed.data.slug },
      select: { id: true },
    });

    let finalSlug = parsed.data.slug;
    if (existingSlug) {
      const suggestion = await ensureUniqueSlug(parsed.data.slug);
      if (body.autoResolveSlug) {
        finalSlug = suggestion;
      } else {
        return NextResponse.json(
          {
            error: "Este endereço já está sendo utilizado por outra página.",
            suggestedSlug: suggestion,
          },
          { status: 409 }
        );
      }
    }

    await ensureTemplatesSeeded();

    const template = await prisma.template.findUnique({
      where: { id: parsed.data.templateId },
    });
    if (!template) {
      return NextResponse.json(
        { error: "O modelo selecionado não foi encontrado." },
        { status: 400 }
      );
    }

    const page = await prisma.landingPage.create({
      data: {
        userId: user.id,
        templateId: parsed.data.templateId,
        name: parsed.data.name,
        slug: finalSlug,
        status: parsed.data.status,
        publishedAt: parsed.data.status === "PUBLISHED" ? new Date() : null,
        businessInfo: JSON.stringify(parsed.data.businessInfo),
        content: JSON.stringify(parsed.data.content),
        theme: JSON.stringify(parsed.data.theme),
      },
      include: {
        _count: { select: { leads: true } },
      },
    });

    return NextResponse.json({ page: serializeLandingPage(page) }, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar landing page:", error);
    return NextResponse.json(
      { error: "Não foi possível salvar a página. Tente novamente." },
      { status: 500 }
    );
  }
}

