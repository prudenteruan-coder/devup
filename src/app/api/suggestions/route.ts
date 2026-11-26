import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { generateContentSuggestions } from "@/lib/content-suggestions";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const suggestions = await generateContentSuggestions({
      businessName: typeof body.businessName === "string" ? body.businessName : "",
      segment: typeof body.segment === "string" ? body.segment : "",
      description: typeof body.description === "string" ? body.description : "",
      mainService: typeof body.mainService === "string" ? body.mainService : "",
      targetAudience: typeof body.targetAudience === "string" ? body.targetAudience : "",
      city: typeof body.city === "string" ? body.city : "",
    });

    return NextResponse.json(suggestions);
  } catch (error) {
    console.error("Erro ao gerar sugestões:", error);
    return NextResponse.json(
      { error: "Não foi possível gerar sugestões no momento." },
      { status: 500 }
    );
  }
}

