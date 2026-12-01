import { CaseStudyItem, Language, TestimonialItem } from '../types';

export const CONTACT_EMAIL = 'contact@opex-lean.eu';
export const WHATSAPP_NUMBER = '351912771681';
export const LINKEDIN_URL =
  'https://www.linkedin.com/in/armandino-seixas-lean-performance-advisor/';
export const CALENDAR_CONTACT_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Diagnostic%20Op%C3%A9rationnel%20OpEx%20Lean&add=contact@opex-lean.eu';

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
    linkedinBtn: string;
    pageCta: string;
    stats: { value: string; label: string }[];
    expTitle: string;
    expDesc: string;
    manifeste: string;
    quote: string;
    pillarsTitle: string;
    pillars: { num: string; title: string; desc: string }[];
    credentialsTitle: string;
    credentials: { code: string; title: string; detail: string }[];
    trackTitle: string;
    trackItems: { metric: string; label: string; detail: string }[];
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
        'Transformamos operações industriais e logísticas em Portugal, França e espaços lusófono e francófono sem teoria de gabinete nem CAPEX pesado. Compromisso contratual sobre 3 KPIs quantificados.',
      anchors: [
        {
          lead: '0 Slide, 100% Terreno',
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
          label: 'Capital Imobilizado (BFR)',
          desc: 'Redução de stocks e en-cours mantendo o OTIF acima de 97%.',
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
              text: 'Tradução das perdas físicas em impacto anual de EBITDA e tesouraria (BFR).',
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
            'Converter os ganhos locais em capacidade vendável, redução de stock e poupança de compras (TCO).',
          actions: [
            {
              lead: 'TPM & Fiabilidade:',
              text: 'Manutenção autónoma de 1.º nível e erradicação das top 5 avarias crónicas.',
            },
            {
              lead: 'Supply & Stocks:',
              text: 'Segmentação ABC-XYZ, cálculo estatístico de stock de segurança e fluxo puxado.',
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
      kicker: 'Direção Executiva · OpEx Lean',
      headline: 'Armandino Seixas — Diretor Industrial, Supply Chain & Transformação Lean',
      role: 'Fundador da OpEx Lean · Intervenção Executiva em França, Portugal e Internacional',
      location: 'Oeiras / Lisboa · Atuação presencial PT, FR, Europa & África',
      bioParagraphs: [
        'Com mais de 25 anos em funções executivas de Direção de Operações, Direção de Unidade Industrial, Compras e Supply Chain na Europa, vivi no terreno os desafios reais de rentabilidade, greves de ritmo, ruturas de fornecedores e pressão de acionistas.',
        'Atuei em ambientes de altíssima exigência — Aeronáutica, Metalurgia, Química Seveso, Luxo, Agroalimentar, Retalho e Serviços — onde a diferença entre um plano bonito e um balanço saudável se joga todos os dias no chão de fábrica.',
        'Transformo as empresas melhorando os seus comportamentos, as suas rotinas e os seus resultados. Não acrescentando slides.',
      ],
      linkedinBtn: 'Perfil LinkedIn',
      pageCta: 'Ver Percurso & Postura Executiva',
      stats: [
        { value: '+25 anos', label: 'Direção Industrial & Supply Chain' },
        { value: '15–30%', label: 'Ganhos médios de produtividade' },
        { value: '50% D90', label: 'Garantia contratual sobre 3 KPIs' },
      ],
      expTitle: 'Experiência operacional transversal antes do aconselhamento',
      expDesc:
        'Antes de fundar a OpEx Lean, dirigi equipas operacionais de centenas de colaboradores, negociei contratos estratégicos multi-milhão, reestruturei centros logísticos e liderei recuperações industriais em contexto de crise ou forte crescimento.',
      manifeste:
        'Nem super-herói nem prestidigitador: dirigi, reestruturei, recuperei, negociei, comprei, geri, recrutei, formei e transformei. Integro as suas equipas no terreno para criar uma dinâmica autónoma que perdura após a minha saída.',
      quote:
        '«Não me pagam para produzir gráficos bonitos. Pagam-me para libertar tesouraria, recuperar capacidade nas máquinas e construir equipas autónomas em 90 dias.»',
      pillarsTitle: 'Os 3 Pilares de Intervenção Direta',
      pillars: [
        {
          num: '01',
          title: 'Excelência Operacional & Lean',
          desc: 'Diagnóstico no terreno, fluxos tensos, SMED, TPM, quadros SQCDP e redução estrutural de desperdícios sem CAPEX pesado.',
        },
        {
          num: '02',
          title: 'Gap Management & Recuperação',
          desc: 'Assunção interina de Direção Industrial ou Logística, continuidade operacional imediata, recuperação de unidades em derrapagem e estruturação de equipas.',
        },
        {
          num: '03',
          title: 'Compras, Supply Chain & S&OP',
          desc: 'Redução de TCO em compras diretas e indiretas, controlo de stocks (ABC-XYZ), renegociação logística e alinhamento S&OP com o P&L.',
        },
      ],
      credentialsTitle: 'Credenciais Executivas Comprovadas',
      credentials: [
        {
          code: 'INDÚSTRIA & SEVESO',
          title: 'Direção Multi-Unidades',
          detail: 'Gestão completa de P&L, segurança Seveso, auditorias aeronáuticas e investimento fabril.',
        },
        {
          code: 'COMPRAS & TCO',
          title: 'Negociação Estratégica',
          detail: 'Estruturação de departamentos de compras e reduções recorrentes de -8% a -19% em TCO.',
        },
        {
          code: 'SUPPLY & STOCKS',
          title: 'Fluxos & Externalização',
          detail: 'Desenho de redes logísticas, cross-docking, S&OP e libertação de tesouraria bloqueada.',
        },
        {
          code: 'PESSOAS & GEMBA',
          title: 'Supervisão Ativa',
          detail: 'Formação e coaching direto de chefias intermédias, diálogo social e gestão da mudança.',
        },
      ],
      trackTitle: 'Resultados Comprovados em Missões Anteriores',
      trackItems: [
        {
          metric: '+30%',
          label: 'Produtividade em Laminagem (Aeronáutica)',
          detail: 'Clarificação de funções, supervisão ativa junto às linhas e grupos de trabalho sobre perdas de cadência.',
        },
        {
          metric: '-18 M€ → Cash',
          label: 'Reestruturação de Compras & TCO',
          detail: 'Separação entre compras estratégicas e aprovisionamento operacional, renegociação de contratos e normalização de especificações.',
        },
        {
          metric: '+15 pts OEE',
          label: 'Recuperação de Unidade Agroalimentar',
          detail: 'SMED em trocas de formato, manutenção autónoma TPM e rituais diários SQCDP em 3 turnos.',
        },
        {
          metric: '98,2% OTIF',
          label: 'Transformação Logística & Armazém',
          detail: 'Re-slotting ABC, leitura por código de barras e nivelamento de expedições reduzindo fretes urgentes em 80%.',
        },
      ],
      sectors: [
        'Aeronáutica & Espacial',
        'Química & Unidades Seveso',
        'Luxo & Mobiliário',
        'Retalho & Grande Distribuição',
        'Agroalimentar & Bio',
        'Logística & Plataformas 3PL',
        'Serviços, Banca & Lean Office',
        'Nutracêutica & Cosmética',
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
          id: 'cas-01-aero-lab',
          sector: 'Aeronáutica & Metalurgia',
          meta: 'Logística & Fluxos Clientes',
          title: 'Reestruturação em Polos de Fluxo de Clientes',
          desc: 'Substituição de uma logística compartimentada por polos orientados ao cliente e animação diária nas oficinas.',
          metric: 'Fluxo Puxado',
          metricLabel: 'Polos dedicados + rituais 100%',
          method: 'VSM · AIC · Gestão Interina',
          context:
            'Unidade aeronáutica com entregas fragmentadas, responsabilidades difusas e sistemas IT desalinhados da realidade das oficinas.',
          duration: '6 meses',
          teamScope: 'Logística & Oficinas Motores',
          objective:
            'Orientar a logística para o cliente, clarificar papéis, especificar melhorias IT e acompanhar transformação física de novas instalações.',
          sustain:
            'Polos autónomos integrados no organograma e rituais diários assegurados pelas chefias internas.',
          beforeItems: [
            'Logística compartimentada sem visibilidade do cliente final',
            'Ausência de rituais diários de seguimento de desvios',
            'Especificações IT desajustadas do fluxo real de oficina',
          ],
          interventionItems: [
            'Criação de polos de fluxo de clientes com donos nominais',
            'Instalação de animação diária SQCDP e indicadores visuais',
            'Coordenação de equipas externas na entrega de novos espaços',
          ],
          kpis: [
            { value: '100%', label: 'Perímetro em polos fluxo', delta: 'Responsabilidade clara' },
            { value: 'IT + Layout', label: 'Especificações & espaços', delta: 'Entregues no prazo' },
            { value: 'Diário', label: 'Rituais de oficina ativos', delta: 'Gestão visual contínua' },
          ],
        },
        {
          id: 'cas-02-rolling-mill',
          sector: 'Metalurgia & Laminagem',
          meta: 'Produção de Precisão',
          title: '+30% de Produtividade em Linhas de Laminagem',
          desc: 'Clarificação de funções, supervisão ativa junto às máquinas e grupos de trabalho focados em perdas de cadência.',
          metric: '+30%',
          metricLabel: 'Produtividade em laminagem',
          method: 'Supervisão Ativa · Gemba',
          context:
            'Linhas técnicas com elevada variabilidade entre turnos, funções sobrepostas e chefias de proximidade presas a tarefas reativas.',
          duration: '90 dias',
          teamScope: 'Oficinas de Laminagem (3 turnos)',
          objective:
            'Aumentar a produtividade em 30% sem investimento de capital, equipando os supervisores com rituais e controlo horário.',
          sustain:
            'Supervisores formados em terreno e manutenção de ganhos auditada 6 meses após fecho.',
          beforeItems: [
            'Chefias reativas perante quebras de cadência',
            'Papéis pouco claros entre regulação, operador e manutenção',
            'Ausência de seguimento horário das perdas de produção',
          ],
          interventionItems: [
            'Definição rigorosa de responsabilidades por função e turno',
            'Coaching individual dos supervisores em supervisão ativa no posto',
            'Grupos de trabalho focados nas 3 principais causas de micro-paragens',
          ],
          kpis: [
            { value: '+30%', label: 'Produtividade medida', delta: 'Sem CAPEX adicional' },
            { value: '100%', label: 'Supervisores certificados', delta: 'Coaching no terreno' },
            { value: '3 Turnos', label: 'Rituais uniformizados', delta: 'Fim das variações' },
          ],
        },
        {
          id: 'cas-03-org-turnaround',
          sector: 'Indústria & Serviços',
          meta: 'Recuperação & Gap Management',
          title: 'Estabilização Operacional & Recuperação de Margem',
          desc: 'Assunção rápida de direção interina, controlo de tesouraria e alinhamento das chefias intermédias.',
          metric: '+4,5 pts',
          metricLabel: 'Margem EBITDA recuperada',
          method: 'Gap Management · P&L · ILUO',
          context:
            'Unidade em derrapagem operacional com atrasos acumulados de entrega, elevada rotação de chefias e falta de visibilidade financeira semanal.',
          duration: '4 meses',
          teamScope: 'Direção de Unidade (180 pessoas)',
          objective:
            'Recuperar controlo operacional em 30 dias, restaurar OTIF e devolver rentabilidade positiva à exploração.',
          sustain:
            'Recrutamento e integração do diretor permanente com transmissão completa dos padrões.',
          beforeItems: [
            'Atrasos crónicos e penalizações comerciais crescentes',
            'Dependência crítica de poucos especialistas sem polivalência',
            'Falta de ponte semanal entre chão de fábrica e P&L',
          ],
          interventionItems: [
            'Plano de choque 0-30 dias sobre gargalos e carteira crítica',
            'Matriz ILUO e plano de polivalência nos 12 postos críticos',
            'Comité semanal Operações-Finanças orientado a caixa e margem',
          ],
          kpis: [
            { value: '+4,5 pts', label: 'Impacto EBITDA', delta: 'Em 120 dias' },
            { value: '97,5%', label: 'OTIF estabilizado', delta: '+14 pts vs início' },
            { value: '-40%', label: 'Horas extras não planeadas', delta: 'Poupança imediata' },
          ],
        },
        {
          id: 'cas-04-procurement',
          sector: 'Indústria Transformadora',
          meta: 'Compras & Aprovisionamento',
          title: 'Redução de TCO & Estruturação de Compras',
          desc: 'Auditoria de gastos, separação entre compras estratégicas e aprovisionamento diário, e revisão de especificações.',
          metric: '-16%',
          metricLabel: 'Poupança TCO em famílias-chave',
          method: 'TCO · Sourcing · Kraljic',
          context:
            'Compras geridas de forma reativa por preço unitário aparente, com fornecedores únicos antigos e ruturas frequentes na linha.',
          duration: '16 semanas',
          teamScope: '14 M€ de gastos anuais',
          objective:
            'Captar poupanças recorrentes em matérias-primas, embalagens e indiretos mantendo segurança total de abastecimento.',
          sustain:
            'Contratos-quadro com SLA, métricas TCO e processos RFI/RFP/RFQ institucionalizados.',
          beforeItems: [
            'Compradores absorvidos por urgências diárias de entrega',
            'Fornecedores em monopólio sem consulta competitiva há 5 anos',
            'Sobre-especificações técnicas invisíveis encarecendo peças',
          ],
          interventionItems: [
            'Separação funcional entre Compras Estratégicas e Aprovisionamento',
            'Análise de valor e normalização de embalagens e componentes',
            'Consultas estruturadas em TCO com qualificação de dupla fonte',
          ],
          kpis: [
            { value: '-16%', label: 'Redução TCO líquido', delta: 'Em famílias prioritárias' },
            { value: '2 Fontes', label: 'Segurança de fornecimento', delta: 'Itens críticos' },
            { value: '-65%', label: 'Ressaídas e urgências', delta: 'Fornecedores alinhados' },
          ],
        },
        {
          id: 'cas-05-seveso-chem',
          sector: 'Química & Unidades Seveso',
          meta: 'Segurança, TPM & OEE',
          title: 'Fiabilização de Linhas Contínuas & Zero Acidentes',
          desc: 'Implantação de manutenção autónoma TPM, SMED em trocas de lote e gestão rigorosa de desvios de segurança.',
          metric: '+14 pts',
          metricLabel: 'Ganho de OEE em contínuo',
          method: 'TPM · SMED · Árvore Causas',
          context:
            'Site Seveso com paragens não programadas frequentes, limpezas longas entre lotes e incidência elevada de quase-acidentes.',
          duration: '5 meses',
          teamScope: 'Produção & Manutenção (24/7)',
          objective:
            'Elevar a disponibilidade dos reatores e linhas de enchimento reforçando em paralelo a cultura preventiva de segurança.',
          sustain:
            'Sistema de etiquetas de anomalia e revisões RCM integradas no GMAO interno.',
          beforeItems: [
            'Manutenção essencialmente reativa a avarias críticas',
            'Trocas de campanha e lavagens acima de 4 horas',
            'Falta de diálogo operacional entre operadores e técnicos',
          ],
          interventionItems: [
            'Lançamento do Pilar 1 TPM (limpeza-inspeção autónoma no turno)',
            'Projeto SMED reduzindo lavagens e trocas de formato em 52%',
            'Análise sistemática de desvios por Árvore das Causas e AMDEC',
          ],
          kpis: [
            { value: '+14 pts', label: 'Subida de OEE líquido', delta: 'Sem novas linhas' },
            { value: '-52%', label: 'Tempo de troca de lote', delta: 'SMED + kitting' },
            { value: '0', label: 'Acidentes com baixa', delta: 'Durante todo o ano' },
          ],
        },
        {
          id: 'cas-06-retail-clean',
          sector: 'Retalho & Distribuição',
          meta: 'Armazém, Stocks & OTIF',
          title: 'Otimização de Plataforma Logística & Stocks',
          desc: 'Re-slotting ABC, inventários rotativos sem paragem e dimensionamento estatístico de stock de segurança.',
          metric: '-32%',
          metricLabel: 'Capital libertado em stock',
          method: 'ABC-XYZ · Slotting · OTIF',
          context:
            'Plataforma saturada a 94% de ocupação física, erros recorrentes de picking e simultaneamente excesso de stock em artigos lentos.',
          duration: '12 semanas',
          teamScope: 'Armazém 8.500 m² · 4.200 SKUs',
          objective:
            'Libertar capacidade física e tesouraria reduzindo erros de expedição e custos com fretes de urgência.',
          sustain:
            'Regras ABC-XYZ parametrizadas no WMS e rotina diária de contagem rotativa.',
          beforeItems: [
            'Saturação física obrigando a aluguer de armazém externo caro',
            'Fiabilidade de inventário abaixo de 88% provocando ruturas',
            'Preparadores a percorrer longas distâncias para referências Classe A',
          ],
          interventionItems: [
            'Re-slotting completo colocando Top 20% na zona dourada junto aos cais',
            'Recálculo estatístico de stock de segurança e passagem de CZ a MTO',
            'Implementação de inventários rotativos diários de 15 minutos',
          ],
          kpis: [
            { value: '-32%', label: 'Redução de valor de stock', delta: 'Cash libertado' },
            { value: '99,6%', label: 'Fiabilidade inventário', delta: '+11,6 pts' },
            { value: '+28%', label: 'Linhas preparadas / hora', delta: 'Picking otimizado' },
          ],
        },
      ],
    },
    testimonials: {
      kicker: 'Testemunhos Executivos',
      title: 'O que dizem as Direções que trabalharam connosco',
      subtitle:
        'Testemunhos de administradores e diretores industriais após intervenções diretas no terreno.',
      playLabel: 'Retomar reprodução',
      pauseLabel: 'Pausar carrossel',
      prevLabel: 'Testemunho anterior',
      nextLabel: 'Testemunho seguinte',
      verifiedLabel: 'Missão concluída & auditada',
      items: [
        {
          initials: 'DG',
          quote:
            '«Armandino transformou em 12 semanas uma oficina onde tínhamos perdido o controlo dos prazos. Sem slides nem rodeios: esteve todos os dias às 07h00 no terreno com os nossos chefes de equipa até recuperarmos +26% de cadência.»',
          role: 'Diretor-Geral',
          sector: 'Metalomecânica de Precisão',
          focus: 'OEE & Supervisão Ativa',
        },
        {
          initials: 'DO',
          quote:
            '«A diferença sentiu-se na primeira quinzena. Os quadros SQCDP ganharam vida porque os operadores perceberam que cada bloqueio registado era resolvido no próprio dia. O nosso OTIF subiu de 84% para 97,6%.»',
          role: 'Diretor de Operações',
          sector: 'Agroalimentar & Embalamento',
          focus: 'SQCDP, SMED & OTIF',
        },
        {
          initials: 'CFO',
          quote:
            '«Pela primeira vez tivemos um projeto Lean que falava a língua da Direção Financeira. Libertámos mais de 580 mil euros de stock sem perder vendas e evitámos um investimento de máquina previsto para o orçamento.»',
          role: 'Diretor Financeiro (CFO)',
          sector: 'Química Industrial',
          focus: 'Cash, BFR & Capacidade Oculta',
        },
        {
          initials: 'SC',
          quote:
            '«Em Compras e Logística, a separação entre negociação TCO e seguimento operacional diário desbloqueou poupanças imediatas de 14% mantendo os nossos fornecedores alinhados em prazos curtos.»',
          role: 'Diretor Supply Chain',
          sector: 'Distribuição Especializada',
          focus: 'Compras TCO & Armazém ABC-XYZ',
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
      regions: ['Portugal', 'França', 'Espanha / Europa', 'África / Lusofonia & Francofonia', 'Outro'],
      sizeLabel: 'Dimensão da Operação',
      sizes: ['< 50 colaboradores', '50 – 150 colaboradores', '150 – 500 colaboradores', '> 500 colaboradores'],
      priorityLabel: 'Prioridade Principal',
      priorities: [
        'Aumentar produtividade & OEE sem CAPEX',
        'Reduzir stocks & libertar tesouraria (BFR)',
        'Melhorar fiabilidade de entrega (OTIF)',
        'Reduzir custos de Compras (TCO) & Supply Chain',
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
      desc: 'Excelência Operacional, Lean Terreno, Supply Chain & Gap Management em Portugal, França e Internacional. 0 Slide · 100% Terreno · Garantia contratual D90.',
      navTitle: 'Navegação',
      testimonialsLink: 'Testemunhos Executivos',
      zonesTitle: 'Zonas de Intervenção',
      zones: [
        'Portugal (Lisboa, Porto, Centro)',
        'França (Todo o território)',
        'Europa Ocidental & Espanha',
        'Espaços Lusófono & Francófono',
      ],
      contactTitle: 'Contacto Direto',
      seoLine:
        'OpEx Lean · Consultoria Executiva em Excelência Operacional, Melhoria Contínua Gemba, Redução de Custos, Compras TCO, OEE/TRS, Supply Chain e Direção Industrial Interina (PT-PT / FR-FR).',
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
        'Nous transformons les opérations industrielles et logistiques en France, au Portugal et dans les espaces francophone et lusophone sans théorie de bureau ni CAPEX lourd. Engagement contractuel sur 3 KPI chiffrés.',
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
          label: 'Cash Immobilisé (BFR)',
          desc: 'Réduction des stocks et en-cours tout en maintenant l’OTIF au-dessus de 97 %.',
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
              text: 'Traduction de chaque perte physique en impact annuel EBITDA et cash (BFR).',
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
            'Convertir les gains techniques en marge vendable, baisse de stock et économies achats (TCO).',
          actions: [
            {
              lead: 'TPM & Fiabilité :',
              text: 'Maintenance autonome de 1er niveau et éradication du Top 5 des pannes.',
            },
            {
              lead: 'Supply & Stocks :',
              text: 'Segmentation ABC-XYZ, recalcul statistique des stocks de sécurité et flux tiré.',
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
          text: 'Chaque action atelier est pilotée pour son impact chiffré sur l’EBITDA et le BFR.',
        },
        {
          lead: 'Risque partagé :',
          text: 'Garantie contractuelle écrite de 50 % à J90 sur vos indicateurs cibles.',
        },
      ],
      cta: 'Demander un Diagnostic Opérationnel',
    },
    founder: {
      kicker: 'Direction Exécutive · OpEx Lean',
      headline: 'Armandino Seixas — Directeur Industriel, Supply Chain & Transformation Lean',
      role: 'Fondateur d’OpEx Lean · Intervention Exécutive en France, au Portugal & International',
      location: 'Oeiras / Lisbonne · Interventions sur site FR, PT, Europe & Afrique',
      bioParagraphs: [
        'Fort de plus de 25 ans à des fonctions exécutives de Direction des Opérations, Direction de Site Industriel, Achats et Supply Chain en Europe, j’ai vécu concrètement sur le terrain les défis de rentabilité, tensions sociales, ruptures fournisseurs et exigences actionnariales.',
        'J’ai opéré dans des environnements à haute exigence — Aéronautique, Métallurgie, Chimie Seveso, Luxe, Agroalimentaire, Retail et Services — là où la différence entre un beau discours et un P&L sain se joue chaque matin à l’atelier.',
        'Je transforme les entreprises en améliorant leurs comportements, leurs routines et leurs résultats. Pas en ajoutant des slides.',
      ],
      linkedinBtn: 'Profil LinkedIn',
      pageCta: 'Découvrir Parcours & Posture Exécutive',
      stats: [
        { value: '+25 ans', label: 'Direction Usine & Supply Chain' },
        { value: '15–30 %', label: 'Gains moyens de productivité' },
        { value: '50 % J90', label: 'Garantie contractuelle sur 3 KPI' },
      ],
      expTitle: 'Une légitimité forgée à la tête d’opérations réelles avant le conseil',
      expDesc:
        'Avant de fonder OpEx Lean, j’ai dirigé des sites de plusieurs centaines de collaborateurs, négocié des contrats stratégiques majeurs, redressé des plateformes logistiques et piloté des retournements opérationnels complexes.',
      manifeste:
        'Ni un super-héros ni un prestidigitateur : j’ai dirigé, restructuré, redressé, négocié, acheté, encadré, recruté, formé et transformé. J’intègre vos équipes sur le terrain pour créer une dynamique autonome qui perdure après mon départ.',
      quote:
        '« On ne me paie pas pour produire de beaux graphiques. On me paie pour libérer du cash, récupérer de la capacité machine et bâtir des équipes autonomes en 90 jours. »',
      pillarsTitle: 'Les 3 Piliers d’Intervention Directe',
      pillars: [
        {
          num: '01',
          title: 'Excellence Opérationnelle & Lean',
          desc: 'Diagnostic terrain, flux tirés, SMED, TPM, pilotage SQCDP et réduction structurelle des gaspillages sans Capex lourd.',
        },
        {
          num: '02',
          title: 'Gap Management & Redressement',
          desc: 'Prise en main intérimaire de Direction Usine ou Logistique, continuité opérationnelle immédiate, redressement de site et structuration d’équipes.',
        },
        {
          num: '03',
          title: 'Achats, Supply Chain & S&OP',
          desc: 'Réduction TCO en achats directs et indirects, maîtrise des stocks (ABC-XYZ), externalisation logistique et alignement S&OP / P&L.',
        },
      ],
      credentialsTitle: 'Références Exécutives Éprouvées',
      credentials: [
        {
          code: 'INDUSTRIE & SEVESO',
          title: 'Direction Multi-Sites',
          detail: 'Pilotage complet P&L, sûreté Seveso, référentiels aéronautiques et investissements industriels.',
        },
        {
          code: 'ACHATS & TCO',
          title: 'Négociation Stratégique',
          detail: 'Structuration de directions achats et économies récurrentes de -8 % à -19 % en TCO.',
        },
        {
          code: 'SUPPLY & STOCKS',
          title: 'Flux & Externalisation',
          detail: 'Schémas logistiques, cross-docking, S&OP et libération rapide de BFR immobilisé.',
        },
        {
          code: 'HUMAIN & GEMBA',
          title: 'Supervision Active',
          detail: 'Coaching terrain des agents de maîtrise, dialogue social apaisé et conduite du changement.',
        },
      ],
      trackTitle: 'Résultats Mesurés sur Missions Précédentes',
      trackItems: [
        {
          metric: '+30 %',
          label: 'Productivité Laminoirs (Aéronautique)',
          detail: 'Clarification des responsabilités, supervision active au pied des lignes et groupes de travail cadence.',
        },
        {
          metric: '-16 % TCO',
          label: 'Restructuration Achats & Approvisionnements',
          detail: 'Séparation achats stratégiques / appros quotidiens, renégociations et standardisation de cahiers des charges.',
        },
        {
          metric: '+14 pts TRS',
          label: 'Redressement Unité Chimique & Conditionnement',
          detail: 'SMED sur changements de format, maintenance autonome TPM et rituels quotidiens SQCDP en 3×8.',
        },
        {
          metric: '-32 % Stock',
          label: 'Transformation Plateforme Logistique',
          detail: 'Re-slotting ABC, scan généralisé et lissage expéditions tout en remontant l’OTIF au-delà de 97,5 %.',
        },
      ],
      sectors: [
        'Aéronautique & Spatial',
        'Chimie & Sites Seveso',
        'Luxe & Agencement',
        'Grande Distribution & Retail',
        'Agroalimentaire & Bio',
        'Logistique & Plateformes 3PL',
        'Services, Banque & Lean Office',
        'Nutraceutique & Cosmétique',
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
          id: 'cas-01-aero-lab',
          sector: 'Aéronautique & Métallurgie',
          meta: 'Logistique & Flux Clients',
          title: 'Structuration en Pôles Flux Clients',
          desc: 'Bascule d’une logistique cloisonnée vers une organisation orientée client avec rituels quotidiens en atelier.',
          metric: 'Flux Tirés',
          metricLabel: 'Pôles clients + rituels 100 %',
          method: 'VSM · AIC · Management de Transition',
          context:
            'Site aéronautique freiné par des responsabilités floues, une logistique cloisonnée et des outils informatiques mal adaptés aux flux atelier.',
          duration: '6 mois',
          teamScope: 'Logistique & Ateliers Moteurs',
          objective:
            'Organiser les flux par pôles clients, formaliser les besoins fonctionnels IT et piloter l’aménagement des nouveaux locaux.',
          sustain:
            'Pôles clients intégrés durablement à l’organisation et rituels quotidiens tenus en autonomie.',
          beforeItems: [
            'Logistique silotée sans visibilité sur l’urgence client',
            'Absence de rituels quotidiens de suivi des écarts',
            'Outils IT en décalage avec la réalité physique des ateliers',
          ],
          interventionItems: [
            'Déploiement de pôles flux clients avec pilotes responsables',
            'Mise en place d’animations visuelles quotidiennes SQCDP',
            'Coordination des équipes externes pour livrer les nouveaux espaces',
          ],
          kpis: [
            { value: '100 %', label: 'Périmètre en pôles flux', delta: 'Pilotage unifié' },
            { value: 'IT + Locaux', label: 'Spécifications & espaces', delta: 'Livrés alignés flux' },
            { value: 'Quotidien', label: 'Rituels ateliers actifs', delta: 'Visibilité immédiate' },
          ],
        },
        {
          id: 'cas-02-rolling-mill',
          sector: 'Métallurgie & Laminage',
          meta: 'Production de Précision',
          title: '+30 % de Productivité sur Lignes Laminoirs',
          desc: 'Clarification des rôles, coaching terrain à la supervision active et éradication ciblée des pertes de cadence.',
          metric: '+30 %',
          metricLabel: 'Productivité laminoirs',
          method: 'Supervision Active · Gemba',
          context:
            'Lignes à haute exigence technique pénalisées par des écarts entre équipes, des rôles ambigus et un encadrement réactif.',
          duration: '90 jours',
          teamScope: 'Ateliers Laminoirs (3×8)',
          objective:
            'Gagner 30 % de productivité sans Capex en armant les chefs d’équipe par des rituels courts et du contrôle horaire.',
          sustain:
            'Encadrement de proximité certifié sur le poste et performance maintenue à J+180.',
          beforeItems: [
            'Superviseurs absorbés par le traitement réactif des pannes',
            'Frontières floues entre conduite, réglage et maintenance',
            'Aucun suivi horaire des pertes de cadence machine',
          ],
          interventionItems: [
            'Clarification stricte des rôles et responsabilités par poste',
            'Coaching individuel et collectif à la supervision active au pied des lignes',
            'Groupes de travail ciblés supprimant les micro-arrêts chroniques',
          ],
          kpis: [
            { value: '+30 %', label: 'Productivité mesurée', delta: 'Zéro Capex engagé' },
            { value: '100 %', label: 'Superviseurs coachés', delta: 'Posture terrain' },
            { value: '3×8', label: 'Rituels homogénéisés', delta: 'Stabilité inter-équipes' },
          ],
        },
        {
          id: 'cas-03-org-turnaround',
          sector: 'Industrie & Services',
          meta: 'Redressement & Gap Management',
          title: 'Stabilisation de Site & Redressement de Marge',
          desc: 'Prise de direction intérimaire immédiate, pilotage cash hebdomadaire et sécurisation des compétences critiques.',
          metric: '+4,5 pts',
          metricLabel: 'Marge EBITDA redressée',
          method: 'Gap Management · P&L · ILUO',
          context:
            'Site en dérive opérationnelle : retards de livraison répétés, vacance managériale et manque de pilotage financier hebdomadaire.',
          duration: '4 mois',
          teamScope: 'Direction de Site (180 pers.)',
          objective:
            'Reprendre le contrôle opérationnel sous 30 jours, restaurer l’OTIF et ramener l’exploitation en territoire bénéficiaire.',
          sustain:
            'Recrutement et intégration complète du directeur permanent avec passation structurée.',
          beforeItems: [
            'Retards clients chroniques et pénalités commerciales',
            'Dépendance critique à quelques spécialistes sans polyvalence',
            'Déconnexion entre indicateurs d’atelier et résultat financier',
          ],
          interventionItems: [
            'Plan commando 0–30 jours sur le carnet de retards et goulots',
            'Matrice ILUO et formation croisée sur les 12 postes critiques',
            'Comité hebdomadaire Usine–Finance orienté cash et heures directes',
          ],
          kpis: [
            { value: '+4,5 pts', label: 'Impact EBITDA net', delta: 'En 120 jours' },
            { value: '97,5 %', label: 'OTIF restauré', delta: '+14 pts vs départ' },
            { value: '-40 %', label: 'Heures sup. subies', delta: 'Économie immédiate' },
          ],
        },
        {
          id: 'cas-04-procurement',
          sector: 'Industrie Manufacturière',
          meta: 'Achats & Approvisionnements',
          title: 'Baisse du TCO & Structuration des Achats',
          desc: 'Séparation entre achats stratégiques et approvisionnements, remise en concurrence et analyse de la valeur.',
          metric: '-16 %',
          metricLabel: 'Gain TCO sur familles clés',
          method: 'TCO · Sourcing · Kraljic',
          context:
            'Achats pilotés au prix facial unitaire dans l’urgence, avec des fournisseurs historiques non challengés et des ruptures récurrentes.',
          duration: '16 semaines',
          teamScope: '14 M€ de dépenses annuelles',
          objective:
            'Dégager des économies pérennes sur matières, emballages et achats indirects tout en sécurisant les approvisionnements.',
          sustain:
            'Accords-cadres dotés de SLA mesurés et processus RFI/RFP/RFQ standardisé.',
          beforeItems: [
            'Acheteurs noyés sous les relances quotidiennes de commandes',
            'Monopoles fournisseurs non consultés depuis plus de 5 ans',
            'Sur-spécifications techniques invisibles alourdissant les coûts',
          ],
          interventionItems: [
            'Dissociation claire Achats Stratégiques vs Approvisionnements',
            'Analyse de la valeur et standardisation des formats d’emballage',
            'Appels d’offres comparés en TCO avec sécurisation double source',
          ],
          kpis: [
            { value: '-16 %', label: 'Baisse TCO réelle', delta: 'Familles prioritaires' },
            { value: '2 Sources', label: 'Panel sécurisé', delta: 'Références critiques' },
            { value: '-65 %', label: 'Ruptures & urgences', delta: 'Fournisseurs pilotés' },
          ],
        },
        {
          id: 'cas-05-seveso-chem',
          sector: 'Chimie & Sites Seveso',
          meta: 'Sûreté, TPM & TRS',
          title: 'Fiabilisation de Lignes Continues & Zéro Accident',
          desc: 'Déploiement de la maintenance autonome TPM, SMED sur nettoyages inter-lots et arbre des causes terrain.',
          metric: '+14 pts',
          metricLabel: 'Gain de TRS en continu',
          method: 'TPM · SMED · Arbre des Causes',
          context:
            'Site classé Seveso pénalisé par des arrêts pannes imprévus, des lavages longs entre campagnes et des presqu’accidents récurrents.',
          duration: '5 mois',
          teamScope: 'Production & Maintenance (24/7)',
          objective:
            'Accroître la disponibilité des réacteurs et lignes de conditionnement tout en hissant les standards HSE.',
          sustain:
            'Boucle d’étiquettes anomalies et gammes RCM intégrées dans la GMAO.',
          beforeItems: [
            'Maintenance majoritairement curative subissant les pannes',
            'Changements de campagne et nettoyages dépassant 4 heures',
            'Cloisonnement fort entre opérateurs postés et techniciens',
          ],
          interventionItems: [
            'Lancement de la maintenance autonome (nettoyage-inspection niveau 1)',
            'Chantier SMED réduisant de 52 % les temps de changement de lot',
            'Analyse systématique des écarts par Arbre des Causes et AMDEC',
          ],
          kpis: [
            { value: '+14 pts', label: 'Hausse du TRS net', delta: 'À parc constant' },
            { value: '-52 %', label: 'Temps changement lot', delta: 'SMED + kitting' },
            { value: '0', label: 'Accident avec arrêt', delta: 'Sur l’exercice complet' },
          ],
        },
        {
          id: 'cas-06-retail-clean',
          sector: 'Retail & Distribution',
          meta: 'Entrepôt, Stocks & OTIF',
          title: 'Réorganisation Entrepôt & Compression des Stocks',
          desc: 'Re-slotting ABC, inventaires tournants sans arrêt et calcul statistique des stocks de sécurité.',
          metric: '-32 %',
          metricLabel: 'Cash libéré sur stocks',
          method: 'ABC-XYZ · Slotting · OTIF',
          context:
            'Entrepôt saturé à 94 %, erreurs de préparation fréquentes et accumulation simultanée de stocks dormants sur références lentes.',
          duration: '12 semaines',
          teamScope: 'Plateforme 8 500 m² · 4 200 SKU',
          objective:
            'Dégager de la surface et de la trésorerie tout en fiabilisant les livraisons vers les magasins et clients B2B.',
          sustain:
            'Paramétrage ABC-XYZ dans le WMS et routine quotidienne de comptage tournant.',
          beforeItems: [
            'Saturation imposant le recours coûteux à du stockage externe',
            'Fiabilité de stock < 88 % générant des ruptures fictives',
            'Parcours de picking trop longs sur les articles Classe A',
          ],
          interventionItems: [
            'Re-slotting plaçant les 20 % moteurs en zone dorée près des quais',
            'Recalcul statistique des stocks de sécurité et bascule CZ en MTO',
            'Déploiement d’inventaires tournants quotidiens de 15 minutes',
          ],
          kpis: [
            { value: '-32 %', label: 'Baisse valeur stock', delta: 'Trésorerie libérée' },
            { value: '99,6 %', label: 'Fiabilité inventaire', delta: '+11,6 pts' },
            { value: '+28 %', label: 'Lignes préparées / h', delta: 'Productivité picking' },
          ],
        },
      ],
    },
    testimonials: {
      kicker: 'Témoignages de Dirigeants',
      title: 'Ce que retiennent les Directions après notre passage',
      subtitle:
        'Retours d’expérience de dirigeants généraux, directeurs industriels et DAF après intervention sur le terrain.',
      playLabel: 'Reprendre le défilement',
      pauseLabel: 'Mettre en pause',
      prevLabel: 'Témoignage précédent',
      nextLabel: 'Témoignage suivant',
      verifiedLabel: 'Mission vérifiée & auditée',
      items: [
        {
          initials: 'DG',
          quote:
            '« Armandino a redressé en 12 semaines un atelier où nous avions perdu la maîtrise des délais. Zéro PowerPoint : il était présent dès 7 h au pied des machines avec nos chefs d’équipe jusqu’à obtenir +26 % de cadence. »',
          role: 'Directeur Général',
          sector: 'Mécanique de Précision',
          focus: 'TRS & Supervision Active',
        },
        {
          initials: 'DO',
          quote:
            '« La différence s’est vue dès la deuxième semaine. Les rituels SQCDP ont immédiatement pris parce que chaque blocage remonté trouvait une réponse dans la journée. Notre OTIF est passé de 84 % à 97,6 %. »',
          role: 'Directeur des Opérations',
          sector: 'Agroalimentaire & Conditionnement',
          focus: 'SQCDP, SMED & OTIF',
        },
        {
          initials: 'DAF',
          quote:
            '« Pour la première fois, un chantier Lean parlait exactement la langue de la finance. Nous avons libéré plus de 580 k€ de BFR stock sans perte de chiffre d’affaires et évité un achat machine budgété. »',
          role: 'Directeur Administratif et Financier',
          sector: 'Chimie Industrielle',
          focus: 'Cash, BFR & Capacité Cachée',
        },
        {
          initials: 'SC',
          quote:
            '« Côté Achats et Entrepôt, la séparation entre négociation TCO et suivi opérationnel quotidien a débloqué 14 % d’économies nettes tout en fiabilisant nos fournisseurs stratégiques. »',
          role: 'Directeur Supply Chain',
          sector: 'Distribution Spécialisée',
          focus: 'Achats TCO & Entrepôt ABC-XYZ',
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
      regions: ['France', 'Portugal', 'Espagne / Europe', 'Afrique / Francophonie & Lusophonie', 'Autre'],
      sizeLabel: 'Taille du Site',
      sizes: ['< 50 collaborateurs', '50 – 150 collaborateurs', '150 – 500 collaborateurs', '> 500 collaborateurs'],
      priorityLabel: 'Priorité Principale',
      priorities: [
        'Augmenter productivité & TRS sans CAPEX',
        'Réduire les stocks & libérer du cash (BFR)',
        'Fiabiliser les délais de livraison (OTIF)',
        'Réduire les coûts Achats (TCO) & Supply Chain',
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
          a: 'Les premiers Quick Wins (réorganisation de flux, rituels AIC, suppression de blocages immédiats) sont visibles sous 15 jours. Les gains consolidés sur le TRS, l’OTIF et le BFR se matérialisent entre J45 et J90.',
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
      desc: 'Excellence Opérationnelle, Lean Terrain, Supply Chain & Management de Transition en France, au Portugal et à l’International. 0 Slide · 100 % Terrain · Garantie J90.',
      navTitle: 'Navigation',
      testimonialsLink: 'Témoignages Dirigeants',
      zonesTitle: 'Zones d’Intervention',
      zones: [
        'France (National)',
        'Portugal (Lisbonne, Porto, Centre)',
        'Europe & Espagne',
        'Espaces Francophone & Lusophone',
      ],
      contactTitle: 'Contact Direct',
      seoLine:
        'OpEx Lean · Conseil Exécutif en Excellence Opérationnelle, Lean Manufacturing Gemba, Réduction des Coûts, Achats TCO, TRS/OEE, Supply Chain et Direction Industrielle de Transition (FR / PT-PT).',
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
