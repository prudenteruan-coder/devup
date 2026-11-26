import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

interface Context {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await context.params;
  const lead = await prisma.contactLead.findUnique({
    where: { id },
    include: { landingPage: { select: { userId: true } } },
  });

  if (!lead || lead.landingPage.userId !== user.id) {
    return NextResponse.json({ error: "Contato não encontrado." }, { status: 404 });
  }

  const body = await request.json();
  const isRead = Boolean(body.isRead);

  const updated = await prisma.contactLead.update({
    where: { id: lead.id },
    data: { isRead },
  });

  return NextResponse.json({ lead: updated });
}

export async function DELETE(_request: Request, context: Context) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await context.params;
  const lead = await prisma.contactLead.findUnique({
    where: { id },
    include: { landingPage: { select: { userId: true } } },
  });

  if (!lead || lead.landingPage.userId !== user.id) {
    return NextResponse.json({ error: "Contato não encontrado." }, { status: 404 });
  }

  await prisma.contactLead.delete({ where: { id: lead.id } });
  return NextResponse.json({ ok: true });
}

