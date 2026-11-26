import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createPasswordResetToken } from "@/lib/auth";
import { forgotPasswordSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`forgot:${ip}`, 8, 60_000 * 10);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Muitas solicitações. Tente novamente em alguns minutos." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = forgotPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Informe um e-mail válido." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
    let devResetUrl: string | undefined;

    if (user) {
      const { rawToken } = await createPasswordResetToken(user.id);
      const vercelHost =
        process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
      const baseUrl =
        process.env.NEXT_PUBLIC_APP_URL ||
        (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
      const resetUrl = `${baseUrl}/redefinir-senha?token=${rawToken}`;

      // Em produção com domínio real, integre um provedor de e-mail transacional (Resend, Postmark, SMTP).
      const isLocalApp =
        process.env.NODE_ENV !== "production" ||
        baseUrl.includes("localhost") ||
        baseUrl.includes("127.0.0.1");
      if (isLocalApp) {
        console.log(`[Dev Up] Link de recuperação para ${user.email}: ${resetUrl}`);
        devResetUrl = `/redefinir-senha?token=${rawToken}`;
      }
    }

    // Sempre retornamos a mesma resposta genérica para não expor quais e-mails estão cadastrados.
    return NextResponse.json({
      message:
        "Se o e-mail estiver cadastrado, enviamos as instruções para redefinir sua senha.",
      ...(devResetUrl ? { devResetUrl } : {}),
    });
  } catch (error) {
    console.error("Erro ao solicitar recuperação de senha:", error);
    return NextResponse.json(
      { error: "Erro ao processar solicitação." },
      { status: 500 }
    );
  }
}

