import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/entrar");
  }

  const unreadLeadsCount = await prisma.contactLead.count({
    where: {
      isRead: false,
      landingPage: {
        userId: user.id,
      },
    },
  });

  return (
    <DashboardShell
      user={{
        name: user.name,
        email: user.email,
        companyName: user.companyName,
      }}
      unreadLeadsCount={unreadLeadsCount}
    >
      {children}
    </DashboardShell>
  );
}

