import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { slugify, validateSlugFormat } from "@/lib/slug";

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const raw = searchParams.get("slug") || "";
  const excludeId = searchParams.get("excludeId") || undefined;

  const normalized = slugify(raw);
  const format = validateSlugFormat(normalized);

  if (!format.valid) {
    return NextResponse.json({
      available: false,
      normalized,
      error: format.error,
    });
  }

  const existing = await prisma.landingPage.findUnique({
    where: { slug: normalized },
    select: { id: true },
  });

  if (!existing || (excludeId && existing.id === excludeId)) {
    return NextResponse.json({
      available: true,
      normalized,
    });
  }

  let suggestion = `${normalized}-2`;
  let counter = 2;
  while (await prisma.landingPage.findUnique({ where: { slug: suggestion }, select: { id: true } })) {
    counter += 1;
    suggestion = `${normalized}-${counter}`;
  }

  return NextResponse.json({
    available: false,
    normalized,
    error: "Este endereço já está em uso.",
    suggestion,
  });
}

