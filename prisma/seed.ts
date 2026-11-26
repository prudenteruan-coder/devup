import { PrismaClient } from "@prisma/client";
import { TEMPLATES } from "../src/lib/templates";

const prisma = new PrismaClient();

async function main() {
  console.log("Semeando modelos oficiais da Dev Up...");

  for (let i = 0; i < TEMPLATES.length; i++) {
    const tpl = TEMPLATES[i];
    await prisma.template.upsert({
      where: { id: tpl.id },
      update: {
        name: tpl.name,
        segment: tpl.segment,
        description: tpl.description,
        previewImage: tpl.previewImage,
        structure: JSON.stringify({
          layoutVariant: tpl.layoutVariant,
          sectionOrder: tpl.defaultContent.sectionOrder,
        }),
        defaultConfig: JSON.stringify({
          theme: tpl.defaultTheme,
          content: tpl.defaultContent,
          businessInfo: tpl.defaultBusinessInfo,
        }),
        sortOrder: i + 1,
        isActive: true,
      },
      create: {
        id: tpl.id,
        name: tpl.name,
        segment: tpl.segment,
        description: tpl.description,
        previewImage: tpl.previewImage,
        structure: JSON.stringify({
          layoutVariant: tpl.layoutVariant,
          sectionOrder: tpl.defaultContent.sectionOrder,
        }),
        defaultConfig: JSON.stringify({
          theme: tpl.defaultTheme,
          content: tpl.defaultContent,
          businessInfo: tpl.defaultBusinessInfo,
        }),
        sortOrder: i + 1,
        isActive: true,
      },
    });
  }

  console.log(`${TEMPLATES.length} modelos sincronizados com sucesso.`);
}

main()
  .catch((error) => {
    console.error("Erro ao semear o banco de dados:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

