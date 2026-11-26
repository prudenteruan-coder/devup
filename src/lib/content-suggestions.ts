import { BusinessInfo, ContentSuggestions, ServiceItem } from "@/types/landing-page";

export interface ContentSuggestionProvider {
  name: string;
  generate(input: Partial<BusinessInfo>): Promise<ContentSuggestions>;
}

function clean(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

class RuleBasedSuggestionProvider implements ContentSuggestionProvider {
  name = "rule-based";

  async generate(input: Partial<BusinessInfo>): Promise<ContentSuggestions> {
    const businessName = clean(input.businessName, "Seu Negócio");
    const segment = clean(input.segment, "Serviços Profissionais");
    const mainService = clean(input.mainService, "atendimento especializado");
    const targetAudience = clean(input.targetAudience, "clientes exigentes");
    const city = input.city?.trim();
    const citySuffix = city ? ` em ${city}` : "";
    const segLower = segment.toLowerCase();

    const titles = [
      `${mainService.charAt(0).toUpperCase() + mainService.slice(1)} com qualidade e confiança${citySuffix}.`,
      `${businessName}: referência em ${segment.toLowerCase()}${citySuffix}.`,
      `Transforme sua experiência em ${mainService.toLowerCase()} com a ${businessName}.`,
      `Atendimento profissional em ${segment.toLowerCase()} feito sob medida para você.`,
    ];

    const subtitles = [
      `Na ${businessName}, oferecemos ${mainService.toLowerCase()} para ${targetAudience.toLowerCase()}, com agilidade, transparência e atendimento humanizado.`,
      `Especialistas em ${segment.toLowerCase()}${citySuffix}. Fale conosco hoje mesmo e descubra como podemos ajudar você.`,
      `Qualidade, pontualidade e cuidado em cada detalhe. Solicite informações ou agende em poucos segundos pelo WhatsApp.`,
    ];

    const descriptions = [
      input.description?.trim()
        ? `${input.description.trim()} Atendemos ${targetAudience.toLowerCase()}${citySuffix}, sempre priorizando excelência, clareza e resultados duradouros.`
        : `A ${businessName} nasceu com o propósito de levar ${mainService.toLowerCase()} de alto padrão para ${targetAudience.toLowerCase()}${citySuffix}. Nosso compromisso é entregar uma experiência simples, segura e memorável.`,
      `Com foco total em ${segment.toLowerCase()}, unimos dedicação e conhecimento prático para oferecer ${mainService.toLowerCase()} com o cuidado que você merece.`,
      `Seja para a primeira contratação ou atendimento recorrente, a ${businessName} oferece acompanhamento próximo e soluções pensadas para a sua rotina.`,
    ];

    const ctas = segLower.includes("barbearia") || segLower.includes("salão") || segLower.includes("saúde")
      ? [
          "Agendar meu horário",
          "Reservar pelo WhatsApp",
          "Ver horários disponíveis",
          "Falar com a equipe",
        ]
      : segLower.includes("restaurante") || segLower.includes("gastronomia")
        ? [
            "Fazer pedido agora",
            "Pedir pelo WhatsApp",
            "Ver cardápio completo",
            "Solicitar encomenda",
          ]
        : [
            "Solicitar orçamento",
            "Falar no WhatsApp",
            "Quero saber mais",
            "Agendar conversa",
          ];

    const services = buildServicesForSegment(segment, mainService, businessName);

    const whatsappMessage = `Olá! Vim pela página da ${businessName} e gostaria de saber mais sobre ${mainService.toLowerCase()}.`;

    return {
      titles,
      subtitles,
      descriptions,
      ctas,
      services,
      whatsappMessage,
    };
  }
}

function buildServicesForSegment(
  segment: string,
  mainService: string,
  businessName: string
): ServiceItem[] {
  const s = segment.toLowerCase();

  if (s.includes("barbearia")) {
    return [
      {
        id: "sug-1",
        title: mainService,
        description: `Serviço principal da ${businessName}, feito com precisão e acabamento impecável.`,
        highlight: "Mais procurado",
      },
      {
        id: "sug-2",
        title: "Barba e Acabamento",
        description: "Modelagem com toalha quente, produtos hidratantes e definição limpa.",
      },
      {
        id: "sug-3",
        title: "Combo Completo",
        description: "Corte + barba com valor especial para manter o visual sempre em dia.",
      },
    ];
  }

  if (s.includes("salão") || s.includes("beleza") || s.includes("estética")) {
    return [
      {
        id: "sug-1",
        title: mainService,
        description: "Procedimento personalizado com produtos selecionados e foco em resultado natural.",
        highlight: "Destaque",
      },
      {
        id: "sug-2",
        title: "Avaliação e Cuidado Personalizado",
        description: "Orientação dedicada para escolher o melhor tratamento para o seu perfil.",
      },
      {
        id: "sug-3",
        title: "Pacotes de Manutenção",
        description: "Condições especiais para manter seu autocuidado em dia todos os meses.",
      },
    ];
  }

  if (s.includes("restaurante") || s.includes("gastronomia")) {
    return [
      {
        id: "sug-1",
        title: mainService,
        description: "Preparado na hora com ingredientes frescos e tempero especial da casa.",
        highlight: "Favorito",
      },
      {
        id: "sug-2",
        title: "Combos e Porções",
        description: "Opções completas para compartilhar em casa ou no trabalho.",
      },
      {
        id: "sug-3",
        title: "Encomendas Sob Medida",
        description: "Atendimento especial para reuniões, eventos e comemorações.",
      },
    ];
  }

  if (s.includes("manutenção") || s.includes("reparo")) {
    return [
      {
        id: "sug-1",
        title: mainService,
        description: "Execução técnica segura, organizada e com garantia de qualidade.",
        highlight: "Atendimento rápido",
      },
      {
        id: "sug-2",
        title: "Visita Técnica e Diagnóstico",
        description: "Avaliação transparente no local com orçamento claro antes da execução.",
      },
      {
        id: "sug-3",
        title: "Manutenção Preventiva",
        description: "Revisão completa para evitar imprevistos e reduzir custos futuros.",
      },
    ];
  }

  return [
    {
      id: "sug-1",
      title: mainService,
      description: `Solução principal da ${businessName}, planejada com atenção a cada detalhe.`,
      highlight: "Destaque",
    },
    {
      id: "sug-2",
      title: "Atendimento Personalizado",
      description: "Escuta ativa para adaptar o serviço exatamente à sua necessidade e orçamento.",
    },
    {
      id: "sug-3",
      title: "Acompanhamento e Suporte",
      description: "Comunicação clara em todas as etapas para sua total tranquilidade.",
    },
  ];
}

// Arquitetura extensível: no futuro basta registrar um provedor de IA quando AI_API_KEY estiver configurada.
const activeProvider: ContentSuggestionProvider = new RuleBasedSuggestionProvider();

export async function generateContentSuggestions(
  input: Partial<BusinessInfo>
): Promise<ContentSuggestions & { provider: string }> {
  const suggestions = await activeProvider.generate(input);
  return {
    ...suggestions,
    provider: activeProvider.name,
  };
}

