import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { serializeLandingPage } from "@/lib/validators";
import { DashboardPagesClient } from "@/components/dashboard/DashboardPagesClient";

export const metadata = {
  title: "Painel",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const [pages, totalLeads, unreadLeads] = await Promise.all([
    prisma.landingPage.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      include: { _count: { select: { leads: true } } },
    }),
    prisma.contactLead.count({
      where: { landingPage: { userId: user.id } },
    }),
    prisma.contactLead.count({
      where: { isRead: false, landingPage: { userId: user.id } },
    }),
  ]);

  return (
    <DashboardPagesClient
      userName={user.name}
      initialPages={pages.map(serializeLandingPage)}
      totalLeads={totalLeads}
      unreadLeads={unreadLeads}
    />
  );
}

