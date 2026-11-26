import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ContactsInboxClient } from "@/components/dashboard/ContactsInboxClient";

export const metadata = {
  title: "Contatos recebidos",
};

export default async function ContatosPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const [leads, pages] = await Promise.all([
    prisma.contactLead.findMany({
      where: { landingPage: { userId: user.id } },
      include: {
        landingPage: {
          select: { id: true, name: true, slug: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.landingPage.findMany({
      where: { userId: user.id },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <ContactsInboxClient
      initialLeads={leads.map((l) => ({
        ...l,
        createdAt: l.createdAt.toISOString(),
      }))}
      pages={pages}
    />
  );
}

