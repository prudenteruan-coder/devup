import { NextResponse } from "next/server";
import { getCurrentUser, hashPassword, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { profileUpdateSchema } from "@/lib/validators";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
    }

    const body = await request.json();
    const parsed = profileUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dados inválidos." },
        { status: 400 }
      );
    }

    const { name, email, phone, companyName, currentPassword, newPassword } = parsed.data;

    if (email !== currentUser.email) {
      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing && existing.id !== currentUser.id) {
        return NextResponse.json(
          { error: "Este e-mail já está em uso por outra conta." },
          { status: 409 }
        );
      }
    }

    const updateData: {
      name: string;
      email: string;
      phone: string | null;
      companyName: string | null;
      passwordHash?: string;
    } = {
      name,
      email,
      phone: phone || null,
      companyName: companyName || null,
    };

    if (newPassword && newPassword.length > 0) {
      if (newPassword.length < 8) {
        return NextResponse.json(
          { error: "A nova senha deve ter pelo menos 8 caracteres." },
          { status: 400 }
        );
      }
      if (!currentPassword) {
        return NextResponse.json(
          { error: "Informe sua senha atual para definir uma nova senha." },
          { status: 400 }
        );
      }
      const dbUser = await prisma.user.findUnique({ where: { id: currentUser.id } });
      if (!dbUser || !(await verifyPassword(currentPassword, dbUser.passwordHash))) {
        return NextResponse.json(
          { error: "A senha atual informada está incorreta." },
          { status: 400 }
        );
      }
      updateData.passwordHash = await hashPassword(newPassword);
    }

    const updated = await prisma.user.update({
      where: { id: currentUser.id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        companyName: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error("Erro ao atualizar perfil:", error);
    return NextResponse.json(
      { error: "Não foi possível salvar as alterações da conta." },
      { status: 500 }
    );
  }
}

