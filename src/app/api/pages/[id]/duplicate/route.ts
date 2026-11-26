import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializeLandingPage } from "@/lib/validators";

interface Context {
  params: Promise<{ id: string }>;
}

export async function POST(_request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await context.params;
  const original = await prisma.landingPage.findUnique({ where: { id } });

  if (!original || original.userId !== user.id) {
    return NextResponse.json({ error: "Página não encontrada." }, { status: 404 });
  }

  let slug = `${original.slug}-copia`;
  let counter = 2;
  while (await prisma.landingPage.findUnique({ where: { slug }, select: { id: true } })) {
    slug = `${original.slug}-copia-${counter}`;
    counter += 1;
  }

  const duplicated = await prisma.landingPage.create({
    data: {
      userId: user.id,
      templateId: original.templateId,
      name: `${original.name} (Cópia)`,
      slug,
      status: "DRAFT",
      businessInfo: original.businessInfo,
      content: original.content,
      theme: original.theme,
    },
    include: { _count: { select: { leads: true } } },
  });

  return NextResponse.json({ page: serializeLandingPage(duplicated) }, { status: 201 });
}

