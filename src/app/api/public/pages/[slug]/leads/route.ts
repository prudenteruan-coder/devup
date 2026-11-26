import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactLeadSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

interface Context {
  params: Promise<{ slug: string }>;
}

export async function POST(request: Request, context: Context) {
  try {
    const { slug } = await context.params;
    const ip = getClientIp(request);
    const limit = checkRateLimit(`lead:${slug}:${ip}`, 5, 60_000 * 10);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Muitas mensagens enviadas recentemente. Aguarde alguns minutos." },
        { status: 429 }
      );
    }

    const page = await prisma.landingPage.findUnique({
      where: { slug },
      select: { id: true, status: true },
    });

    if (!page || page.status !== "PUBLISHED") {
      return NextResponse.json(
        { error: "Esta página não está aceitando mensagens no momento." },
        { status: 404 }
      );
    }

    const body = await request.json();

    // Proteção honeypot silenciosa contra robôs
    if (typeof body.website_hp === "string" && body.website_hp.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Mensagem recebida com sucesso." });
    }

    const parsed = contactLeadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Verifique os campos do formulário.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    await prisma.contactLead.create({
      data: {
        landingPageId: page.id,
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        message: parsed.data.message,
      },
    });

    return NextResponse.json(
      { ok: true, message: "Mensagem enviada com sucesso! Em breve entraremos em contato." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erro ao salvar contato:", error);
    return NextResponse.json(
      { error: "Não foi possível enviar sua mensagem agora. Tente novamente." },
      { status: 500 }
    );
  }
}

