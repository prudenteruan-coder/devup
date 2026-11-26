import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface Context {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: Context) {
  try {
    const { id } = await context.params;
    if (!id || id.length > 64) {
      return new NextResponse("Not found", { status: 404 });
    }

    const image = await prisma.uploadedImage.findUnique({
      where: { id },
      select: { mimeType: true, data: true },
    });

    if (!image) {
      return new NextResponse("Not found", { status: 404 });
    }

    return new NextResponse(Buffer.from(image.data), {
      status: 200,
      headers: {
        "Content-Type": image.mimeType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Erro ao servir imagem:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

