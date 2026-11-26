import { getCurrentUser } from "@/lib/auth";
import { LandingHomeClient } from "@/components/home/LandingHomeClient";

export default async function HomePage() {
  const user = await getCurrentUser();

  return (
    <LandingHomeClient
      isAuthenticated={Boolean(user)}
      supportEmail={process.env.NEXT_PUBLIC_SUPPORT_EMAIL || undefined}
      supportWhatsapp={process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || undefined}
      companyLocation={process.env.NEXT_PUBLIC_COMPANY_LOCATION || undefined}
    />
  );
}

