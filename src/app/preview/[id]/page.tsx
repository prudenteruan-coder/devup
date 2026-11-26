import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Edit3 } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializeLandingPage } from "@/lib/validators";
import { LandingPageRenderer } from "@/components/renderer/LandingPageRenderer";

export const metadata = {
  title: "Pré-visualização",
};

interface PreviewProps {
  params: Promise<{ id: string }>;
}

export default async function OwnerPreviewPage({ params }: PreviewProps) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const { id } = await params;
  const page = await prisma.landingPage.findUnique({ where: { id } });

  if (!page || page.userId !== user.id) {
    notFound();
  }

  const data = serializeLandingPage(page);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#06143B] px-4 py-2.5 text-xs text-white">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 font-semibold hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Painel
          </Link>
          <span>
            Pré-visualização privada — status:{" "}
            <strong className="text-[#00D9E8]">
              {data.status === "PUBLISHED" ? "Publicada" : "Rascunho"}
            </strong>
          </span>
        </div>
        <Link
          href={`/dashboard/paginas/${data.id}/editar`}
          className="inline-flex items-center gap-1 rounded-lg bg-[#087CFF] px-3 py-1 font-bold hover:bg-[#0667D6]"
        >
          <Edit3 className="h-3.5 w-3.5" />
          Voltar ao editor
        </Link>
      </div>
      <LandingPageRenderer
        templateId={data.templateId}
        slug={data.slug}
        businessInfo={data.businessInfo}
        content={data.content}
        theme={data.theme}
        isPreview
      />
    </div>
  );
}

