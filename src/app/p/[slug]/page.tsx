import { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { serializeLandingPage } from "@/lib/validators";
import { LandingPageRenderer } from "@/components/renderer/LandingPageRenderer";

interface PublicPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PublicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await prisma.landingPage.findUnique({ where: { slug } });
  if (!page || page.status !== "PUBLISHED") {
    return { title: "Página não encontrada" };
  }
  const serialized = serializeLandingPage(page);
  return {
    title: serialized.businessInfo.businessName || serialized.name,
    description: serialized.content.heroSubtitle || serialized.businessInfo.description,
  };
}

export default async function PublicLandingPage({ params }: PublicPageProps) {
  const { slug } = await params;
  const page = await prisma.landingPage.findUnique({
    where: { slug },
  });

  if (!page || page.status !== "PUBLISHED") {
    notFound();
  }

  // Contabiliza visualização de forma assíncrona sem bloquear renderização
  await prisma.landingPage
    .update({
      where: { id: page.id },
      data: { viewsCount: { increment: 1 } },
    })
    .catch(() => {});

  const data = serializeLandingPage(page);

  return (
    <LandingPageRenderer
      templateId={data.templateId}
      slug={data.slug}
      businessInfo={data.businessInfo}
      content={data.content}
      theme={data.theme}
    />
  );
}

