import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializeLandingPage } from "@/lib/validators";
import { VisualEditorClient } from "@/components/editor/VisualEditorClient";

export const metadata = {
  title: "Editor Visual",
};

interface EditPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditarPaginaPage({ params }: EditPageProps) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const { id } = await params;
  const page = await prisma.landingPage.findUnique({
    where: { id },
    include: { _count: { select: { leads: true } } },
  });

  if (!page || page.userId !== user.id) {
    notFound();
  }

  return <VisualEditorClient initialPage={serializeLandingPage(page)} />;
}

