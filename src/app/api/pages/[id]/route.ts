import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializeLandingPage, updateLandingPageSchema } from "@/lib/validators";
import { slugify, validateSlugFormat } from "@/lib/slug";

interface Context {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await context.params;
  const page = await prisma.landingPage.findUnique({
    where: { id },
    include: { _count: { select: { leads: true } } },
  });

  if (!page || page.userId !== user.id) {
    return NextResponse.json({ error: "Página não encontrada." }, { status: 404 });
  }

  return NextResponse.json({ page: serializeLandingPage(page) });
}

export async function PATCH(request: Request, context: Context) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
    }

    const { id } = await context.params;
    const existing = await prisma.landingPage.findUnique({ where: { id } });

    if (!existing || existing.userId !== user.id) {
      return NextResponse.json({ error: "Página não encontrada." }, { status: 404 });
    }

    const body = await request.json();
    const payload = {
      ...body,
      ...(typeof body.slug === "string" ? { slug: slugify(body.slug) } : {}),
    };

    const parsed = updateLandingPageSchema.safeParse(payload);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Dados inválidos.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (parsed.data.slug && parsed.data.slug !== existing.slug) {
      const slugCheck = validateSlugFormat(parsed.data.slug);
      if (!slugCheck.valid) {
        return NextResponse.json({ error: slugCheck.error }, { status: 400 });
      }
      const conflict = await prisma.landingPage.findUnique({
        where: { slug: parsed.data.slug },
        select: { id: true },
      });
      if (conflict && conflict.id !== existing.id) {
        return NextResponse.json(
          { error: "Este endereço já está sendo usado por outra página." },
          { status: 409 }
        );
      }
    }

    const nextStatus = parsed.data.status ?? existing.status;
    let publishedAt = existing.publishedAt;
    if (nextStatus === "PUBLISHED" && !existing.publishedAt) {
      publishedAt = new Date();
    }

    const updated = await prisma.landingPage.update({
      where: { id: existing.id },
      data: {
        ...(parsed.data.name !== undefined ? { name: parsed.data.name } : {}),
        ...(parsed.data.slug !== undefined ? { slug: parsed.data.slug } : {}),
        ...(parsed.data.templateId !== undefined ? { templateId: parsed.data.templateId } : {}),
        ...(parsed.data.status !== undefined ? { status: parsed.data.status } : {}),
        ...(parsed.data.businessInfo !== undefined
          ? { businessInfo: JSON.stringify(parsed.data.businessInfo) }
          : {}),
        ...(parsed.data.content !== undefined
          ? { content: JSON.stringify(parsed.data.content) }
          : {}),
        ...(parsed.data.theme !== undefined
          ? { theme: JSON.stringify(parsed.data.theme) }
          : {}),
        publishedAt,
      },
      include: { _count: { select: { leads: true } } },
    });

    return NextResponse.json({ page: serializeLandingPage(updated) });
  } catch (error) {
    console.error("Erro ao atualizar landing page:", error);
    return NextResponse.json(
      { error: "Não foi possível atualizar a página." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await prisma.landingPage.findUnique({ where: { id } });

  if (!existing || existing.userId !== user.id) {
    return NextResponse.json({ error: "Página não encontrada." }, { status: 404 });
  }

  await prisma.landingPage.delete({ where: { id: existing.id } });
  return NextResponse.json({ ok: true });
}

