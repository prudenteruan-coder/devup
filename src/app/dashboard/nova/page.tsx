import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { PageCreatorWizard } from "@/components/wizard/PageCreatorWizard";

export const metadata = {
  title: "Criar nova página",
};

interface NovaPaginaProps {
  searchParams: Promise<{ modelo?: string }>;
}

export default async function NovaPaginaPage({ searchParams }: NovaPaginaProps) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const params = await searchParams;

  return (
    <PageCreatorWizard
      defaultCompanyName={user.companyName || ""}
      initialTemplateId={params.modelo}
    />
  );
}

