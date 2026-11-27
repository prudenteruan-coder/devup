/* ==========================================================================
   Dev Up — Motor de Sugestões Automáticas de Conteúdo
   Arquitetura extensível pronta para futura integração com provedores de IA
   ========================================================================== */

(function () {
  window.DevUp = window.DevUp || {};

  function clean(value, fallback) {
    const trimmed = value ? String(value).trim() : "";
    return trimmed.length > 0 ? trimmed : fallback;
  }

  function buildServicesForSegment(segment, mainService, businessName) {
    const s = segment.toLowerCase();

    if (s.includes("barbearia")) {
      return [
        {
          id: "sug-1",
          title: mainService,
          description:
            "Serviço principal da " + businessName + ", feito com precisão e acabamento impecável.",
          price: "",
          highlight: "Mais procurado",
        },
        {
          id: "sug-2",
          title: "Barba e Acabamento",
          description: "Modelagem com toalha quente, produtos hidratantes e definição limpa.",
          price: "",
          highlight: "",
        },
        {
          id: "sug-3",
          title: "Combo Completo",
          description: "Corte + barba com valor especial para manter o visual sempre em dia.",
          price: "",
          highlight: "",
        },
      ];
    }

    if (s.includes("salão") || s.includes("beleza") || s.includes("estética")) {
      return [
        {
          id: "sug-1",
          title: mainService,
          description:
            "Procedimento personalizado com produtos selecionados e foco em resultado natural.",
          price: "",
          highlight: "Destaque",
        },
        {
          id: "sug-2",
          title: "Avaliação e Cuidado Personalizado",
          description: "Orientação dedicada para escolher o melhor tratamento para o seu perfil.",
          price: "",
          highlight: "",
        },
        {
          id: "sug-3",
          title: "Pacotes de Manutenção",
          description: "Condições especiais para manter seu autocuidado em dia todos os meses.",
          price: "",
          highlight: "",
        },
      ];
    }

    if (s.includes("restaurante") || s.includes("gastronomia")) {
      return [
        {
          id: "sug-1",
          title: mainService,
          description: "Preparado na hora com ingredientes frescos e tempero especial da casa.",
          price: "",
          highlight: "Favorito",
        },
        {
          id: "sug-2",
          title: "Combos e Porções",
          description: "Opções completas para compartilhar em casa ou no trabalho.",
          price: "",
          highlight: "",
        },
        {
          id: "sug-3",
          title: "Encomendas Sob Medida",
          description: "Atendimento especial para reuniões, eventos e comemorações.",
          price: "",
          highlight: "",
        },
      ];
    }

    if (s.includes("manutenção") || s.includes("reparo")) {
      return [
        {
          id: "sug-1",
          title: mainService,
          description: "Execução técnica segura, organizada e com garantia de qualidade.",
          price: "",
          highlight: "Atendimento rápido",
        },
        {
          id: "sug-2",
          title: "Visita Técnica e Diagnóstico",
          description: "Avaliação transparente no local com orçamento claro antes da execução.",
          price: "",
          highlight: "",
        },
        {
          id: "sug-3",
          title: "Manutenção Preventiva",
          description: "Revisão completa para evitar imprevistos e reduzir custos futuros.",
          price: "",
          highlight: "",
        },
      ];
    }

    return [
      {
        id: "sug-1",
        title: mainService,
        description: "Solução principal da " + businessName + ", planejada com atenção a cada detalhe.",
        price: "",
        highlight: "Destaque",
      },
      {
        id: "sug-2",
        title: "Atendimento Personalizado",
        description: "Escuta ativa para adaptar o serviço exatamente à sua necessidade e orçamento.",
        price: "",
        highlight: "",
      },
      {
        id: "sug-3",
        title: "Acompanhamento e Suporte",
        description: "Comunicação clara em todas as etapas para sua total tranquilidade.",
        price: "",
        highlight: "",
      },
    ];
  }

  const RuleBasedProvider = {
    name: "rule-based",
    generate: function (input) {
      const info = input || {};
      const businessName = clean(info.businessName, "Seu Negócio");
      const segment = clean(info.segment, "Serviços Profissionais");
      const mainService = clean(info.mainService, "atendimento especializado");
      const targetAudience = clean(info.targetAudience, "clientes exigentes");
      const city = info.city ? String(info.city).trim() : "";
      const citySuffix = city ? " em " + city : "";
      const segLower = segment.toLowerCase();

      const titles = [
        mainService.charAt(0).toUpperCase() +
          mainService.slice(1) +
          " com qualidade e confiança" +
          citySuffix +
          ".",
        businessName + ": referência em " + segLower + citySuffix + ".",
        "Transforme sua experiência em " + mainService.toLowerCase() + " com a " + businessName + ".",
        "Atendimento profissional em " + segLower + " feito sob medida para você.",
      ];

      const subtitles = [
        "Na " +
          businessName +
          ", oferecemos " +
          mainService.toLowerCase() +
          " para " +
          targetAudience.toLowerCase() +
          ", com agilidade, transparência e atendimento humanizado.",
        "Especialistas em " +
          segLower +
          citySuffix +
          ". Fale conosco hoje mesmo e descubra como podemos ajudar você.",
        "Qualidade, pontualidade e cuidado em cada detalhe. Solicite informações ou agende em poucos segundos pelo WhatsApp.",
      ];

      const descriptions = [
        info.description && String(info.description).trim()
          ? String(info.description).trim() +
            " Atendemos " +
            targetAudience.toLowerCase() +
            citySuffix +
            ", sempre priorizando excelência, clareza e resultados duradouros."
          : "A " +
            businessName +
            " nasceu com o propósito de levar " +
            mainService.toLowerCase() +
            " de alto padrão para " +
            targetAudience.toLowerCase() +
            citySuffix +
            ". Nosso compromisso é entregar uma experiência simples, segura e memorável.",
        "Com foco total em " +
          segLower +
          ", unimos dedicação e conhecimento prático para oferecer " +
          mainService.toLowerCase() +
          " com o cuidado que você merece.",
        "Seja para a primeira contratação ou atendimento recorrente, a " +
          businessName +
          " oferece acompanhamento próximo e soluções pensadas para a sua rotina.",
      ];

      let ctas;
      if (segLower.includes("barbearia") || segLower.includes("salão") || segLower.includes("saúde")) {
        ctas = [
          "Agendar meu horário",
          "Reservar pelo WhatsApp",
          "Ver horários disponíveis",
          "Falar com a equipe",
        ];
      } else if (segLower.includes("restaurante") || segLower.includes("gastronomia")) {
        ctas = [
          "Fazer pedido agora",
          "Pedir pelo WhatsApp",
          "Ver cardápio completo",
          "Solicitar encomenda",
        ];
      } else {
        ctas = [
          "Solicitar orçamento",
          "Falar no WhatsApp",
          "Quero saber mais",
          "Agendar conversa",
        ];
      }

      return {
        provider: "rule-based",
        titles,
        subtitles,
        descriptions,
        ctas,
        services: buildServicesForSegment(segment, mainService, businessName),
        whatsappMessage:
          "Olá! Vim pela página da " +
          businessName +
          " e gostaria de saber mais sobre " +
          mainService.toLowerCase() +
          ".",
      };
    },
  };

  window.DevUp.Suggestions = {
    provider: RuleBasedProvider,
    generate: function (input) {
      return this.provider.generate(input);
    },
  };
})();
