import { prisma } from "@/lib/prisma";
import { TEMPLATES } from "@/lib/templates";

let seededInProcess = false;

export async function ensureTemplatesSeeded(): Promise<void> {
  if (seededInProcess) return;

  const count = await prisma.template.count();
  if (count >= TEMPLATES.length) {
    seededInProcess = true;
    return;
  }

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

  seededInProcess = true;
}

