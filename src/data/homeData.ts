// OPEX Lean data copy — v2026.12.02 (FR / PT-PT)
import { CaseStudyItem, Language, TestimonialItem } from '../types';

export const CONTACT_EMAIL = 'geral@opex-lean.eu';
export const WHATSAPP_NUMBER = '351912771681';
export const LINKEDIN_URL =
  'https://www.linkedin.com/in/armandino-seixas-lean-performance-advisor/';
export const CALENDAR_CONTACT_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Diagnostic%20Op%C3%A9rationnel%20OpEx%20Lean&add=geral@opex-lean.eu';

export interface HomeCopyLocale {
  nav: {
    approach: string;
    methodology: string;
    experience: string;
    founder: string;
    hub: string;
    roi: string;
    tools: string;
    cta: string;
  };
  hero: {
    guarantee: string;
    title1: string;
    title2: string;
    subtitle: string;
    anchors: { lead: string; text: string }[];
    ctaPrimary: string;
    ctaSecondary: string;
    ctaPrinciples: string;
    panelTitle: string;
    panelSubtitle: string;
    panelTag: string;
    metrics: { value: string; label: string; desc: string }[];
  };
  comparison: {
    kicker: string;
    title: string;
    subtitle: string;
    tradTag: string;
    tradTitle: string;
    tradItems: string[];
    opexTag: string;
    opexTitle: string;
    opexItems: { lead: string; text: string }[];
  };
  methodology: {
    kicker: string;
    title: string;
    subtitle: string;
    objectiveLabel: string;
    actionsLabel: string;
    steps: {
      num: string;
      phase: string;
      title: string;
      objective: string;
      actions: { lead?: string; text: string }[];
    }[];
    summaryItems: { lead: string; text: string }[];
    cta: string;
  };
  founder: {
    kicker: string;
    headline: string;
    role: string;
    location: string;
    bioParagraphs: string[];
    deviseTitle: string;
    deviseDesc: string;
    linkedinBtn: string;
    pageCta: string;
    stats: { value: string; label: string }[];
    expKicker: string;
    expTitle: string;
    expDesc: string;
    manifeste: string;
    quote: string;
    bannerTag: string;
    bannerText: string;
    bannerMeta: string;
    pillarsTitle: string;
    pillars: { num: string; title: string; desc: string }[];
    credentialsTitle: string;
    credentials: { code: string; title: string; detail: string }[];
    trackTitle: string;
    trackItems: { metric: string; label: string; detail: string }[];
    sectorsTitle: string;
    sectors: string[];
  };
  cases: {
    kicker: string;
    title: string;
    subtitle: string;
    cardAction: string;
    disclaimer: string;
    modalContextLabel: string;
    modalDurationLabel: string;
    modalScopeLabel: string;
    modalObjectiveLabel: string;
    modalResultsTitle: string;
    modalBeforeTitle: string;
    modalActionsTitle: string;
    modalSustainLabel: string;
    modalPrev: string;
    modalNext: string;
    modalCta: string;
    items: CaseStudyItem[];
  };
  testimonials: {
    kicker: string;
    title: string;
    subtitle: string;
    playLabel: string;
    pauseLabel: string;
    prevLabel: string;
    nextLabel: string;
    verifiedLabel: string;
    items: TestimonialItem[];
  };
  toolsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    openCatalogBtn: string;
    openDiagnosticBtn: string;
  };
  form: {
    kicker: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePh: string;
    companyLabel: string;
    companyPh: string;
    emailLabel: string;
    emailPh: string;
    phoneLabel: string;
    phonePh: string;
    regionLabel: string;
    regions: string[];
    sizeLabel: string;
    sizes: string[];
    priorityLabel: string;
    priorities: string[];
    notesLabel: string;
    notesPh: string;
    submit: string;
    submitting: string;
    privacyNote: string;
    errRequired: string;
    errEmail: string;
    confTitle: string;
    confDesc: string;
    refLabel: string;
    labels: {
      contact: string;
      company: string;
      email: string;
      phone: string;
      zone: string;
      challenge: string;
      notes: string;
    };
    confWa: string;
    confMail: string;
    confCopy: string;
    confCopied: string;
    confReset: string;
  };
  faq: {
    kicker: string;
    title: string;
    subtitle?: string;
    categories?: { id: string; label: string }[];
    items: { category: string; q: string; a: string }[];
  };
  footer: {
    desc: string;
    navTitle: string;
    testimonialsLink: string;
    zonesTitle: string;
    zones: string[];
    contactTitle: string;
    seoLine: string;
    rights: string;
    privacy: string;
    cookies: string;
  };
  cookie: {
    title: string;
    desc: string;
    more: string;
    reject: string;
    accept: string;
  };
}

export const homeCopy: Record<Language, HomeCopyLocale> = {
  pt: {
    nav: {
      approach: 'Abordagem',
      methodology: 'Metodologia',
      experience: 'Casos Reais',
      founder: 'Direção Executiva',
      hub: 'Auto Diagnósticos',
      roi: 'Os Seus Ganhos Potenciais',
      tools: '73 Fichas Terreno',
      cta: 'Diagnóstico Operacional',
    },
    hero: {
      guarantee: 'Garantia contratual · 50% de reembolso ao Dia 90',
      title1: 'Produtividade e Margem EBITDA em',
      title2: '90 Dias no Terreno.',
      subtitle:
        'Transformamos operações industriais e logísticas em Portugal e França sem teoria nem CAPEX pesado. Compromisso contratual sobre 3 KPIs quantificados.',
      anchors: [
        {
          lead: '0 Slides, 100 % Terreno',
          text: 'Intervenção direta no Gemba junto às linhas, chefias e equipas desde o Dia 1.',
        },
        {
          lead: 'Capacidade sem CAPEX',
          text: 'Desbloqueio de +15% a +30% de capacidade oculta com redução de Lead Time e stocks.',
        },
        {
          lead: 'Transferência & Autonomia',
          text: 'Rituais SQCDP e supervisão ativa ancorados nas equipas internas antes da saída.',
        },
      ],
      ctaPrimary: 'Solicitar Diagnóstico Operacional',
      ctaSecondary: 'Ver Casos Reais',
      ctaPrinciples: 'Hub de Auto Diagnósticos',
      panelTitle: 'Compromisso de Execução',
      panelSubtitle: 'Resultados visíveis em 90 dias',
      panelTag: 'ROI > 4×',
      metrics: [
        {
          value: '+30%',
          label: 'Produtividade & OEE',
          desc: 'Recuperação de capacidade em gargalos via SMED, TPM e supervisão ativa.',
        },
        {
          value: '-35%',
          label: 'Capital Imobilizado',
          desc: 'Redução de stocks e en-cours mantendo a fiabilidade de entrega.',
        },
        {
          value: '50%',
          label: 'Cláusula de Garantia D90',
          desc: 'Reembolso de 50% dos honorários se os 3 KPIs contratuais não forem atingidos.',
        },
      ],
    },
    comparison: {
      kicker: 'Abordagem Diferenciada',
      title: 'Porque a consultoria clássica falha no chão de fábrica',
      subtitle:
        'As empresas não precisam de relatórios de 120 páginas. Precisam de execução diária no terreno que apareça no P&L e na tesouraria.',
      tradTag: 'Modelo Tradicional',
      tradTitle: 'Consultoria de Gabinete',
      tradItems: [
        'Juniores recém-formados a entrevistar equipas em salas de reunião',
        'Diagnósticos teóricos longos entregues em apresentações PowerPoint',
        'Recomendações dependentes de CAPEX pesado ou novos softwares',
        'Zero compromisso contratual sobre OEE, OTIF ou margem EBITDA',
        'Regressão total dos hábitos 3 meses após a saída dos consultores',
      ],
      opexTag: 'Modelo OpEx Lean',
      opexTitle: 'Intervenção Executiva Gemba-First',
      opexItems: [
        {
          lead: 'Direção Sénior (+25 anos):',
          text: 'Intervenção direta de quem já dirigiu fábricas, compras e logística internacional.',
        },
        {
          lead: '0 Slide, 100% Terreno:',
          text: 'Diagnóstico operacional no Gemba e primeiros ganhos rápidos nos primeiros 15 dias.',
        },
        {
          lead: 'Capacidade sem CAPEX:',
          text: 'Ataque direto a trocas de série, micro-paragens, desperdícios e stocks bloqueados.',
        },
        {
          lead: '3 KPIs Contratuais a D90:',
          text: 'Compromisso escrito com reembolso de 50% em caso de não cumprimento.',
        },
        {
          lead: 'Autonomia Definitiva:',
          text: 'Formação prática dos supervisores, matrizes ILUO e rituais SQCDP sustentáveis.',
        },
      ],
    },
    methodology: {
      kicker: 'Metodologia em 4 Etapas',
      title: 'Da fotografia real do terreno à autonomia em 90 dias',
      subtitle:
        'Uma cadência rigorosa pensada para gerar tesouraria e capacidade rapidamente sem paralisar a produção.',
      objectiveLabel: 'Objetivo',
      actionsLabel: 'Ações-Chave no Terreno',
      steps: [
        {
          num: '01',
          phase: 'Semanas 1 – 2 · Diagnóstico',
          title: 'Imersão Gemba & Mapeamento de Perdas',
          objective:
            'Quantificar a capacidade oculta, identificar o gargalo real e validar 3 KPIs contratuais com a Administração.',
          actions: [
            {
              lead: 'Observação direta:',
              text: 'Medição real de OEE/TRS, tempos de ciclo, trocas SMED e fluxo físico VSM.',
            },
            {
              lead: 'Ponte Financeira P&L:',
              text: 'Tradução das perdas físicas em impacto anual de EBITDA e tesouraria.',
            },
            {
              lead: 'Quick Wins D15:',
              text: 'Eliminação imediata dos primeiros bloqueios sem investimento.',
            },
          ],
        },
        {
          num: '02',
          phase: 'Semanas 3 – 6 · Estabilização',
          title: 'Padrões Visuais, Rituais AIC & Fluxo',
          objective:
            'Estabilizar as cadências diárias, reduzir variabilidade entre turnos e instalar a gestão visual.',
          actions: [
            {
              lead: 'Rituais SQCDP:',
              text: 'Animação de intervalo curto (AIC1 / AIC2) frente aos quadros de equipa.',
            },
            {
              lead: 'Padrões & ILUO:',
              text: 'SOP visuais no posto de trabalho e plano de polivalência nos postos críticos.',
            },
            {
              lead: 'SMED & Fluxo Puxado:',
              text: 'Redução de tempos de troca e nivelamento de cargas nos gargalos.',
            },
          ],
        },
        {
          num: '03',
          phase: 'Semanas 7 – 10 · Aceleração',
          title: 'Otimização OEE, Compras & Stocks',
          objective:
            'Converter os ganhos locais em capacidade vendável, redução de stock e poupança de compras.',
          actions: [
            {
              lead: 'TPM & Fiabilidade:',
              text: 'Manutenção autónoma de 1.º nível e erradicação das top 5 avarias crónicas.',
            },
            {
              lead: 'Supply & Stocks:',
              text: 'Segmentação de stocks, cálculo estatístico de stock de segurança e fluxo puxado.',
            },
            {
              lead: 'A3 & 8D:',
              text: 'Eliminação definitiva das principais causas de refugo e reclamações.',
            },
          ],
        },
        {
          num: '04',
          phase: 'Semanas 11 – 12 · Perenização',
          title: 'Transferência de Gestão & Fecho Contratual',
          objective:
            'Assegurar que as equipas internas mantêm e superam os resultados sem dependência externa.',
          actions: [
            {
              lead: 'Coaching ativo:',
              text: 'Avaliação da autonomia dos chefes de equipa na condução dos rituais.',
            },
            {
              lead: 'Auditoria D90:',
              text: 'Validação contraditória dos 3 KPIs contratuais com Controlo de Gestão.',
            },
            {
              lead: 'Plano 6 meses:',
              text: 'Entrega do roteiro de continuidade para manter a dinâmica após a saída.',
            },
          ],
        },
      ],
      summaryItems: [
        {
          lead: 'Zero burocracia:',
          text: 'Decisões diárias tomadas de pé junto às linhas e não em atas de reunião.',
        },
        {
          lead: 'Língua do P&L:',
          text: 'Cada ação técnica é validada pelo seu impacto real em EBITDA, margem e caixa.',
        },
        {
          lead: 'Risco partilhado:',
          text: 'Cláusula contratual clara de 50% ao Dia 90 sobre indicadores acordados.',
        },
      ],
      cta: 'Pedir Diagnóstico Operacional',
    },
    founder: {
      kicker: 'LEAN MANAGEMENT & GESTÃO DE TRANSIÇÃO · OPEX LEAN',
      headline:
        'Armandino Seixas — Consultor Sénior em Excelência Operacional, Lean Management & Transição',
      role: 'Fundador da OPEX Lean · Intervenções no terreno em Portugal e França',
      location: 'Oeiras / Lisboa · Mobilidade 100 % Portugal, França e Europa',
      bioParagraphs: [
        'Mais de 25 anos de experiência operacional em Portugal e em França como Diretor-Geral, Diretor de Compras, Diretor de Recursos Humanos e membro de CODIR, antes de fundar a OPEX Lean. Conheço a pressão do P&L, a realidade do chão de fábrica e os limites das abordagens teóricas que perdem fôlego em seis meses.',
        'Intervenho diretamente em produção, manutenção, logística, compras e gestão de proximidade para aplicar o Lean no Gemba, consolidar a supervisão ativa e gerar resultados mensuráveis.',
        'Transformo as empresas melhorando os seus comportamentos, as suas rotinas e os seus resultados. Não acrescentando slides.',
      ],
      deviseTitle: '0 Slides · 100 % Terreno',
      deviseDesc:
        'Diagnóstico no terreno de 15 dias úteis, implementação no Gemba e garantia de reembolso de 50 % dos honorários caso as metas acordadas não sejam atingidas.',
      linkedinBtn: 'Perfil LinkedIn',
      pageCta: 'Ver Percurso & Postura Executiva',
      stats: [
        { value: '+25 anos', label: 'Experiência Direção & Terreno' },
        { value: '+50', label: 'Empresas acompanhadas' },
        { value: '50 %', label: 'Garantia sobre objetivos' },
      ],
      expKicker: 'POSTURA EXECUTIVA & LEGITIMIDADE NO TERRENO',
      expTitle: 'Estive do outro lado da mesa antes de fazer consultoria',
      expDesc:
        'Criar uma filial de raiz, gerir uma carteira de compras de 8 M€, reestruturar uma organização de 150 para 100 pessoas ou inverter um resultado de -3,5 M€ para +3 M€: liderei estas decisões por dentro antes de apoiar os clientes.',
      manifeste:
        'Sem teoria desligada da realidade nem relatórios sem seguimento: integro as equipas no Gemba, instalo a supervisão ativa e clarifico responsabilidades para que a autonomia e os ganhos perdurem após a minha saída.',
      quote:
        '« Transformo as empresas melhorando os seus comportamentos, as suas rotinas e os seus resultados. Não acrescentando slides. »',
      bannerTag: '0 SLIDES · 100 % TERRENO',
      bannerText:
        'Do CODIR ao chão de fábrica: supervisão ativa, rotinas simples e resultados duradouros.',
      bannerMeta: '+25 anos · PT / FR / Europa',
      pillarsTitle: 'Os 3 Pilares de Intervenção Direta',
      pillars: [
        {
          num: '01',
          title: 'Excelência Operacional & Lean',
          desc: 'Diagnóstico Gemba, fluxos tensos, projetos Kaizen, rituais curtos, supervisão ativa e coaching de proximidade.',
        },
        {
          num: '02',
          title: 'Gap Management & Gestão de Transição',
          desc: 'Continuidade de direção, arranque de unidade, recuperação industrial, reestruturação e gestão de transição.',
        },
        {
          num: '03',
          title: 'Compras, Supply Chain & Lean RH',
          desc: 'Estruturação de compras, externalização logística, grelha salarial, avaliação objetiva e gestão da mudança.',
        },
      ],
      credentialsTitle: 'Referências Executivas Comprovadas',
      credentials: [
        {
          code: 'DIREÇÃO & TRANSIÇÃO',
          title: 'Direção-Geral & Recuperação',
          detail:
            'Criação de filial, gestão CODIR, arranque de unidade e inversão de P&L (-3,5 M€ → +3 M€, 150 → 100 pessoas).',
        },
        {
          code: 'COMPRAS & SUPPLY CHAIN',
          title: 'Compras & Externalização Logística',
          detail:
            'Estruturação de equipa de compras, -20 % de custos numa carteira de 8 M€ e externalização logística chave na mão.',
        },
        {
          code: 'PRODUÇÃO & MANUTENÇÃO',
          title: 'Fluxos Tensos & Performance Industrial',
          detail:
            'Desbloqueio de gargalos, projetos Kaizen, fiabilização da manutenção e ganhos medidos de +27 % a +30 % em produtividade e EBITDA.',
        },
        {
          code: 'HUMANO & GEMBA',
          title: 'Supervisão Ativa & Lean RH',
          detail:
            'Rituais no Gemba, coaching no terreno, revisão de grelha salarial, avaliação de desempenho e diálogo social consolidado.',
        },
      ],
      trackTitle: 'Resultados Medidos em Missões & Experiências',
      trackItems: [
        {
          metric: '+300 %',
          label: 'Produção após arranque de unidade',
          detail:
            'Redefinição de funções, planeamento no terreno, roteiro Lean e estruturação OpEx em unidade química e metalúrgica.',
        },
        {
          metric: '+30 %',
          label: 'Produtividade em laminagens',
          detail:
            'Clarificação de responsabilidades, rituais curtos, supervisão ativa e grupos de trabalho de performance.',
        },
        {
          metric: '+27 %',
          label: 'Produção & EBITDA',
          detail:
            'Desbloqueio do laboratório em fluxo contínuo, sincronização de planeamento, rondas no terreno e projetos Kaizen.',
        },
        {
          metric: '-20 % & -3,5 M€ → +3 M€',
          label: 'Compras (8 M€) & Recuperação (150 → 100)',
          detail:
            '-20 % de custos de compras em 8 M€, externalização logística e inversão de resultados (-3,5 M€ para +3 M€, >30 % de custos, 150 para 100 pessoas).',
        },
      ],
      sectorsTitle: 'Os 9 Setores de Intervenção Direta',
      sectors: [
        'Aeronáutica & Espacial',
        'Metalurgia & Fundições',
        'Química & Unidades Seveso',
        'Luxo & Mobiliário de gama alta',
        'Retalho & Grande Distribuição',
        'FMCG & Bio / Suplementos alimentares',
        'Cimenteiras & Indústria pesada',
        'Banca & Seguros',
        'Serviços hospitalares & IT',
      ],
    },
    cases: {
      kicker: 'Resultados Auditados no Terreno',
      title: 'Casos Reais de Transformação Industrial & Logística',
      subtitle:
        'Exemplos concretos de missões conduzidas diretamente em ambiente industrial, logístico e de compras na Europa.',
      cardAction: 'Ver detalhe & ações',
      disclaimer:
        '*Resultados de projetos selecionados. Os ganhos variam consoante o contexto, a maturidade e o perímetro.',
      modalContextLabel: 'Contexto Operacional',
      modalDurationLabel: 'Duração',
      modalScopeLabel: 'Perímetro',
      modalObjectiveLabel: 'Objetivo do Projeto',
      modalResultsTitle: 'Resultados Quantificados',
      modalBeforeTitle: 'Situação Inicial (Antes)',
      modalActionsTitle: 'Ações Executadas no Gemba',
      modalSustainLabel: 'Perenização & Autonomia',
      modalPrev: 'Caso anterior',
      modalNext: 'Caso seguinte',
      modalCta: 'Aplicar abordagem à minha unidade',
      items: [
        {
          id: 'cas-01-fmcg-turnaround',
          sector: 'FMCG & Bens de Grande Consumo',
          meta: 'Turnaround & Recuperação',
          title: 'Salvação & Recuperação: +6,5 M€ de Resultado Líquido em 24 Meses',
          desc: 'Medição das cargas reais no terreno, redimensionamento da organização e eliminação de custos sem valor acrescentado.',
          metric: '+6,5 M€',
          metricLabel: 'Recuperação do resultado líquido',
          method: 'Lean Organization • Mapeamento de Processos • Pilotagem Económica',
          context:
            'Empresa FMCG com défice de 3,5 M€ cuja sobrevivência estava ameaçada por custos fixos descontrolados e uma estrutura sobredimensionada.',
          duration: '24 meses',
          teamScope: 'Direção de Organização & Efetivos (150 → 100 pess.)',
          objective:
            'Travar as perdas e reconstruir uma organização rentável alinhada com o volume real de atividade.',
          kpis: [
            { value: '+6,5 M€', label: 'Recuperação de resultado', delta: 'De -3,5 M€ de prejuízo para +3 M€ de lucro' },
            { value: '-30%', label: 'Redução de custos', delta: 'Custos fixos e de estrutura' },
            { value: '-33%', label: 'Redimensionamento', delta: '150 → 100 colaboradores' },
          ],
          beforeItems: [
            'Défice de 3,5 M€ a colocar em risco a continuidade da empresa',
            'Organização de 150 pessoas sobrecarregada por redundâncias',
            'Ausência de visibilidade sobre a rentabilidade real por serviço',
          ],
          interventionItems: [
            'Medição no terreno das cargas reais e mapeamento de processos',
            'Execução do plano de reestruturação ao lado da direção-geral',
            'Clarificação de responsabilidades e eliminação de tarefas sem valor',
          ],
          sustain: 'Estrutura simplificada e responsabilizada a gerar +3 M€ de lucro líquido recorrente.',
          cta: 'A sua rentabilidade está a degradar-se ou a sua estrutura pesa demasiado nas suas margens? Analisemos a sua situação →',
          legal: '*Resultados de projetos selecionados. Os ganhos variam consoante o contexto, a maturidade e o perímetro.',
          image: '/src/assets/images/case_12_org_turnaround_1795798891261.jpg',
        },
        {
          id: 'cas-02-aero-capacity',
          sector: 'Aeronáutica & Metalurgia',
          meta: 'Capacidade Oculta & Zero CAPEX',
          title: '+30% de Capacidade de Produção Libertada sem Um Euro de Investimento',
          desc: 'Coaching dos chefes de equipa em oficina, caça às micro-paragens e implementação de supervisão ativa no terreno.',
          metric: '+30%',
          metricLabel: 'Ganho de produtividade sem CAPEX',
          method: 'Supervisão Ativa • Semana Ideal • Gestão Visual',
          context:
            'Oficinas aeronáuticas sob pressão: a administração precisava de aumentar rapidamente os volumes entregues sem adquirir novas máquinas.',
          duration: '6 meses',
          teamScope: 'Oficinas de Produção Industrial',
          objective:
            'Revelar a capacidade oculta das linhas existentes através do domínio dos tempos padrão e da presença no terreno da hierarquia de proximidade.',
          kpis: [
            { value: '+30%', label: 'Produtividade conquistada', delta: 'A parque de máquinas constante' },
            { value: '0 €', label: 'Investimento CAPEX', delta: '100% ganhos organizacionais' },
          ],
          beforeItems: [
            'Capacidade das máquinas diminuída por micro-paragens não tratadas',
            'Chefes de equipa absorvidos pela burocracia e ausentes do terreno',
            'Variações de desempenho significativas entre turnos desfasados',
          ],
          interventionItems: [
            'Observação direta no posto e eliminação de tempos mortos',
            'Implementação de reuniões flash horárias para corrigir desvios no momento',
            'Estruturação da Semana Ideal para chefias de proximidade',
          ],
          sustain: 'Rituais de supervisão ativa e acompanhamentos horários enraizados nas rotinas dos chefes de equipa.',
          cta: 'As suas linhas não têm capacidade suficiente mas quer evitar fortes investimentos? Falemos do seu diagnóstico no terreno (15 dias) →',
          legal: '*Resultados de projetos selecionados. Os ganhos variam consoante o contexto, a maturidade e o perímetro.',
          image: '/src/assets/images/case_aerospace_ops_1795511927919.jpg',
        },
        {
          id: 'cas-03-retail-network',
          sector: 'Retail & Distribuição',
          meta: 'Performance de Rede & Autonomia',
          title: '+5% de Produtividade em Lojas & Equipas Autónomas em 6 Países',
          desc: 'Implementação de ferramentas de planeamento simples, normalização de rotinas de loja e responsabilização das equipas de terreno.',
          metric: '+5%',
          metricLabel: 'Subida de produtividade nas lojas',
          method: 'Ferramentas de Planeamento • Normalização • Autonomia das Equipas',
          context:
            'Rede de distribuição em forte expansão limitada por lojas sobrecarregadas, métodos díspares e equipas excessivamente dependentes da sede.',
          duration: '13 meses',
          teamScope: 'Rede de Lojas (6 países europeus)',
          objective:
            'Libertar produtividade em loja enquanto se melhora simultaneamente o atendimento ao cliente e o compromisso das equipas.',
          kpis: [
            { value: '+5%', label: 'Produtividade conquistada', delta: 'Na rede de lojas' },
            { value: '+2,5%', label: 'Experiência do cliente', delta: 'Satisfação medida no ponto de venda' },
            { value: '+3%', label: 'Experiência do colaborador', delta: 'Autonomia e compromisso' },
          ],
          beforeItems: [
            'Equipas a sofrer com picos de atividade por falta de ferramentas de planeamento',
            'Práticas heterogéneas a degradar o desempenho de loja para loja',
            'Chefias esgotadas com a microgestão das tarefas operacionais correntes',
          ],
          interventionItems: [
            'Implementação de ferramentas visuais de planeamento alinhadas com o fluxo de clientes',
            'Normalização dos gestos-chave (receção, reposição, linha de caixas)',
            'Acompanhamento no terreno para dotar as equipas de autonomia no dia a dia',
          ],
          sustain: 'Padrões operacionais e ferramentas de planeamento integrados na gestão corrente dos 6 países.',
          cta: 'A sua rede está a crescer mais depressa do que a sua organização no terreno? Analisemos o alinhamento dos seus pontos de venda →',
          legal: '*Resultados de projetos selecionados. Os ganhos variam consoante o contexto, a maturidade e o perímetro.',
          image: '/src/assets/images/case_05_retail_clean_1795798913802.jpg',
        },
        {
          id: 'cas-04-chemical-restart',
          sector: 'Química & Metalurgia',
          meta: 'Ramp-Up de Produção & Segurança',
          title: '+300% de Produção em 6 Meses: Pilotar um Arranque Crítico',
          desc: 'Pilotagem no terreno do arranque da unidade, implementação dos rituais SQCDP e coaching próximo dos gestores.',
          metric: '+300%',
          metricLabel: 'Volume de produção em 6 meses',
          method: 'Roteiro Lean • Rituais SQCDP • Coaching no Terreno',
          context:
            'Unidade química em arranque crítico: a direção necessitava de garantir um aumento maciço de cadência sem perda de controlo operacional.',
          duration: '6 meses',
          teamScope: 'Unidade de Produção Química',
          objective:
            'Atingir a plena capacidade industrial instalando disciplina operacional e rotinas de gestão robustas.',
          kpis: [
            { value: '+300%', label: 'Volume de produção', delta: 'Em apenas 6 meses' },
            { value: '100%', label: 'Rituais SQCDP ativos', delta: 'Em todas as equipas' },
          ],
          beforeItems: [
            'Instalação a reativar com normas operacionais frágeis',
            'Hierarquia de proximidade desprovida de ferramentas perante a subida dos volumes',
            'Desvios detetados tardiamente por ausência de controlo visual no posto',
          ],
          interventionItems: [
            'Pilotagem diária do arranque e execução do roteiro Lean',
            'Instalação de quadros SQCDP e rituais curtos em cada início de turno',
            'Coaching individual dos gestores no terreno para consolidar reflexos',
          ],
          sustain: 'Chefias de proximidade autónomas na dinamização SQCDP e resolução imediata de desvios.',
          cta: 'Está a preparar o arranque de uma unidade ou uma forte subida de cadência? Asseguremos o seu roteiro no terreno →',
          legal: '*Resultados de projetos selecionados. Os ganhos variam consoante o contexto, a maturidade e o perímetro.',
          image: '/src/assets/images/case_07_seveso_chemical_1795798893245.jpg',
        },
        {
          id: 'cas-05-metallurgy-lab-bottleneck',
          sector: 'Metalurgia & Trefilagem',
          meta: 'Desbloqueio de Gargalo & EBITDA',
          title: '+25% de EBITDA em 6 Meses Desbloqueando a Capacidade da Fábrica',
          desc: 'Sincronização entre produção, laboratório e manutenção com rituais SQCDP partilhados para eliminar tempos de espera.',
          metric: '+25%',
          metricLabel: 'Aumento do EBITDA em 6 meses',
          method: 'Sincronização de Fluxos • Rituais SQCDP • Eliminação de Mudas',
          context:
            'Fábrica rentável sob forte pressão: o laboratório acumulava 30% de atraso, bloqueando as expedições a clientes e degradando a margem.',
          duration: '6 meses',
          teamScope: 'Produção, Laboratório & Manutenção',
          objective:
            'Quebrar os silos entre departamentos para eliminar o estrangulamento do laboratório, acelerar os fluxos e recuperar o EBITDA.',
          kpis: [
            { value: '+25%', label: 'Aumento do EBITDA', delta: 'Impacto direto na rentabilidade' },
            { value: '0 atraso', label: 'Laboratório em sobrecapacidade', delta: 'Contra 30% de atraso inicial' },
          ],
          beforeItems: [
            'Encomendas bloqueadas por um laboratório saturado (30% de atraso)',
            'Paragens imprevistas de equipamentos a penalizar as cadências produtivas',
            'Cada serviço geria as suas prioridades isoladamente, em prejuízo do cliente',
          ],
          interventionItems: [
            'Sincronização diária de prioridades entre produção, laboratório e manutenção',
            'Implementação de indicadores partilhados SQCDP e supervisão ativa no terreno',
            'Eliminação de desperdícios e resolução na origem das avarias recorrentes',
          ],
          sustain: 'Governação unificada através de reuniões flash interdepartamentais que mantêm o laboratório em sobrecapacidade permanente.',
          cta: 'Tem um departamento estrangulado a travar entregas e a penalizar o seu EBITDA? Identifiquemos as suas alavancas em 15 dias no terreno →',
          legal: '*Resultados de projetos selecionados. Os ganhos variam consoante o contexto, a maturidade e o perímetro.',
          image: '/src/assets/images/case_03_aero_lab_1795798890628.jpg',
        },
        {
          id: 'cas-06-bank-commercial-time',
          sector: 'Banca & Serviços Financeiros',
          meta: 'Performance Comercial & Serviços',
          title: '+36% de Vendas com o Mesmo Efetivo Libertando Tempo Comercial',
          desc: 'Eliminação de tarefas burocráticas inúteis, Semana Ideal para gestores de conta e coaching no terreno aos diretores de agência.',
          metric: '+36%',
          metricLabel: 'Subida das vendas',
          method: 'Semana Ideal • Pilotagem Comercial • Coaching no Terreno',
          context:
            'Rede de agências sufocada por burocracia: os gestores de conta não tinham tempo para clientes e as direções apenas geriam olhando para o retrovisor.',
          duration: '9 meses',
          teamScope: 'Rede de Agências Bancárias',
          objective:
            'Gerar crescimento comercial imediato sem contratações, reafetando o tempo para prospeção e reuniões com clientes.',
          kpis: [
            { value: '+36%', label: 'Subida das vendas', delta: 'Com efetivo constante' },
            { value: '+30%', label: 'Reuniões com clientes', delta: 'Tempo libertado da burocracia' },
          ],
          beforeItems: [
            'Gestores de conta absorvidos pelo trabalho administrativo em prejuízo do contacto comercial',
            'Diretores de agência limitados à verificação mensal dos resultados de vendas',
            'Discrepâncias de desempenho comercial muito elevadas entre agências',
          ],
          interventionItems: [
            'Reorganização de tarefas e implementação da Semana Ideal comercial',
            'Criação de rituais semanais curtos dedicados à prospeção ativa',
            'Coaching no terreno a diretores de balcão em situações reais de gestão',
          ],
          sustain: 'Rotinas de gestão comercial e ferramentas de planeamento integradas no funcionamento permanente da rede.',
          cta: 'As suas equipas comerciais ou de serviços estão submersas em tarefas burocráticas? Libertemos o seu tempo de elevado valor acrescentado →',
          legal: '*Resultados de projetos selecionados. Os ganhos variam consoante o contexto, a maturidade e o perímetro.',
          image: '/src/assets/images/case_lean_office_1795728324657.jpg',
        },
        {
          id: 'cas-07-fmcg-procurement',
          sector: 'FMCG & Supply Chain',
          meta: 'Cash & Redução de Custos',
          title: '1,6 M€ de Poupanças Anuais: -20% no Orçamento de Compras',
          desc: 'Mapeamento exaustivo de 8 M€ de despesas, concentração de volumes num painel racionalizado e renegociação direta.',
          metric: '1,6 M€',
          metricLabel: 'Poupanças anuais diretas',
          method: 'Lean Compras • Racionalização de Fornecedores • Análise TCO',
          context:
            'Orçamento de compras de 8 M€ disperso por demasiados fornecedores sem visão estratégica, com impacto negativo na tesouraria e na margem.',
          duration: '12 meses',
          teamScope: 'Direção de Compras (Orçamento 8 M€)',
          objective:
            'Libertar liquidez rapidamente estruturando a política de compras e agregando volumes sem comprometer a qualidade.',
          kpis: [
            { value: '1,6 M€', label: 'Poupanças anuais', delta: 'Impacto direto nos resultados' },
            { value: '-20%', label: 'Orçamento de compras reduzido', delta: 'Sobre base de 8 M€' },
            { value: '-20%', label: 'Painel de fornecedores', delta: 'Volumes concentrados' },
          ],
          beforeItems: [
            'Compras pulverizadas impedindo a empresa de ter poder negocial',
            'Preços e prazos de pagamento aceites passivamente sem concorrência efetiva',
            'Especificações técnicas sobredimensionadas a gerar custos ocultos',
          ],
          interventionItems: [
            'Mapeamento detalhado dos 8 M€ de compras por categoria e fornecedor',
            'Racionalização de 20% do painel e renegociação presencial de contratos',
            'Trabalho conjunto com as operações para cortar a sobre-especificação',
          ],
          sustain: 'Contratos-quadro plurianuais, acompanhamento mensal de poupanças e circuito formal de validação de despesas.',
          cta: 'As suas compras ou custos fixos estão a pesar na sua tesouraria? Avaliemos o seu potencial de poupança rápida →',
          legal: '*Resultados de projetos selecionados. Os ganhos variam consoante o contexto, a maturidade e o perímetro.',
          image: '/src/assets/images/case_10_procurement_1795798891947.jpg',
        },
        {
          id: 'cas-08-cosmetics-subsidiary',
          sector: 'Cosmética & FMCG',
          meta: 'Direção-Geral & Crescimento',
          title: 'De Zero a 1,5 M€ de Faturação: Criar e Gerir uma Filial Internacional',
          desc: 'Criação ex nihilo da filial: recrutamento de equipas, logística local, referenciação na grande distribuição e gestão de P&L.',
          metric: '1,5 M€',
          metricLabel: 'Faturação criada a partir do zero',
          method: 'Direção-Geral • Supply Chain Local • Negociação com a Grande Distribuição',
          context:
            'Grupo internacional com o objetivo de conquistar um novo mercado europeu partindo do zero absoluto (zero clientes, zero equipa, zero logística).',
          duration: '7 anos',
          teamScope: 'Direção-Geral (Comercial, Supply Chain, Finanças, RH)',
          objective:
            'Construir de raiz uma filial rentável, estruturar a sua cadeia logística e posicionar as suas marcas na grande distribuição.',
          kpis: [
            { value: '1,5 M€', label: 'Faturação gerada', delta: 'Partindo do zero' },
            { value: '100%', label: 'Operações estruturadas', delta: 'Equipas, logística, finanças, RH' },
          ],
          beforeItems: [
            'Ausência total de presença jurídica, logística ou comercial no país',
            'Centrais de compras por conquistar e força de vendas inteiramente por recrutar',
            'Modelo operacional do grupo a necessitar de adaptação às especificidades locais',
          ],
          interventionItems: [
            'Constituição societária, recrutamento e formação de todas as equipas',
            'Desenho da supply chain local, do controlo financeiro e dos processos de RH',
            'Negociação direta com as centrais de compras e pilotagem comercial no terreno',
          ],
          sustain: 'Filial totalmente estruturada, com rede de distribuição ativa e processos comerciais autónomos.',
          cta: 'Está a estruturar um novo negócio ou a liderar uma transformação global? Analisemos os seus desafios de direção →',
          legal: '*Resultados de projetos selecionados. Os ganhos variam consoante o contexto, a maturidade e o perímetro.',
          image: '/src/assets/images/case_nutra_line_1795728320764.jpg',
        },
      ],
    },
    testimonials: {
      kicker: 'Testemunhos Anonimizados',
      title: 'Avaliações de Direções-Gerais & Industriais',
      subtitle:
        'Testemunhos anonimizados de dirigentes após acompanhamento no terreno com a equipa OPEX Lean.',
      playLabel: 'Retomar deslocação',
      pauseLabel: 'Colocar em pausa',
      prevLabel: 'Testemunho anterior',
      nextLabel: 'Testemunho seguinte',
      verifiedLabel: 'Testemunho verificado',
      items: [
        {
          role: 'Diretor de Operações Industriais & Transformação',
          sector: 'Aeronáutica',
          quote:
            '« Autonomia, pragmatismo, elevada capacidade de compromisso, colaboração e orientação para a ação e os resultados. Eis as principais qualidades que a equipa OPEX Lean soube implementar com sucesso nas nossas organizações. Obrigado mais uma vez pelo gosto pelos desafios e pela capacidade de entregar apesar da complexidade do momento! »',
        },
        {
          role: 'Diretor-Geral / VP Compras & P&L Industrial',
          sector: 'Metalurgia & Química',
          quote:
            '« Tive a oportunidade de trabalhar com a equipa OPEX Lean num projeto de gestão da mudança que eu liderava. A equipa OPEX Lean ajudou-nos muito a iniciar a recuperação gerencial de que precisávamos na produção e na manutenção, sobretudo graças à sua abordagem de terreno (hands-on), ao seu empenho e à sua energia para ter sucesso. Não hesitarei em voltar a recorrer à equipa OPEX Lean no futuro para liderar uma transformação operacional. »',
        },
        {
          role: 'Diretor Regional / Diretor-Geral',
          sector: 'Grande Distribuição',
          quote:
            '« A equipa OPEX Lean ajudou-nos fortemente a implementar o nosso programa Satisfação 2.0; uma reestruturação das bases de trabalho nas nossas lojas assente numa organização ótima. Great job! »',
        },
        {
          role: 'Diretor de Rede Retail',
          sector: 'Distribuição multi-lojas',
          quote:
            '« Foi um prazer trabalhar com a equipa OPEX Lean. O seu entusiasmo, a sua experiência e o seu profissionalismo tiveram um impacto decisivo no nosso projeto operacional. A sua forte capacidade de escuta e a aptidão para desafiar a minha equipa de diretores regionais foram também determinantes para o nosso sucesso. »',
        },
        {
          role: 'Managing Director',
          sector: 'Indústria & Distribuição',
          quote:
            '« Muito direto e objetivo. Excelente gestão de recursos humanos e do trabalho em equipa. Excelente conhecimento dos fornecedores! »',
        },
      ],
    },
    toolsSection: {
      kicker: 'Caixa de Ferramentas Executiva · 73 Métodos',
      title: 'As 73 Fichas de Terreno Ilustradas (Com Simuladores)',
      subtitle:
        'Consulte definições operacionais, regras práticas, exemplos numéricos, bibliografia original e simuladores integrados (Takt Time, OEE, Kanban, Stock de Segurança e TCO).',
      openCatalogBtn: 'Abrir Catálogo Completo (73)',
      openDiagnosticBtn: 'Fazer Auto Diagnóstico 6×30',
    },
    form: {
      kicker: 'Contacto Direto · Resposta em 24h Úteis',
      title: 'Solicitar Diagnóstico Operacional',
      subtitle:
        'Partilhe o seu contexto industrial ou logístico. Analisamos o potencial de ganhos em produtividade, margem EBITDA e libertação de tesouraria antes de qualquer compromisso.',
      nameLabel: 'Nome Completo *',
      namePh: 'Ex.: João Silva',
      companyLabel: 'Empresa / Unidade *',
      companyPh: 'Ex.: Indústria Metalúrgica SA',
      emailLabel: 'Email Profissional *',
      emailPh: 'nome@empresa.pt',
      phoneLabel: 'Telefone / WhatsApp *',
      phonePh: '+351 912 000 000',
      regionLabel: 'País / Região *',
      regions: ['Portugal', 'França', 'Espanha / Europa', 'Outro'],
      sizeLabel: 'Dimensão da Operação',
      sizes: ['< 50 colaboradores', '50 – 150 colaboradores', '150 – 500 colaboradores', '> 500 colaboradores'],
      priorityLabel: 'Prioridade Principal',
      priorities: [
        'Aumentar produtividade & OEE sem CAPEX',
        'Reduzir stocks & libertar tesouraria',
        'Melhorar fiabilidade de entrega',
        'Reduzir custos de Compras & Supply Chain',
        'Direção Interina / Gap Management / Recuperação',
        'Estruturar rituais Lean & Supervisão Ativa',
      ],
      notesLabel: 'Contexto, Desafios ou KPIs Alvo',
      notesPh: 'Descreva brevemente o número de linhas/equipas, principais gargalos ou metas pretendidas...',
      submit: 'Enviar Pedido de Diagnóstico Operacional',
      submitting: 'A enviar pedido...',
      privacyNote: 'Tratamento estritamente confidencial (RGPD · NDA disponível desde o 1.º contacto).',
      errRequired: 'Por favor preencha os campos obrigatórios (Nome, Empresa, Email e Telefone).',
      errEmail: 'Por favor indique um endereço de email profissional válido.',
      confTitle: 'Pedido registado com sucesso',
      confDesc:
        'A sua solicitação foi preparada. Pode confirmar o envio por WhatsApp, Email ou agendar diretamente uma conversa executiva no calendário.',
      refLabel: 'Referência do Pedido',
      labels: {
        contact: 'Contacto',
        company: 'Empresa',
        email: 'Email',
        phone: 'Telefone',
        zone: 'Zona & Dimensão',
        challenge: 'Prioridade',
        notes: 'Notas',
      },
      confWa: 'Enviar por WhatsApp',
      confMail: 'Abrir no Email',
      confCopy: 'Copiar resumo',
      confCopied: 'Resumo copiado!',
      confReset: 'Enviar outro pedido',
    },
    faq: {
      kicker: 'Perguntas Frequentes',
      title: 'Questões habituais de Administrações e Direções Industriais',
      subtitle: 'Respostas diretas sobre método, garantia contratual, prazos e envolvimento das equipas.',
      categories: [
        { id: 'all', label: 'Todas' },
        { id: 'garantia', label: 'Garantia & ROI' },
        { id: 'terreno', label: 'Método no Terreno' },
        { id: 'equipas', label: 'Equipas & Gestão' },
      ],
      items: [
        {
          category: 'garantia',
          q: 'Como funciona na prática a cláusula contratual de 50% ao Dia 90?',
          a: 'Nos primeiros 15 dias definimos e validamos com a Direção e o Controlo de Gestão 3 KPIs objetivos e auditáveis (ex.: OEE da linha gargalo, Lead Time ou redução de valor de stock e OTIF). Se ao Dia 90 as metas acordadas não forem alcançadas, reembolsamos ou abatem-se contratualmente 50% dos honorários da missão.',
        },
        {
          category: 'garantia',
          q: 'É necessário investir em novas máquinas ou software caro (MES/ERP)?',
          a: 'Não. A nossa regra base é extrair primeiro entre +15% e +30% de capacidade oculta e tesouraria dos ativos atuais (redução de trocas SMED, eliminação de micro-paragens, re-slotting de armazém e gestão visual física) antes de recomendar qualquer CAPEX.',
        },
        {
          category: 'terreno',
          q: 'O trabalho é feito à distância ou presencialmente no chão de fábrica?',
          a: 'A presença é no terreno (Gemba) junto às linhas, armazéns e equipas em Portugal, França e projetos internacionais. Passamos mais de 85% do tempo na oficina ou armazém com operadores e chefias, não encerrados em gabinetes.',
        },
        {
          category: 'terreno',
          q: 'Em quanto tempo se observam os primeiros resultados?',
          a: 'Os primeiros Quick Wins operacionais (organização de fluxos, rituais AIC diários, eliminação de bloqueios evidentes) surgem logo nas duas primeiras semanas. Os impactos consolidados em produtividade, OTIF e libertação de caixa consolidam-se entre os 45 e os 90 dias.',
        },
        {
          category: 'equipas',
          q: 'Como garantem que as equipas mantêm os resultados após a vossa saída?',
          a: 'Nunca executamos «no lugar» da equipa interna de forma isolada. Formamos os supervisores no posto de trabalho em supervisão ativa, construímos padrões visuais simples com os operadores e transferimos rituais SQCDP diários e auditorias curtas antes de fechar a missão.',
        },
        {
          category: 'equipas',
          q: 'Também assumem missões de Gap Management / Direção Interina?',
          a: 'Sim. Em casos de ausência súbita, reestruturação urgente ou arranque de unidade, assumimos rapidamente funções executivas de Direção de Operações, Unidade Industrial, Supply Chain ou Compras garantindo continuidade imediata e preparação da sucessão.',
        },
      ],
    },
    footer: {
      desc: 'Excelência Operacional, Lean Terreno, Supply Chain & Gap Management em Portugal, França e Europa. 0 Slides · 100 % Terreno · Garantia contratual D90.',
      navTitle: 'Navegação',
      testimonialsLink: 'Testemunhos',
      zonesTitle: 'Zonas de Intervenção',
      zones: [
        'Portugal (Lisboa, Porto, Centro)',
        'França (Todo o território)',
        'Europa Ocidental & Espanha',
        'Mobilidade 100 % Terreno',
      ],
      contactTitle: 'Contacto Direto',
      seoLine:
        'OPEX Lean · Consultoria Executiva em Excelência Operacional, Lean Management Gemba, Redução de Custos, Compras & Supply Chain e Gestão de Transição (PT-PT / FR-FR).',
      rights: 'Todos os direitos reservados.',
      privacy: 'Política de Privacidade & RGPD',
      cookies: 'Preferências de Cookies',
    },
    cookie: {
      title: 'Confidencialidade & Cookies',
      desc: 'Utilizamos apenas armazenamento técnico essencial para memorizar o seu idioma e progresso dos diagnósticos locais. Sem publicidade nem rastreio invasivo.',
      more: 'Política de Privacidade',
      reject: 'Apenas essenciais',
      accept: 'Aceitar',
    },
  },
  fr: {
    nav: {
      approach: 'Approche',
      methodology: 'Méthodologie',
      experience: 'Cas Réels',
      founder: 'Direction Exécutive',
      hub: 'Auto diagnostics',
      roi: 'Vos Gains Potentiels',
      tools: '73 Fiches Terrain',
      cta: 'Diagnostic Opérationnel',
    },
    hero: {
      guarantee: 'Garantie contractuelle · 50 % remboursés à J90',
      title1: 'Productivité et Marge EBITDA en',
      title2: '90 Jours sur le Terrain.',
      subtitle:
        'Nous transformons les opérations industrielles et logistiques en France et au Portugal sans théorie ni CAPEX lourd. Engagement contractuel sur 3 KPI chiffrés.',
      anchors: [
        {
          lead: '0 Slide, 100 % Terrain',
          text: 'Intervention directe sur le Gemba au pied des lignes et avec vos encadrants dès le Jour 1.',
        },
        {
          lead: 'Capacité sans CAPEX',
          text: 'Libération de +15 % à +30 % de capacité cachée avec baisse du Lead Time et des stocks.',
        },
        {
          lead: 'Transfert & Autonomie',
          text: 'Rituels SQCDP et supervision active ancrés dans vos équipes internes avant notre départ.',
        },
      ],
      ctaPrimary: 'Demander un Diagnostic Opérationnel',
      ctaSecondary: 'Voir les Cas Réels',
      ctaPrinciples: 'Hub des Auto diagnostics',
      panelTitle: 'Engagement d’Exécution',
      panelSubtitle: 'Résultats mesurables en 90 jours',
      panelTag: 'ROI > 4×',
      metrics: [
        {
          value: '+30 %',
          label: 'Productivité & TRS / OEE',
          desc: 'Gain de capacité sur goulots via SMED, TPM et supervision active.',
        },
        {
          value: '-35 %',
          label: 'Cash Immobilisé',
          desc: 'Réduction des stocks et en-cours tout en fiabilisant les délais.',
        },
        {
          value: '50 %',
          label: 'Clause de Garantie J90',
          desc: 'Remboursement de 50 % des honoraires si les 3 KPI contractuels ne sont pas atteints.',
        },
      ],
    },
    comparison: {
      kicker: 'Approche Différenciante',
      title: 'Pourquoi le conseil classique échoue au pied des lignes',
      subtitle:
        'Les dirigeants n’ont pas besoin d’un rapport de 120 pages. Ils ont besoin d’une exécution terrain quotidienne qui se voit au compte de résultat et sur la trésorerie.',
      tradTag: 'Modèle Traditionnel',
      tradTitle: 'Conseil de Cabinet',
      tradItems: [
        'Consultants juniors menant des entretiens théoriques en salle de réunion',
        'Audits figés livrés sous forme de longs diaporamas PowerPoint',
        'Recommandations dépendantes d’achats machines ou ERP coûteux',
        'Aucun engagement contractuel sur le TRS, l’OTIF ou la marge EBITDA',
        'Retour aux anciennes habitudes 3 mois après la fin de mission',
      ],
      opexTag: 'Modèle OpEx Lean',
      opexTitle: 'Intervention Exécutive Gemba-First',
      opexItems: [
        {
          lead: 'Direction Senior (+25 ans) :',
          text: 'Intervention directe d’un dirigeant ayant piloté usines, achats et supply chain internationale.',
        },
        {
          lead: '0 Slide, 100 % Terrain :',
          text: 'Diagnostic opérationnel sur le Gemba et premiers Quick Wins dès les 15 premiers jours.',
        },
        {
          lead: 'Capacité sans CAPEX :',
          text: 'Attaque ciblée des changements de série, micro-arrêts, rebuts et stocks dormants.',
        },
        {
          lead: '3 KPI Contractuels à J90 :',
          text: 'Engagement écrit assorti d’un remboursement de 50 % en cas de non-atteinte.',
        },
        {
          lead: 'Autonomie Pérenne :',
          text: 'Coaching terrain des chefs d’équipe, matrices ILUO et rituels SQCDP appropriés.',
        },
      ],
    },
    methodology: {
      kicker: 'Méthodologie en 4 Temps',
      title: 'De la vérité terrain à l’autonomie complète en 90 jours',
      subtitle:
        'Une cadence structurée pour débloquer du cash et de la capacité sans perturber la production en cours.',
      objectiveLabel: 'Objectif',
      actionsLabel: 'Actions Clés sur le Terrain',
      steps: [
        {
          num: '01',
          phase: 'Semaines 1 – 2 · Diagnostic',
          title: 'Immersion Gemba & Chiffrage des Pertes',
          objective:
            'Mesurer la capacité cachée réelle, isoler le goulot et valider 3 KPI contractuels avec la Direction.',
          actions: [
            {
              lead: 'Observation directe :',
              text: 'Relevé réel du TRS/OEE, temps de cycle, changements SMED et cartographie VSM.',
            },
            {
              lead: 'Pont Financier P&L :',
              text: 'Traduction de chaque perte physique en impact annuel EBITDA et trésorerie.',
            },
            {
              lead: 'Quick Wins J15 :',
              text: 'Levée immédiate des premiers blocages organisationnels sans Capex.',
            },
          ],
        },
        {
          num: '02',
          phase: 'Semaines 3 – 6 · Stabilisation',
          title: 'Standards Visuels, Rituels AIC & Flux',
          objective:
            'Stabiliser les cadences par équipe, gommer les écarts inter-équipes et installer le pilotage visuel.',
          actions: [
            {
              lead: 'Rituels SQCDP :',
              text: 'Animation à intervalle court (AIC1 / AIC2) debout devant les tableaux atelier.',
            },
            {
              lead: 'Standards & ILUO :',
              text: 'Fiches visuelles au poste et plan de polyvalence sur les opérations sensibles.',
            },
            {
              lead: 'SMED & Flux Tiré :',
              text: 'Division des temps de réglage et lissage de charge devant le goulot.',
            },
          ],
        },
        {
          num: '03',
          phase: 'Semaines 7 – 10 · Accélération',
          title: 'Performance TRS, Achats & Stocks',
          objective:
            'Convertir les gains techniques en marge vendable, baisse de stock et économies achats.',
          actions: [
            {
              lead: 'TPM & Fiabilité :',
              text: 'Maintenance autonome de 1er niveau et éradication du Top 5 des pannes.',
            },
            {
              lead: 'Supply & Stocks :',
              text: 'Segmentation des stocks, recalcul statistique des stocks de sécurité et flux tiré.',
            },
            {
              lead: 'A3 & 8D :',
              text: 'Suppression durable des principales causes de rebuts et réclamations clients.',
            },
          ],
        },
        {
          num: '04',
          phase: 'Semaines 11 – 12 · Pérennisation',
          title: 'Transfert Managérial & Clôture Contractuelle',
          objective:
            'Garantir que vos équipes conservent et amplifient la performance sans assistance extérieure.',
          actions: [
            {
              lead: 'Coaching actif :',
              text: 'Validation en situation réelle de l’autonomie des chefs d’équipe sur les rituels.',
            },
            {
              lead: 'Audit J90 :',
              text: 'Constat chiffré contradictoire des 3 KPI contractuels avec le contrôle de gestion.',
            },
            {
              lead: 'Plan à 6 mois :',
              text: 'Feuille de route transmise au CODIR pour poursuivre l’amélioration continue.',
            },
          ],
        },
      ],
      summaryItems: [
        {
          lead: 'Zéro bureaucratie :',
          text: 'Des arbitrages pris au pied des lignes plutôt que dans des comptes-rendus stériles.',
        },
        {
          lead: 'Langage P&L :',
          text: 'Chaque action atelier est pilotée pour son impact chiffré sur l’EBITDA et la trésorerie.',
        },
        {
          lead: 'Risque partagé :',
          text: 'Garantie contractuelle écrite de 50 % à J90 sur vos indicateurs cibles.',
        },
      ],
      cta: 'Demander un Diagnostic Opérationnel',
    },
    founder: {
      kicker: 'LEAN MANAGEMENT & MANAGEMENT DE TRANSITION · OPEX LEAN',
      headline:
        'Armandino Seixas — Consultant Senior en Excellence Opérationnelle, Lean Management & Transition',
      role: "Fondateur d'OPEX Lean · Interventions terrain en France & au Portugal",
      location: 'Oeiras / Lisbonne · Mobilité 100 % France, Portugal & Europe',
      bioParagraphs: [
        "Plus de 25 ans d'expérience opérationnelle en France et au Portugal comme Directeur Général, Directeur des Achats, Directeur des Ressources Humaines et membre de CODIR, avant de fonder OPEX Lean. Je connais la pression du P&L, la réalité de l'atelier et les limites des méthodes théoriques qui s'essoufflent en six mois.",
        "J'interviens directement en production, maintenance, logistique, achats et management de proximité pour déployer le Lean au Gemba, ancrer la supervision active et obtenir des résultats mesurables.",
        'Je transforme les entreprises en améliorant leurs comportements, leurs routines et leurs résultats. Pas en ajoutant des slides.',
      ],
      deviseTitle: '0 Slide · 100 % Terrain',
      deviseDesc:
        'Diagnostic terrain de 15 jours ouvrés, déploiement au Gemba et garantie de remboursement de 50 % des honoraires si les objectifs convenus ne sont pas atteints.',
      linkedinBtn: 'Profil LinkedIn',
      pageCta: 'Découvrir Parcours & Posture Exécutive',
      stats: [
        { value: '+25 ans', label: 'Expérience Direction & Terrain' },
        { value: '+50', label: 'Entreprises accompagnées' },
        { value: '50 %', label: 'Garantie sur objectifs' },
      ],
      expKicker: 'POSTURE EXÉCUTIVE & LÉGITIMITÉ TERRAIN',
      expTitle: "J'ai été de l'autre côté de la table avant de faire du conseil",
      expDesc:
        "Créer une filiale de zéro, piloter un portefeuille d'achats de 8 M€, restructurer une organisation de 150 à 100 personnes ou redresser un résultat de -3,5 M€ à +3 M€ : j'ai mené ces décisions de l'intérieur avant d'accompagner mes clients.",
      manifeste:
        "Ni théorie hors-sol ni rapports sans suite : j'intègre vos équipes au Gemba, j'installe la supervision active et je clarifie les rôles pour que l'autonomie et les gains tiennent après mon départ.",
      quote:
        '« Je transforme les entreprises en améliorant leurs comportements, leurs routines et leurs résultats. Pas en ajoutant des slides. »',
      bannerTag: '0 SLIDE · 100 % TERRAIN',
      bannerText:
        "Du CODIR à l'atelier : supervision active, routines simples et résultats durables.",
      bannerMeta: '+25 ans · FR / PT / Europe',
      pillarsTitle: "Les 3 Piliers d'Intervention Directe",
      pillars: [
        {
          num: '01',
          title: 'Excellence Opérationnelle & Lean',
          desc: 'Diagnostic Gemba, flux tirés, chantiers Kaizen, rituels courts, supervision active et coaching de proximité.',
        },
        {
          num: '02',
          title: 'Gap Management & Management de Transition',
          desc: "Continuité de direction, redémarrage d'unité, redressement de site, restructuration et pilotage de transition.",
        },
        {
          num: '03',
          title: 'Achats, Supply Chain & Lean RH',
          desc: 'Structuration achats, externalisation logistique, grille salariale, évaluation objective et conduite du changement.',
        },
      ],
      credentialsTitle: 'Références Exécutives Éprouvées',
      credentials: [
        {
          code: 'DIRECTION & TRANSITION',
          title: 'Direction Générale & Redressement',
          detail:
            "Création de filiale, pilotage CODIR, redémarrage d'unité et retournement P&L (-3,5 M€ → +3 M€, 150 → 100 personnes).",
        },
        {
          code: 'ACHATS & SUPPLY CHAIN',
          title: 'Achats & Externalisation Logistique',
          detail:
            "Structuration d'équipe achats, -20 % de coûts sur un portefeuille de 8 M€ et externalisation logistique clé en main.",
        },
        {
          code: 'PRODUCTION & MAINTENANCE',
          title: 'Flux Tirés & Performance Atelier',
          detail:
            'Dégoulottage, chantiers Kaizen, fiabilisation maintenance et gains mesurés de +27 % à +30 % en productivité et EBITDA.',
        },
        {
          code: 'HUMAIN & GEMBA',
          title: 'Supervision Active & Lean RH',
          detail:
            'Rituels au Gemba, coaching terrain, refonte grille salariale, évaluation du personnel et dialogue social apaisé.',
        },
      ],
      trackTitle: 'Résultats Mesurés sur Missions & Expériences',
      trackItems: [
        {
          metric: '+300 %',
          label: "Production après redémarrage d'unité",
          detail:
            'Redéfinition des rôles, planification terrain, feuille de route Lean et structuration OpEx sur site chimique et métallurgique.',
        },
        {
          metric: '+30 %',
          label: 'Productivité sur laminoirs',
          detail:
            'Clarification des responsabilités, rituels courts, supervision active et groupes de travail de performance.',
        },
        {
          metric: '+27 %',
          label: 'Production & EBITDA',
          detail:
            'Dégoulottage du laboratoire en flux tiré, synchronisation planning, tours de terrain et chantiers Kaizen.',
        },
        {
          metric: '-20 % & -3,5 M€ → +3 M€',
          label: 'Achats (8 M€) & Redressement (150 → 100)',
          detail:
            "-20 % de coûts d'achats sur 8 M€, externalisation logistique et retournement de résultat (-3,5 M€ à +3 M€, >30 % de coûts, 150 à 100 personnes).",
        },
      ],
      sectorsTitle: "Les 9 Secteurs d'Intervention Directe",
      sectors: [
        'Aéronautique & Spatial',
        'Métallurgie & Fonderies',
        'Chimie & Sites Seveso',
        'Luxe & Agencement',
        'Grande Distribution & Retail',
        'FMCG & Bio / Compléments alimentaires',
        'Cimenteries & Industrie lourde',
        'Banque & Assurances',
        'Services hospitaliers & IT',
      ],
    },
    cases: {
      kicker: 'Preuves Terrain Vérifiées',
      title: 'Cas Réels de Transformation Industrielle & Logistique',
      subtitle:
        'Exemples concrets de missions menées directement sur le terrain en industrie, logistique et achats en Europe.',
      cardAction: 'Voir détail & actions',
      disclaimer:
        '*Résultats de projets sélectionnés. Les gains varient selon le contexte, la maturité et le périmètre.',
      modalContextLabel: 'Contexte Opérationnel',
      modalDurationLabel: 'Durée',
      modalScopeLabel: 'Périmètre',
      modalObjectiveLabel: 'Objectif du Projet',
      modalResultsTitle: 'Résultats Chiffrés',
      modalBeforeTitle: 'Situation Initiale (Avant)',
      modalActionsTitle: 'Actions Menées sur le Gemba',
      modalSustainLabel: 'Pérennisation & Autonomie',
      modalPrev: 'Cas précédent',
      modalNext: 'Cas suivant',
      modalCta: 'Appliquer cette approche à mon site',
      items: [
        {
          id: 'cas-01-fmcg-turnaround',
          sector: 'FMCG & Produits de Grande Consommation',
          meta: 'Turnaround & Redressement',
          title: 'Sauvetage & Retournement : +6,5 M€ de Résultat Net en 24 Mois',
          desc: "Mesure des charges réelles sur le terrain, redimensionnement de l'organisation et suppression des coûts sans valeur ajoutée.",
          metric: '+6,5 M€',
          metricLabel: 'Retournement du résultat net',
          method: 'Lean Organisation • Cartographie Processus • Pilotage Économique',
          context:
            "Entreprise FMCG en déficit de 3,5 M€ dont la survie était menacée par des coûts fixes hors de contrôle et une structure surdimensionnée.",
          duration: '24 mois',
          teamScope: 'Direction Organisation & Effectifs (150 → 100 pers.)',
          objective:
            "Stopper les pertes et rebâtir une organisation rentable alignée sur le volume réel d'activité.",
          kpis: [
            { value: '+6,5 M€', label: 'Retournement résultat', delta: 'De -3,5 M€ de perte à +3 M€ de bénéfice' },
            { value: '-30 %', label: 'Réduction des coûts', delta: 'Frais fixes et structure' },
            { value: '-33 %', label: 'Redimensionnement', delta: '150 → 100 collaborateurs' },
          ],
          beforeItems: [
            "Déficit de 3,5 M€ mettant en péril la pérennité de l'entreprise",
            'Organisation de 150 personnes alourdie par des doublons',
            'Aucune visibilité sur la rentabilité réelle par service',
          ],
          interventionItems: [
            'Mesure terrain des charges réelles et cartographie des processus',
            'Exécution du plan de restructuration au côté de la direction générale',
            'Clarification des responsabilités et suppression des tâches inutiles',
          ],
          sustain: 'Structure allégée et responsabilisée générant +3 M€ de bénéfice net récurrent.',
          cta: "Votre rentabilité s'érode ou votre structure pèse trop lourd sur vos marges ? Échangeons sur votre situation →",
          legal: '*Résultats de projets sélectionnés. Les gains varient selon le contexte, la maturité et le périmètre.',
          image: '/src/assets/images/case_12_org_turnaround_1795798891261.jpg',
        },
        {
          id: 'cas-02-aero-capacity',
          sector: 'Aéronautique & Métallurgie',
          meta: 'Capacité Cachée & Zéro CAPEX',
          title: "+30 % de Capacité de Production Libérée sans Un Euro d'Investissement",
          desc: "Coaching des chefs d'équipe en atelier, chasse aux micro-arrêts et mise en place de la supervision active terrain.",
          metric: '+30 %',
          metricLabel: 'Gain de productivité sans CAPEX',
          method: 'Supervision Active • Semaine Idéale • Management Visuel',
          context:
            'Ateliers aéronautiques sous tension : la direction devait augmenter ses volumes livrables rapidement sans acheter de nouvelles machines.',
          duration: '6 mois',
          teamScope: 'Ateliers de Production Industrielle',
          objective:
            "Révéler la capacité cachée des lignes existantes par la maîtrise des temps standards et la présence terrain de l'encadrement.",
          kpis: [
            { value: '+30 %', label: 'Productivité gagnée', delta: 'À parc machines constant' },
            { value: '0 €', label: 'Investissement CAPEX', delta: '100 % gains organisationnels' },
          ],
          beforeItems: [
            'Capacité machine grignotée par des micro-arrêts non traités',
            "Chefs d'équipe noyés dans l'administratif et absents du terrain",
            "Écarts de performance majeurs d'une équipe postée à l'autre",
          ],
          interventionItems: [
            'Observation directe au poste et élimination des temps morts',
            'Mise en place de points flash horaires pour corriger les dérives à chaud',
            'Structuration de la Semaine Idéale des managers de proximité',
          ],
          sustain: "Rituels de supervision active et suivis horaires ancrés dans les habitudes des chefs d'équipe.",
          cta: 'Vos lignes manquent de capacité mais vous voulez éviter de lourds investissements ? Parlons de votre diagnostic terrain (15 jours) →',
          legal: '*Résultats de projets sélectionnés. Les gains varient selon le contexte, la maturité et le périmètre.',
          image: '/src/assets/images/case_aerospace_ops_1795511927919.jpg',
        },
        {
          id: 'cas-03-retail-network',
          sector: 'Retail & Distribution',
          meta: 'Performance Réseau & Autonomie',
          title: '+5 % de Productivité Magasins & Équipes Autonomes sur 6 Pays',
          desc: "Déploiement d'outils de planification simples, standardisation des routines magasin et responsabilisation des équipes terrain.",
          metric: '+5 %',
          metricLabel: 'Hausse de productivité magasins',
          method: 'Outils Planification • Standardisation • Autonomie Équipes',
          context:
            'Réseau de distribution en forte expansion freiné par des magasins débordés, des méthodes disparates et des équipes trop dépendantes du siège.',
          duration: '13 mois',
          teamScope: 'Réseau de Magasins (6 pays européens)',
          objective:
            "Libérer de la productivité en magasin tout en améliorant simultanément l'accueil client et l'engagement des équipes.",
          kpis: [
            { value: '+5 %', label: 'Productivité gagnée', delta: 'Sur le réseau magasins' },
            { value: '+2,5 %', label: 'Expérience client', delta: 'Satisfaction mesurée en point de vente' },
            { value: '+3 %', label: 'Expérience collaborateur', delta: 'Autonomie et engagement' },
          ],
          beforeItems: [
            "Équipes subissant les pics d'activité faute d'outils de planification",
            "Pratiques hétérogènes dégradant la performance d'un site à l'autre",
            'Encadrement saturé par le micro-management des tâches courantes',
          ],
          interventionItems: [
            'Mise en place d\'outils de planification visuels calés sur les flux clients',
            'Standardisation des gestes clés (réception, mise en rayon, caisse)',
            'Accompagnement terrain pour rendre les équipes autonomes au quotidien',
          ],
          sustain: 'Standards opérationnels et outils de planification intégrés au pilotage courant sur les 6 pays.',
          cta: 'Votre réseau grandit plus vite que votre organisation terrain ? Échangeons sur l\'alignement de vos points de vente →',
          legal: '*Résultats de projets sélectionnés. Les gains varient selon le contexte, la maturité et le périmètre.',
          image: '/src/assets/images/case_05_retail_clean_1795798913802.jpg',
        },
        {
          id: 'cas-04-chemical-restart',
          sector: 'Chimie & Métallurgie',
          meta: 'Montée en Cadence & Sécurité',
          title: '+300 % de Production en 6 Mois : Piloter un Redémarrage Critique',
          desc: "Pilotage terrain du redémarrage de l'unité, déploiement des rituels SQCDP et coaching rapproché des managers.",
          metric: '+300 %',
          metricLabel: 'Volume de production en 6 mois',
          method: 'Feuille de Route Lean • Rituels SQCDP • Coaching Terrain',
          context:
            "Unité chimique en redémarrage critique : la direction devait sécuriser une montée en cadence massive sans perte de maîtrise opérationnelle.",
          duration: '6 mois',
          teamScope: 'Unité de Production Chimique',
          objective:
            'Atteindre la pleine capacité industrielle en installant une discipline opérationnelle et des routines managériales solides.',
          kpis: [
            { value: '+300 %', label: 'Volume de production', delta: 'En seulement 6 mois' },
            { value: '100 %', label: 'Rituels SQCDP actifs', delta: "Sur l'ensemble des équipes" },
          ],
          beforeItems: [
            'Installation à relancer avec des standards de conduite fragiles',
            "Encadrement de proximité démuni face à l'accélération des volumes",
            'Dérives détectées trop tardivement faute de suivi visuel au poste',
          ],
          interventionItems: [
            'Pilotage quotidien du redémarrage et exécution de la feuille de route Lean',
            'Installation des tableaux SQCDP et rituels courts à chaque prise de poste',
            'Coaching individuel des managers sur le terrain pour ancrer les réflexes',
          ],
          sustain: "Managers de proximité autonomes sur l'animation SQCDP et le traitement immédiat des écarts.",
          cta: 'Vous préparez un redémarrage d\'unité ou une forte montée en cadence ? Sécurisons votre feuille de route terrain →',
          legal: '*Résultats de projets sélectionnés. Les gains varient selon le contexte, la maturité et le périmètre.',
          image: '/src/assets/images/case_07_seveso_chemical_1795798893245.jpg',
        },
        {
          id: 'cas-05-metallurgy-lab-bottleneck',
          sector: 'Métallurgie & Tréfilerie',
          meta: 'Déblocage Goulot & EBITDA',
          title: "+25 % d'EBITDA en 6 Mois en Débloquant la Capacité de l'Usine",
          desc: "Synchronisation entre production, laboratoire et maintenance avec rituels SQCDP partagés pour éliminer les temps d'attente.",
          metric: '+25 %',
          metricLabel: "Hausse de l'EBITDA en 6 mois",
          method: 'Synchronisation Flux • Rituels SQCDP • Élimination Muda',
          context:
            'Usine rentable sous pression : le laboratoire saturait à 30 % de retard, bloquant les expéditions clients et érodant la marge.',
          duration: '6 mois',
          teamScope: 'Production, Laboratoire & Maintenance',
          objective:
            'Casser les silos entre services pour résorber le goulot laboratoire, accélérer les flux et redresser l\'EBITDA.',
          kpis: [
            { value: '+25 %', label: "Hausse de l'EBITDA", delta: 'Impact direct sur la rentabilité' },
            { value: '0 retard', label: 'Labo en surcapacité', delta: 'Contre 30 % de retard au départ' },
          ],
          beforeItems: [
            'Commandes bloquées par un laboratoire engorgé (30 % de retard)',
            'Arrêts équipements subis freinant les cadences de production',
            'Chaque service pilotait ses priorités au détriment du flux client',
          ],
          interventionItems: [
            'Synchronisation quotidienne des priorités entre production, labo et maintenance',
            "Déploiement d'indicateurs partagés SQCDP et supervision active sur le terrain",
            'Élimination des gaspillages et résolution à la source des pannes récurrentes',
          ],
          sustain: 'Gouvernance unifiée par des points flash inter-services maintenant durablement le laboratoire en surcapacité.',
          cta: 'Un service goulot freine vos livraisons et pèse sur votre EBITDA ? Identifions vos leviers en 15 jours sur le terrain →',
          legal: '*Résultats de projets sélectionnés. Les gains varient selon le contexte, la maturité et le périmètre.',
          image: '/src/assets/images/case_03_aero_lab_1795798890628.jpg',
        },
        {
          id: 'cas-06-bank-commercial-time',
          sector: 'Banque & Services Financiers',
          meta: 'Performance Commerciale & Tertiaire',
          title: '+36 % de Ventes à Effectif Constant en Libérant le Temps Commercial',
          desc: "Suppression des tâches administratives inutiles, Semaine Idéale des conseillers et coaching terrain des directeurs d'agence.",
          metric: '+36 %',
          metricLabel: 'Hausse des ventes',
          method: 'Semaine Idéale • Pilotage Commercial • Coaching Terrain',
          context:
            "Réseau d'agences bridé par la paperasse : les conseillers manquaient de temps face client et les directeurs pilotaient uniquement au rétroviseur.",
          duration: '9 mois',
          teamScope: "Réseau d'Agences Bancaires",
          objective:
            'Générer une croissance commerciale immédiate sans recruter, en réallouant le temps vers la prospection et les entretiens.',
          kpis: [
            { value: '+36 %', label: 'Hausse des ventes', delta: 'À effectif constant' },
            { value: '+30 %', label: 'Rendez-vous clients', delta: "Temps libéré de l'administratif" },
          ],
          beforeItems: [
            "Conseillers absorbés par l'administratif au détriment de la conquête client",
            "Directeurs d'agence limités au constat mensuel des chiffres de vente",
            "Écarts de performance commerciale majeurs d'une agence à l'autre",
          ],
          interventionItems: [
            'Réorganisation des tâches et installation de la Semaine Idéale commerciale',
            'Mise en place de rituels courts hebdomadaires sur l\'activité de prospection',
            "Coaching terrain des directeurs d'agence en situation réelle de management",
          ],
          sustain: 'Routines de pilotage commercial et outils de planification ancrés dans le fonctionnement du réseau.',
          cta: 'Vos équipes commerciales ou tertiaires sont noyées sous l\'administratif ? Libérons leur temps à forte valeur ajoutée →',
          legal: '*Résultats de projets sélectionnés. Les gains varient selon le contexte, la maturité et le périmètre.',
          image: '/src/assets/images/case_lean_office_1795728324657.jpg',
        },
        {
          id: 'cas-07-fmcg-procurement',
          sector: 'FMCG & Supply Chain',
          meta: 'Cash & Réduction de Coûts',
          title: "1,6 M€ d'Économies Annuelles : -20 % sur le Budget Achats",
          desc: 'Cartographie complète de 8 M€ de dépenses, concentration des volumes sur un panel rationalisé et renégociation directe.',
          metric: '1,6 M€',
          metricLabel: 'Économies annuelles directes',
          method: 'Lean Achats • Rationalisation Panel • Analyse TCO',
          context:
            'Budget achats de 8 M€ éclaté entre trop de fournisseurs sans stratégie globale, pesant directement sur la trésorerie et la marge.',
          duration: '12 mois',
          teamScope: 'Direction des Achats (Budget 8 M€)',
          objective:
            'Générer du cash rapidement en structurant la politique achats et en massifiant les volumes sans dégrader la qualité.',
          kpis: [
            { value: '1,6 M€', label: 'Économies annuelles', delta: 'Impact direct sur le résultat' },
            { value: '-20 %', label: 'Budget achats réduit', delta: 'Sur une base de 8 M€' },
            { value: '-20 %', label: 'Panel fournisseurs', delta: 'Volumes concentrés' },
          ],
          beforeItems: [
            "Achats dispersés privant l'entreprise de tout levier de négociation",
            'Tarifs et conditions de paiement subis faute de mise en concurrence',
            'Spécifications techniques surdimensionnées générant des surcoûts cachés',
          ],
          interventionItems: [
            'Cartographie exhaustive des 8 M€ de dépenses par famille d\'achats',
            'Rationalisation de 20 % du panel et renégociation face-à-face des contrats',
            'Travail conjoint avec les opérations pour éliminer la sur-qualité inutile',
          ],
          sustain: 'Contrats-cadres pluriannuels, suivi mensuel des gains achats et circuit strict de validation des dépenses.',
          cta: 'Vos achats ou vos coûts fixes pèsent sur votre trésorerie ? Évaluons vos gisements d\'économies rapides →',
          legal: '*Résultats de projets sélectionnés. Les gains varient selon le contexte, la maturité et le périmètre.',
          image: '/src/assets/images/case_10_procurement_1795798891947.jpg',
        },
        {
          id: 'cas-08-cosmetics-subsidiary',
          sector: 'Cosmétique & FMCG',
          meta: 'Direction Générale & Croissance',
          title: 'De Zéro à 1,5 M€ de CA : Bâtir et Piloter une Filiale Internationale',
          desc: 'Création ex nihilo de la filiale : recrutement des équipes, logistique locale, référencement grande distribution et pilotage P&L.',
          metric: '1,5 M€',
          metricLabel: "Chiffre d'affaires créé de zéro",
          method: 'Direction Générale • Supply Chain Locale • Négociation GMS',
          context:
            "Groupe international souhaitant conquérir un nouveau marché européen en partant d'une feuille blanche totale (zéro client, zéro équipe, zéro logistique).",
          duration: '7 ans',
          teamScope: 'Direction Générale (Commerce, Supply Chain, Finance, RH)',
          objective:
            'Construire de A à Z une filiale rentable, structurer sa chaîne logistique et imposer ses marques en grande distribution.',
          kpis: [
            { value: '1,5 M€', label: "Chiffre d'affaires créé", delta: 'En partant de zéro' },
            { value: '100 %', label: 'Opérations bâties', delta: 'Équipes, logistique, finance, RH' },
          ],
          beforeItems: [
            'Aucune présence juridique, logistique ou commerciale sur le territoire',
            "Centrales d'achats à convaincre et force de vente à recruter intégralement",
            'Modèle opérationnel du groupe à adapter aux contraintes du marché local',
          ],
          interventionItems: [
            "Création juridique, recrutement et formation de l'ensemble des équipes",
            'Conception de la supply chain locale, du contrôle financier et des RH',
            "Négociation directe avec les centrales d'achats (GMS) et pilotage commercial terrain",
          ],
          sustain: 'Filiale pleinement structurée, dotée d\'un réseau de distribution et de processus commerciaux autonomes.',
          cta: 'Vous structurez une nouvelle activité ou pilotez une transformation globale ? Échangeons sur vos enjeux de direction →',
          legal: '*Résultats de projets sélectionnés. Les gains varient selon le contexte, la maturité et le périmètre.',
          image: '/src/assets/images/case_nutra_line_1795728320764.jpg',
        },
      ],
    },
    testimonials: {
      kicker: 'Témoignages Anonymisés',
      title: 'Retours de Directions Générales & Industrielles',
      subtitle:
        "Retours d'expérience anonymisés de dirigeants après intervention terrain avec l'équipe OPEX Lean.",
      playLabel: 'Reprendre le défilement',
      pauseLabel: 'Mettre en pause',
      prevLabel: 'Témoignage précédent',
      nextLabel: 'Témoignage suivant',
      verifiedLabel: 'Témoignage vérifié',
      items: [
        {
          role: 'Directeur des Opérations Industrielles & Transformation',
          sector: 'Aéronautique',
          quote:
            "« Autonomie, pragmatisme, bonne capacité d'engagement, collaboration et orientations actions & résultats. Voilà les qualités principales que l'équipe OPEX Lean a su déployer avec bonheur au sein de nos organisations. Merci encore pour votre goût des défis et pour votre capacité à livrer malgré la complexité du moment ! »",
        },
        {
          role: 'Directeur Général / VP Achats & P&L Industriel',
          sector: 'Métallurgie & Chimie',
          quote:
            "« J'ai eu l'opportunité de travailler avec l'équipe OPEX Lean sur un projet de conduite du changement que je dirigeais. L'équipe OPEX Lean nous a beaucoup aidés à initier le redressement managérial dont nous avions besoin en production et en maintenance, principalement grâce à son approche terrain (hands-on), son engagement et son énergie pour réussir. Je n'hésiterai pas à faire de nouveau appel à l'équipe OPEX Lean à l'avenir pour piloter une transformation opérationnelle. »",
        },
        {
          role: 'Directeur Régional / Directeur Général',
          sector: 'Grande Distribution',
          quote:
            "« L'équipe OPEX Lean nous a fortement aidés à implémenter notre programme Satisfaction 2.0 ; remise à plat des bases de travail dans nos magasins fondée sur une organisation optimale. Great job ! »",
        },
        {
          role: 'Directeur Réseau Retail',
          sector: 'Distribution multi-sites',
          quote:
            "« Ce fut un plaisir de travailler avec l'équipe OPEX Lean. Son enthousiasme, son expertise et son professionnalisme ont eu un impact majeur sur notre projet opérationnel. Sa solide capacité d'écoute et sa faculté à challenger mon équipe de directeurs régionaux ont également été déterminantes pour notre réussite. »",
        },
        {
          role: 'Managing Director',
          sector: 'Industrie & Distribution',
          quote:
            '« Très direct et objectif. Très bonne gestion des ressources humaines et du travail en équipe. Excellente connaissance des fournisseurs ! »',
        },
      ],
    },
    toolsSection: {
      kicker: 'Référentiel Opérationnel · 73 Méthodes',
      title: 'Les 73 Fiches Terrain Illustrées (Avec Calculateurs)',
      subtitle:
        'Explorez définitions clés, étapes d’application, cas chiffrés, ouvrages de référence et simulateurs intégrés (Takt Time, TRS/OEE, Kanban, Stock de Sécurité et TCO).',
      openCatalogBtn: 'Ouvrir le Catalogue Complet (73)',
      openDiagnosticBtn: 'Lancer l’Auto diagnostic 6×30',
    },
    form: {
      kicker: 'Contact Direct · Réponse sous 24h Ouvrées',
      title: 'Demander un Diagnostic Opérationnel',
      subtitle:
        'Présentez brièvement votre site industriel ou logistique. Nous évaluons votre potentiel de gains en productivité, marge EBITDA et libération de cash avant tout engagement.',
      nameLabel: 'Nom Complet *',
      namePh: 'Ex. : Marc Dupont',
      companyLabel: 'Entreprise / Site *',
      companyPh: 'Ex. : Mécanique Industrielle SAS',
      emailLabel: 'Email Professionnel *',
      emailPh: 'nom@entreprise.fr',
      phoneLabel: 'Téléphone / WhatsApp *',
      phonePh: '+33 6 00 00 00 00',
      regionLabel: 'Pays / Zone *',
      regions: ['France', 'Portugal', 'Espagne / Europe', 'Autre'],
      sizeLabel: 'Taille du Site',
      sizes: ['< 50 collaborateurs', '50 – 150 collaborateurs', '150 – 500 collaborateurs', '> 500 collaborateurs'],
      priorityLabel: 'Priorité Principale',
      priorities: [
        'Augmenter productivité & TRS sans CAPEX',
        'Réduire les stocks & libérer de la trésorerie',
        'Fiabiliser les délais de livraison',
        'Réduire les coûts Achats & Supply Chain',
        'Management de Transition / Redressement de site',
        'Ancrer rituels Lean & Supervision Active',
      ],
      notesLabel: 'Contexte, Enjeux ou KPI Cibles',
      notesPh: 'Précisez votre nombre de lignes/équipes, principaux goulots ou objectifs à 90 jours...',
      submit: 'Envoyer la Demande de Diagnostic Opérationnel',
      submitting: 'Envoi en cours...',
      privacyNote: 'Traitement strictement confidentiel (RGPD · NDA possible dès le 1er échange).',
      errRequired: 'Veuillez renseigner les champs obligatoires (Nom, Entreprise, Email et Téléphone).',
      errEmail: 'Veuillez saisir une adresse email professionnelle valide.',
      confTitle: 'Demande enregistrée',
      confDesc:
        'Votre synthèse est prête. Vous pouvez l’envoyer instantanément par WhatsApp, Email ou réserver directement un créneau sur l’agenda.',
      refLabel: 'Référence Dossier',
      labels: {
        contact: 'Contact',
        company: 'Entreprise',
        email: 'Email',
        phone: 'Téléphone',
        zone: 'Zone & Taille',
        challenge: 'Priorité',
        notes: 'Notes',
      },
      confWa: 'Envoyer sur WhatsApp',
      confMail: 'Ouvrir dans Email',
      confCopy: 'Copier la synthèse',
      confCopied: 'Synthèse copiée !',
      confReset: 'Nouvelle demande',
    },
    faq: {
      kicker: 'Questions Fréquentes',
      title: 'Réponses aux questions clés des Dirigeants & Directeurs d’Usine',
      subtitle: 'Précisions concrètes sur la garantie J90, le mode d’intervention et le transfert aux équipes.',
      categories: [
        { id: 'all', label: 'Toutes' },
        { id: 'garantia', label: 'Garantie & ROI' },
        { id: 'terreno', label: 'Méthode Terrain' },
        { id: 'equipas', label: 'Équipes & Gouvernance' },
      ],
      items: [
        {
          category: 'garantia',
          q: 'Comment fonctionne concrètement la garantie de 50 % à J90 ?',
          a: 'Sous 15 jours, nous définissons avec votre Direction et le contrôle de gestion 3 KPI chiffrés et auditables (par ex. TRS goulot, Lead Time, valeur de stock ou OTIF). Si les cibles contractualisées ne sont pas atteintes au Jour 90, 50 % des honoraires de la mission sont remboursés ou déduits.',
        },
        {
          category: 'garantia',
          q: 'Faut-il acheter de nouvelles machines ou changer d’ERP/MES ?',
          a: 'Non. Notre priorité est d’extraire d’abord +15 % à +30 % de capacité cachée et de trésorerie à périmètre machine constant (SMED, suppression des micro-arrêts, slotting entrepôt, management visuel physique) avant d’envisager le moindre Capex.',
        },
        {
          category: 'terreno',
          q: 'Intervenez-vous en présentiel sur site ou à distance ?',
          a: 'Nous intervenons physiquement sur vos sites en France, au Portugal et à l’international. Plus de 85 % du temps est passé dans les ateliers, sur les quais et avec vos chefs d’équipe, jamais cloîtré en salle.',
        },
        {
          category: 'terreno',
          q: 'Sous quel délai voit-on les premiers résultats ?',
          a: 'Les premiers Quick Wins (réorganisation de flux, rituels AIC, suppression de blocages immédiats) sont visibles sous 15 jours. Les gains consolidés sur le TRS, les délais et les stocks se matérialisent entre J45 et J90.',
        },
        {
          category: 'equipas',
          q: 'Comment évitez-vous la rechute après le départ du consultant ?',
          a: 'Nous ne faisons jamais « à la place » de vos équipes. Chaque chef d’équipe est coaché au poste à la supervision active, les standards visuels sont co-construits avec les opérateurs et les rituels SQCDP tournent en autonomie complète avant la clôture.',
        },
        {
          category: 'equipas',
          q: 'Proposez-vous aussi du Management de Transition / Gap Management ?',
          a: 'Oui. En cas de vacance de poste critique, de crise client ou de redressement urgent, nous prenons rapidement les fonctions de Directeur Industriel, Supply Chain ou Achats par intérim jusqu’au passage de relais au titulaire.',
        },
      ],
    },
    footer: {
      desc: 'Excellence Opérationnelle, Lean Terrain, Supply Chain & Management de Transition en France, au Portugal et en Europe. 0 Slide · 100 % Terrain · Garantie J90.',
      navTitle: 'Navigation',
      testimonialsLink: 'Témoignages',
      zonesTitle: 'Zones d’Intervention',
      zones: [
        'France (National)',
        'Portugal (Lisbonne, Porto, Centre)',
        'Europe & Espagne',
        'Mobilité 100 % Terrain',
      ],
      contactTitle: 'Contact Direct',
      seoLine:
        'OPEX Lean · Conseil Exécutif en Excellence Opérationnelle, Lean Management Gemba, Réduction des Coûts, Achats & Supply Chain et Management de Transition (FR / PT-PT).',
      rights: 'Tous droits réservés.',
      privacy: 'Confidentialité & RGPD',
      cookies: 'Gestion des Cookies',
    },
    cookie: {
      title: 'Confidentialité & Cookies',
      desc: 'Nous utilisons uniquement un stockage local technique pour mémoriser votre langue et votre avancement dans les diagnostics. Aucun traçage publicitaire.',
      more: 'Politique de confidentialité',
      reject: 'Essentiels uniquement',
      accept: 'Accepter',
    },
  },
};
