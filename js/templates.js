/* ==========================================================================
   Dev Up — Modelos Profissionais (6 Templates Completos e Funcionais)
   ========================================================================== */

(function () {
  window.DevUp = window.DevUp || {};

  const BUSINESS_SEGMENTS = [
    "Barbearia",
    "Salão de Beleza e Estética",
    "Restaurante e Gastronomia",
    "Serviços de Manutenção e Reparos",
    "Consultoria e Serviços Empresariais",
    "Profissional Autônomo",
    "Saúde e Bem-Estar",
    "Educação e Aulas Particulares",
    "Comércio Local",
    "Outro",
  ];

  const TEMPLATES = [
    {
      id: "barbearia-premium",
      name: "Barbearia Prime",
      segment: "Barbearia",
      description:
        "Visual marcante com alto contraste, catálogo de cortes e agendamento rápido pelo WhatsApp.",
      layoutVariant: "editorial-dark",
      previewImage: "assets/templates/barbearia.svg",
      defaultTheme: {
        primaryColor: "#06143B",
        secondaryColor: "#087CFF",
        accentColor: "#00D9E8",
        backgroundColor: "#07151D",
        surfaceColor: "#0F2233",
        textColor: "#FFFFFF",
        fontFamily: "poppins",
        buttonStyle: "rounded",
      },
      defaultBusinessInfo: {
        businessName: "Barbearia Estilo Urbano",
        segment: "Barbearia",
        description:
          "Cortes clássicos e modernos, barba alinhada na navalha e atendimento pontual em ambiente confortável.",
        mainService: "Corte masculino e barba completa",
        targetAudience: "Homens que valorizam estilo, praticidade e bom atendimento",
        city: "Sua Cidade",
        phone: "",
        whatsapp: "",
        email: "",
        socialLinks: { instagram: "", facebook: "", linkedin: "", website: "" },
      },
      defaultContent: {
        heroBadge: "Atendimento com hora marcada",
        heroTitle: "Seu visual no mais alto nível, sem espera.",
        heroSubtitle:
          "Cortes precisos, barba impecável e ambiente pensado para você relaxar. Agende pelo WhatsApp em segundos.",
        heroCtaText: "Agendar meu horário",
        heroSecondaryCtaText: "Ver serviços",
        heroImageUrl: "",
        aboutTitle: "Tradição e estilo em cada detalhe",
        aboutDescription:
          "Combinamos técnicas tradicionais de barbearia com tendências atuais. Cada atendimento é personalizado para valorizar o seu perfil.",
        aboutHighlights: [
          "Profissionais experientes e atualizados",
          "Produtos profissionais de alta qualidade",
          "Ambiente climatizado e atendimento pontual",
        ],
        aboutImageUrl: "",
        servicesTitle: "Nossos Serviços",
        servicesSubtitle: "Escolha o cuidado ideal para o seu dia a dia.",
        services: [
          {
            id: "srv-1",
            title: "Corte Masculino",
            description: "Corte personalizado com lavagem e finalização profissional.",
            price: "A partir de R$ 45",
            highlight: "Mais pedido",
          },
          {
            id: "srv-2",
            title: "Barba Completa",
            description: "Toalha quente, alinhamento na navalha e hidratação.",
            price: "A partir de R$ 35",
            highlight: "",
          },
          {
            id: "srv-3",
            title: "Combo Corte + Barba",
            description: "Pacote completo para renovar o visual com economia.",
            price: "A partir de R$ 70",
            highlight: "Melhor custo-benefício",
          },
        ],
        ctaTitle: "Pronto para renovar seu estilo hoje?",
        ctaSubtitle: "Garanta seu horário com rapidez diretamente pelo WhatsApp.",
        ctaButtonText: "Reservar horário agora",
        contactTitle: "Fale conosco",
        contactSubtitle: "Envie uma mensagem para tirar dúvidas ou solicitar agendamento.",
        whatsappMessage: "Olá! Gostaria de agendar um horário na barbearia.",
        showWhatsappButton: true,
        showContactForm: true,
        footerText: "Todos os direitos reservados.",
        sectionOrder: ["hero", "about", "services", "cta", "contact"],
        hiddenSections: [],
      },
    },
    {
      id: "salao-elegance",
      name: "Estética & Beleza Elegance",
      segment: "Salão de Beleza e Estética",
      description:
        "Layout leve e sofisticado para salões, studios de sobrancelhas, unhas e estética.",
      layoutVariant: "elegant-soft",
      previewImage: "assets/templates/salao.svg",
      defaultTheme: {
        primaryColor: "#7C3AED",
        secondaryColor: "#EC4899",
        accentColor: "#00D9E8",
        backgroundColor: "#FDFBFF",
        surfaceColor: "#F6F2FF",
        textColor: "#1E1B4B",
        fontFamily: "poppins",
        buttonStyle: "pill",
      },
      defaultBusinessInfo: {
        businessName: "Studio Bela Forma",
        segment: "Salão de Beleza e Estética",
        description:
          "Cuidados completos para cabelo, unhas e estética facial com atendimento acolhedor e personalizado.",
        mainService: "Cabelo, manicure e estética facial",
        targetAudience: "Clientes que buscam autoestima, bem-estar e resultados duradouros",
        city: "Sua Cidade",
        phone: "",
        whatsapp: "",
        email: "",
        socialLinks: { instagram: "", facebook: "", linkedin: "", website: "" },
      },
      defaultContent: {
        heroBadge: "Beleza e autocuidado personalizado",
        heroTitle: "Realce sua beleza natural com quem entende de cuidado.",
        heroSubtitle:
          "Tratamentos capilares, estética e beleza em um espaço acolhedor pensado para o seu momento.",
        heroCtaText: "Agendar atendimento",
        heroSecondaryCtaText: "Conhecer procedimentos",
        heroImageUrl: "",
        aboutTitle: "Um espaço criado para o seu bem-estar",
        aboutDescription:
          "Acreditamos que cada cliente merece atenção exclusiva. Trabalhamos com marcas reconhecidas e protocolos seguros.",
        aboutHighlights: [
          "Atendimento individual e acolhedor",
          "Produtos dermatologicamente testados",
          "Horários flexíveis sob agendamento",
        ],
        aboutImageUrl: "",
        servicesTitle: "Serviços e Procedimentos",
        servicesSubtitle: "Soluções pensadas para realçar sua autoestima.",
        services: [
          {
            id: "srv-1",
            title: "Tratamento Capilar & Escova",
            description: "Hidratação profunda, brilho intenso e finalização duradoura.",
            price: "A partir de R$ 80",
            highlight: "Destaque",
          },
          {
            id: "srv-2",
            title: "Design de Sobrancelhas",
            description: "Mapeamento personalizado respeitando o formato do seu rosto.",
            price: "A partir de R$ 45",
            highlight: "",
          },
          {
            id: "srv-3",
            title: "Manicure & Pedicure",
            description: "Cuidado completo com esmaltação impecável e materiais esterilizados.",
            price: "A partir de R$ 55",
            highlight: "",
          },
        ],
        ctaTitle: "Reserve seu momento de cuidado",
        ctaSubtitle: "Clique abaixo e consulte a agenda disponível pelo WhatsApp.",
        ctaButtonText: "Chamar no WhatsApp",
        contactTitle: "Agende ou tire suas dúvidas",
        contactSubtitle: "Preencha o formulário e retornaremos o mais rápido possível.",
        whatsappMessage: "Olá! Gostaria de consultar horários disponíveis para atendimento.",
        showWhatsappButton: true,
        showContactForm: true,
        footerText: "Todos os direitos reservados.",
        sectionOrder: ["hero", "services", "about", "cta", "contact"],
        hiddenSections: [],
      },
    },
    {
      id: "gastronomia-sabor",
      name: "Gastronomia & Sabor",
      segment: "Restaurante e Gastronomia",
      description:
        "Ideal para restaurantes, lanchonetes, confeitarias e marmitarias com foco em pedidos rápidos.",
      layoutVariant: "warm-banner",
      previewImage: "assets/templates/gastronomia.svg",
      defaultTheme: {
        primaryColor: "#B45309",
        secondaryColor: "#EA580C",
        accentColor: "#F59E0B",
        backgroundColor: "#FFFDF8",
        surfaceColor: "#FEF3C7",
        textColor: "#291807",
        fontFamily: "poppins",
        buttonStyle: "rounded",
      },
      defaultBusinessInfo: {
        businessName: "Sabor da Casa Cozinha Artesanal",
        segment: "Restaurante e Gastronomia",
        description:
          "Refeições frescas preparadas diariamente com ingredientes selecionados, entrega rápida e tempero caseiro.",
        mainService: "Pratos artesanais e encomendas",
        targetAudience: "Famílias e clientes que buscam sabor de verdade com praticidade",
        city: "Sua Cidade",
        phone: "",
        whatsapp: "",
        email: "",
        socialLinks: { instagram: "", facebook: "", linkedin: "", website: "" },
      },
      defaultContent: {
        heroBadge: "Preparado na hora com ingredientes frescos",
        heroTitle: "Sabor artesanal que conquista na primeira garfada.",
        heroSubtitle:
          "Cardápio variado, tempero caseiro e entrega ágil para sua casa ou trabalho. Faça seu pedido direto pelo WhatsApp.",
        heroCtaText: "Fazer pedido agora",
        heroSecondaryCtaText: "Ver cardápio",
        heroImageUrl: "",
        aboutTitle: "Cozinha feita com carinho todos os dias",
        aboutDescription:
          "Selecionamos ingredientes frescos de fornecedores locais para levar até a sua mesa pratos saborosos e bem servidos.",
        aboutHighlights: [
          "Ingredientes frescos e selecionados diariamente",
          "Embalagens térmicas que preservam o sabor",
          "Atendimento ágil para retirada ou entrega",
        ],
        aboutImageUrl: "",
        servicesTitle: "Destaques do Cardápio",
        servicesSubtitle: "Confira algumas das opções mais pedidas pelos nossos clientes.",
        services: [
          {
            id: "srv-1",
            title: "Prato Executivo da Casa",
            description: "Proteína grelhada na hora com acompanhamentos frescos e salada.",
            price: "R$ 32,90",
            highlight: "Mais vendido",
          },
          {
            id: "srv-2",
            title: "Combo Família",
            description: "Porção generosa ideal para reunir quem você ama com economia.",
            price: "R$ 89,90",
            highlight: "",
          },
          {
            id: "srv-3",
            title: "Sobremesas Artesanais",
            description: "Doces preparados na casa com receitas especiais.",
            price: "A partir de R$ 14,90",
            highlight: "",
          },
        ],
        ctaTitle: "Bateu a fome? Peça agora mesmo!",
        ctaSubtitle: "Atendimento rápido e cardápio atualizado direto no nosso WhatsApp.",
        ctaButtonText: "Pedir pelo WhatsApp",
        contactTitle: "Encomendas e Eventos",
        contactSubtitle: "Quer fazer uma encomenda especial? Envie sua mensagem abaixo.",
        whatsappMessage: "Olá! Gostaria de ver o cardápio e fazer um pedido.",
        showWhatsappButton: true,
        showContactForm: true,
        footerText: "Todos os direitos reservados.",
        sectionOrder: ["hero", "services", "about", "cta", "contact"],
        hiddenSections: [],
      },
    },
    {
      id: "servicos-pro",
      name: "Serviços & Manutenção Pro",
      segment: "Serviços de Manutenção e Reparos",
      description:
        "Estrutura focada em confiança e orçamento rápido para eletricistas, encanadores, assistência técnica e reformas.",
      layoutVariant: "trust-conversion",
      previewImage: "assets/templates/servicos.svg",
      defaultTheme: {
        primaryColor: "#06143B",
        secondaryColor: "#087CFF",
        accentColor: "#00D9E8",
        backgroundColor: "#FFFFFF",
        surfaceColor: "#F4F7FB",
        textColor: "#07151D",
        fontFamily: "inter",
        buttonStyle: "rounded",
      },
      defaultBusinessInfo: {
        businessName: "Soluções Técnicas Express",
        segment: "Serviços de Manutenção e Reparos",
        description:
          "Manutenção preventiva e corretiva com diagnóstico claro, orçamento transparente e garantia no serviço prestado.",
        mainService: "Instalações, reparos e manutenção residencial",
        targetAudience: "Residências, condomínios e pequenos comércios",
        city: "Sua Cidade",
        phone: "",
        whatsapp: "",
        email: "",
        socialLinks: { instagram: "", facebook: "", linkedin: "", website: "" },
      },
      defaultContent: {
        heroBadge: "Orçamento transparente e atendimento ágil",
        heroTitle: "Manutenção confiável para resolver seu problema sem dor de cabeça.",
        heroSubtitle:
          "Atendimento rápido para residências e empresas, com qualidade técnica, segurança e preço justo.",
        heroCtaText: "Solicitar orçamento",
        heroSecondaryCtaText: "Ver serviços",
        heroImageUrl: "",
        aboutTitle: "Por que escolher nosso atendimento?",
        aboutDescription:
          "Sabemos que imprevistos precisam de solução rápida e definitiva. Trabalhamos com pontualidade, organização e garantia.",
        aboutHighlights: [
          "Orçamento claro antes do início do serviço",
          "Ferramentas adequadas e execução segura",
          "Garantia de serviço e suporte pós-atendimento",
        ],
        aboutImageUrl: "",
        servicesTitle: "Serviços Realizados",
        servicesSubtitle: "Atendemos desde pequenos reparos até projetos completos.",
        services: [
          {
            id: "srv-1",
            title: "Reparos Emergenciais",
            description: "Diagnóstico rápido e correção segura para restaurar o funcionamento.",
            price: "",
            highlight: "Atendimento ágil",
          },
          {
            id: "srv-2",
            title: "Instalações Completas",
            description: "Instalação técnica seguindo boas práticas de segurança e acabamento.",
            price: "",
            highlight: "",
          },
          {
            id: "srv-3",
            title: "Manutenção Preventiva",
            description: "Revisão periódica para evitar falhas e aumentar a vida útil dos equipamentos.",
            price: "",
            highlight: "",
          },
        ],
        ctaTitle: "Precisa de um técnico de confiança?",
        ctaSubtitle: "Descreva o que você precisa e receba retorno rapidamente.",
        ctaButtonText: "Pedir orçamento no WhatsApp",
        contactTitle: "Solicite seu orçamento",
        contactSubtitle: "Conte brevemente qual serviço você precisa e entraremos em contato.",
        whatsappMessage: "Olá! Gostaria de solicitar um orçamento de manutenção.",
        showWhatsappButton: true,
        showContactForm: true,
        footerText: "Todos os direitos reservados.",
        sectionOrder: ["hero", "about", "services", "cta", "contact"],
        hiddenSections: [],
      },
    },
    {
      id: "consultoria-impacto",
      name: "Consultoria & Negócios",
      segment: "Consultoria e Serviços Empresariais",
      description:
        "Design corporativo elegante para consultores, contadores, advogados, arquitetos e agências.",
      layoutVariant: "executive-split",
      previewImage: "assets/templates/consultoria.svg",
      defaultTheme: {
        primaryColor: "#06143B",
        secondaryColor: "#087CFF",
        accentColor: "#00D9E8",
        backgroundColor: "#F8FAFC",
        surfaceColor: "#FFFFFF",
        textColor: "#07151D",
        fontFamily: "inter",
        buttonStyle: "sharp",
      },
      defaultBusinessInfo: {
        businessName: "Impulso Consultoria Estratégica",
        segment: "Consultoria e Serviços Empresariais",
        description:
          "Ajudamos pequenas e médias empresas a organizarem finanças, processos e vendas com método claro e acompanhamento próximo.",
        mainService: "Consultoria de gestão e crescimento",
        targetAudience: "Empreendedores e gestores que desejam escalar com segurança",
        city: "Sua Cidade",
        phone: "",
        whatsapp: "",
        email: "",
        socialLinks: { instagram: "", facebook: "", linkedin: "", website: "" },
      },
      defaultContent: {
        heroBadge: "Estratégia prática para resultados reais",
        heroTitle: "Decisões mais seguras para acelerar o crescimento do seu negócio.",
        heroSubtitle:
          "Diagnóstico personalizado, plano de ação objetivo e acompanhamento consultivo para transformar metas em resultados.",
        heroCtaText: "Agendar diagnóstico",
        heroSecondaryCtaText: "Como atuamos",
        heroImageUrl: "",
        aboutTitle: "Método claro, linguagem direta",
        aboutDescription:
          "Traduzimos desafios complexos em planos executáveis. Atuamos lado a lado com o empreendedor para gerar impacto mensurável.",
        aboutHighlights: [
          "Diagnóstico completo da situação atual",
          "Plano de ação sob medida para a sua realidade",
          "Acompanhamento contínuo com indicadores claros",
        ],
        aboutImageUrl: "",
        servicesTitle: "Áreas de Atuação",
        servicesSubtitle: "Soluções consultivas desenhadas para cada momento da empresa.",
        services: [
          {
            id: "srv-1",
            title: "Diagnóstico Empresarial",
            description: "Mapeamento de gargalos financeiros, comerciais e operacionais.",
            price: "",
            highlight: "Primeiro passo",
          },
          {
            id: "srv-2",
            title: "Planejamento Estratégico",
            description: "Definição de metas, processos e prioridades para os próximos 12 meses.",
            price: "",
            highlight: "",
          },
          {
            id: "srv-3",
            title: "Mentoria de Gestão",
            description: "Encontros recorrentes para apoiar decisões e acompanhar resultados.",
            price: "",
            highlight: "",
          },
        ],
        ctaTitle: "Vamos conversar sobre os próximos passos da sua empresa?",
        ctaSubtitle: "Agende uma conversa inicial sem compromisso.",
        ctaButtonText: "Agendar conversa",
        contactTitle: "Entre em contato",
        contactSubtitle: "Envie seus dados e conte como podemos ajudar seu projeto.",
        whatsappMessage: "Olá! Gostaria de agendar uma conversa sobre consultoria.",
        showWhatsappButton: true,
        showContactForm: true,
        footerText: "Todos os direitos reservados.",
        sectionOrder: ["hero", "about", "services", "cta", "contact"],
        hiddenSections: [],
      },
    },
    {
      id: "autonomo-moderno",
      name: "Autônomo & Marca Pessoal",
      segment: "Profissional Autônomo",
      description:
        "Visual moderno com gradientes vibrantes para freelancers, personal trainers, professores, fotógrafos e MEIs.",
      layoutVariant: "modern-gradient",
      previewImage: "assets/templates/autonomo.svg",
      defaultTheme: {
        primaryColor: "#087CFF",
        secondaryColor: "#06143B",
        accentColor: "#00D9E8",
        backgroundColor: "#FFFFFF",
        surfaceColor: "#F4F7FB",
        textColor: "#07151D",
        fontFamily: "poppins",
        buttonStyle: "pill",
      },
      defaultBusinessInfo: {
        businessName: "Seu Nome Profissional",
        segment: "Profissional Autônomo",
        description:
          "Atendimento personalizado, dedicado e focado em entregar soluções sob medida para cada cliente.",
        mainService: "Atendimento especializado sob demanda",
        targetAudience: "Pessoas e empresas que valorizam atendimento direto com o especialista",
        city: "Sua Cidade",
        phone: "",
        whatsapp: "",
        email: "",
        socialLinks: { instagram: "", facebook: "", linkedin: "", website: "" },
      },
      defaultContent: {
        heroBadge: "Atendimento direto com o especialista",
        heroTitle: "Soluções sob medida com dedicação do início ao fim.",
        heroSubtitle:
          "Conheça meu trabalho, veja como posso ajudar você e entre em contato em um clique para conversar sobre sua necessidade.",
        heroCtaText: "Conversar agora",
        heroSecondaryCtaText: "Conhecer serviços",
        heroImageUrl: "",
        aboutTitle: "Sobre o meu trabalho",
        aboutDescription:
          "Cada projeto é tratado com atenção exclusiva, transparência nos prazos e foco total na sua satisfação.",
        aboutHighlights: [
          "Comunicação direta e transparente",
          "Soluções adaptadas ao seu objetivo",
          "Compromisso com prazos e qualidade",
        ],
        aboutImageUrl: "",
        servicesTitle: "Como posso ajudar você",
        servicesSubtitle: "Confira os principais formatos de atendimento disponíveis.",
        services: [
          {
            id: "srv-1",
            title: "Atendimento Individual",
            description: "Serviço personalizado planejado conforme sua necessidade específica.",
            price: "",
            highlight: "Sob medida",
          },
          {
            id: "srv-2",
            title: "Pacote Completo",
            description: "Acompanhamento contínuo com entregas organizadas e suporte dedicado.",
            price: "",
            highlight: "",
          },
          {
            id: "srv-3",
            title: "Consultoria Pontual",
            description: "Sessão focada para tirar dúvidas, orientar decisões e destravar resultados.",
            price: "",
            highlight: "",
          },
        ],
        ctaTitle: "Tem um projeto ou dúvida em mente?",
        ctaSubtitle: "Me chame no WhatsApp ou envie uma mensagem pelo formulário.",
        ctaButtonText: "Falar comigo agora",
        contactTitle: "Envie uma mensagem",
        contactSubtitle: "Retorno rapidamente com todas as informações que você precisa.",
        whatsappMessage: "Olá! Vi sua página e gostaria de saber mais sobre seus serviços.",
        showWhatsappButton: true,
        showContactForm: true,
        footerText: "Todos os direitos reservados.",
        sectionOrder: ["hero", "about", "services", "cta", "contact"],
        hiddenSections: [],
      },
    },
  ];

  function getTemplateById(id) {
    return (
      TEMPLATES.find(function (t) {
        return t.id === id;
      }) || TEMPLATES[0]
    );
  }

  function getRecommendedTemplateForSegment(segment) {
    const s = String(segment || "").toLowerCase();
    if (s.includes("barbearia")) return "barbearia-premium";
    if (s.includes("salão") || s.includes("beleza") || s.includes("estética")) return "salao-elegance";
    if (s.includes("restaurante") || s.includes("gastronomia") || s.includes("aliment"))
      return "gastronomia-sabor";
    if (s.includes("manutenção") || s.includes("reparo") || s.includes("técnic"))
      return "servicos-pro";
    if (s.includes("consultoria") || s.includes("empresar") || s.includes("contab"))
      return "consultoria-impacto";
    return "autonomo-moderno";
  }

  function cloneTemplateDefaults(templateId) {
    const tpl = getTemplateById(templateId);
    return {
      theme: JSON.parse(JSON.stringify(tpl.defaultTheme)),
      content: JSON.parse(JSON.stringify(tpl.defaultContent)),
      businessInfo: JSON.parse(JSON.stringify(tpl.defaultBusinessInfo)),
    };
  }

  window.DevUp.BUSINESS_SEGMENTS = BUSINESS_SEGMENTS;
  window.DevUp.TEMPLATES = TEMPLATES;
  window.DevUp.getTemplateById = getTemplateById;
  window.DevUp.getRecommendedTemplateForSegment = getRecommendedTemplateForSegment;
  window.DevUp.cloneTemplateDefaults = cloneTemplateDefaults;
})();
