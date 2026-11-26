import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AccountSettingsClient } from "@/components/dashboard/AccountSettingsClient";

export const metadata = {
  title: "Minha conta",
};

export default async function ContaPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  return (
    <AccountSettingsClient
      user={{
        name: user.name,
        email: user.email,
        phone: user.phone,
        companyName: user.companyName,
      }}
    />
  );
}

