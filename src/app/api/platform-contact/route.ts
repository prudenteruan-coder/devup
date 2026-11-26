import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { platformContactSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`platform-contact:${ip}`, 5, 60_000 * 10);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Muitas mensagens enviadas recentemente. Aguarde alguns minutos." },
        { status: 429 }
      );
    }

    const body = await request.json();
    if (typeof body.website_hp === "string" && body.website_hp.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Mensagem enviada com sucesso!" });
    }

    const parsed = platformContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Verifique os campos preenchidos." },
        { status: 400 }
      );
    }

    await prisma.platformContact.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        message: parsed.data.message,
      },
    });

    return NextResponse.json(
      { ok: true, message: "Recebemos sua mensagem! Nossa equipe responderá em breve." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erro ao enviar contato institucional:", error);
    return NextResponse.json(
      { error: "Não foi possível enviar sua mensagem agora." },
      { status: 500 }
    );
  }
}

