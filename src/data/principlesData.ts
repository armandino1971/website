import { TechnicalToolSpec } from '../types';

export const toolsTechnicalSpecs: Record<string, TechnicalToolSpec> = {
  '5S': {
    key: '5S',
    principleTag: { pt: 'Princípio 01 · Base Visual', fr: 'Principe 01 · Socle Visuel' },
    title: { pt: '5S — Organização & Disciplina Visual', fr: '5S — Ordre, Rigueur & Standard Visuel' },
    content: {
      pt: {
        what: 'Método em 5 passos (Triagem, Arrumação, Limpeza-Inspeção, Padronização, Disciplina) para eliminar objetos inúteis e tornar desvios visíveis em 3 segundos.',
        when: 'Sempre no arranque de uma transformação antes de automatizar ou lançar projetos complexos.',
        impact: 'Redução típica de 30% a 50% no tempo perdido à procura de ferramentas e deteção precoce de fugas/avarias.',
      },
      fr: {
        what: 'Méthode structurée en 5 étapes (Trier, Ranger, Nettoyer-Inspecter, Standardiser, Pérenniser) rendant tout écart visible en moins de 3 secondes.',
        when: 'Dès le démarrage d’un chantier terrain, avant toute automatisation ou outil complexe.',
        impact: 'Gain immédiat de 30 % à 50 % sur les recherches d’outillage et détection précoce des dérives machine.',
      },
    },
  },
  'Standard Work': {
    key: 'Standard Work',
    principleTag: { pt: 'Princípio 02 · Estabilidade', fr: 'Principe 02 · Stabilité' },
    title: { pt: 'Padrão de Trabalho (SOP Visual)', fr: 'Standard de Travail (SOP Visuel)' },
    content: {
      pt: {
        what: 'Sequência precisa, visual e cronometrada da melhor prática atual para executar um posto em segurança e qualidade.',
        when: 'Quando existem diferenças de rendimento ou qualidade entre turnos e operadores.',
        impact: 'Reduz variabilidade inter-turnos em até 60% e acelera a integração de novos operadores.',
      },
      fr: {
        what: 'Description visuelle et séquencée de la meilleure façon connue à date d’exécuter une opération en sécurité, qualité et temps cible.',
        when: 'Dès qu’un écart de cadence ou de qualité apparaît entre équipes ou postes.',
        impact: 'Réduction jusqu’à 60 % des écarts de pratique et intégration accélérée des nouveaux opérateurs.',
      },
    },
  },
  SMED: {
    key: 'SMED',
    principleTag: { pt: 'Princípio 03 · Flexibilidade', fr: 'Principe 03 · Flexibilité' },
    title: { pt: 'SMED — Troca Rápida de Série', fr: 'SMED — Changement Rapide de Série' },
    content: {
      pt: {
        what: 'Separação de operações internas (máquina parada) e externas (em marcha) para reduzir trocas de formato abaixo de 10 minutos.',
        when: 'Em máquinas gargalo com trocas frequentes ou lotes mínimos elevados.',
        impact: 'Corte típico de 45% a 75% nos tempos de troca, libertando capacidade vendável sem CAPEX.',
      },
      fr: {
        what: 'Conversion d’opérations internes (machine arrêtée) en tâches externes (machine tournante) pour diviser les temps de réglage.',
        when: 'Sur machines goulots subissant des changements fréquents ou imposant de gros lots.',
        impact: 'Gain typique de 45 % à 75 % sur les changements de série, libérant de la capacité sans Capex.',
      },
    },
  },
  Kanban: {
    key: 'Kanban',
    principleTag: { pt: 'Princípio 04 · Fluxo Puxado', fr: 'Principe 04 · Flux Tiré' },
    title: { pt: 'Kanban — Reposição pelo Consumo', fr: 'Kanban — Pilotage en Flux Tiré' },
    content: {
      pt: {
        what: 'Sinal visual físico (cartão ou duplo caixote) que apenas autoriza produção ou reposição após consumo efetivo a jusante.',
        when: 'Para eliminar ruturas na montagem enquanto se limita o WIP e o capital imobilizado.',
        impact: 'Redução de 25% a 40% em stocks intermédios com zero ruturas em linha.',
      },
      fr: {
        what: 'Signal visuel (carte ou double bac) déclenchant la production ou l’approvisionnement uniquement après consommation réelle.',
        when: 'Pour supprimer les ruptures en bord de ligne tout en plafonnant les en-cours.',
        impact: 'Compression de 25 % à 40 % des en-cours avec disponibilité continue.',
      },
    },
  },
  VSM: {
    key: 'VSM',
    principleTag: { pt: 'Princípio 05 · Fluxo Ponta-a-Ponta', fr: 'Principe 05 · Chaîne de Valeur' },
    title: { pt: 'VSM — Cartografia do Fluxo de Valor', fr: 'VSM — Value Stream Mapping' },
    content: {
      pt: {
        what: 'Mapeamento físico do fluxo de materiais e informação identificando tempos de valor acrescentado versus esperas em stock.',
        when: 'No diagnóstico inicial para revelar o gargalo sistémico e comprimir o Lead Time.',
        impact: 'Redução típica do Lead Time total entre 30% e 65%.',
      },
      fr: {
        what: 'Cartographie terrain des flux physiques et d’information séparant temps à valeur ajoutée et temps d’attente.',
        when: 'Lors du cadrage initial pour localiser les goulots et réduire les délais globaux.',
        impact: 'Compression fréquente du Lead Time total de 30 % à 65 %.',
      },
    },
  },
  TPM: {
    key: 'TPM',
    principleTag: { pt: 'Princípio 06 · Fiabilidade', fr: 'Principe 06 · Fiabilité Actifs' },
    title: { pt: 'TPM — Manutenção Produtiva Total', fr: 'TPM — Maintenance Productive Totale' },
    content: {
      pt: {
        what: 'Aliança entre Produção (manutenção autónoma de 1.º nível) e Manutenção Técnica para atingir zero avarias não planeadas.',
        when: 'Quando o OEE sofre por micro-paragens frequentes e avarias crónicas.',
        impact: 'Subida de 8 a 15 pontos de OEE e redução superior a 40% nas avarias críticas.',
      },
      fr: {
        what: 'Alliance Opérateurs (maintenance autonome niveau 1) et Techniciens visant zéro panne imprévue et zéro micro-arrêt.',
        when: 'Dès que le TRS est dégradé par des pannes répétitives et bridages de cadence.',
        impact: '+8 à +15 points de TRS et baisse de plus de 40 % des arrêts subis.',
      },
    },
  },
  'Poka-Yoke': {
    key: 'Poka-Yoke',
    principleTag: { pt: 'Princípio 07 · Qualidade na Fonte', fr: 'Principe 07 · Qualité à la Source' },
    title: { pt: 'Poka-Yoke — Sistema Anti-Erro', fr: 'Poka-Yoke — Détrompeur Anti-Erreur' },
    content: {
      pt: {
        what: 'Trava mecânica, gabarito ou sensor simples que impede fisicamente que o erro humano gere um defeito.',
        when: 'Em defeitos recorrentes de montagem, inversão ou esquecimento de peça.',
        impact: 'Eliminação até 100% do defeito visado sem aumentar inspeções manuais.',
      },
      fr: {
        what: 'Dispositif géométrique ou capteur rendant physiquement impossible l’erreur de montage ou d’oubli.',
        when: 'Face à des défauts humains récurrents d’inversion, d’oubli ou de mauvais réglage.',
        impact: 'Éradication quasi totale du défaut ciblé sans surcoût de contrôle final.',
      },
    },
  },
  AIC: {
    key: 'AIC',
    principleTag: { pt: 'Princípio 08 · Gestão Visual', fr: 'Principe 08 · Animation Terrain' },
    title: { pt: 'AIC — Animação de Intervalo Curto (SQCDP)', fr: 'AIC — Animation à Intervalle Court (SQCDP)' },
    content: {
      pt: {
        what: 'Ritual diário de 5 a 15 minutos de pé junto ao quadro SQCDP da equipa para tratar desvios das últimas 24h.',
        when: 'Todos os dias no arranque de turno para ligar operadores, chefias e suporte.',
        impact: 'Tempo de resposta a bloqueios reduzido de vários dias para menos de 2 horas.',
      },
      fr: {
        what: 'Point quotidien court (5-15 min) debout devant le tableau SQCDP pour traiter les écarts des 24 h et escalader.',
        when: 'Chaque jour à la prise de poste pour synchroniser terrain et services supports.',
        impact: 'Réactivité multipliée : résolution des blocages ramenée de plusieurs jours à quelques heures.',
      },
    },
  },
  'Gemba Walk': {
    key: 'Gemba Walk',
    principleTag: { pt: 'Princípio 09 · Liderança', fr: 'Principe 09 · Posture Terrain' },
    title: { pt: 'Gemba Walk — Ronda Estruturada', fr: 'Gemba Walk — Tournée Terrain Structurée' },
    content: {
      pt: {
        what: 'Visita estruturada da liderança ao local de trabalho para observar factos, apoiar equipas e verificar padrões.',
        when: 'Diariamente ou semanalmente com foco temático definido.',
        impact: 'Alinhamento direto Direção-Fábrica e redução rápida de irritantes operacionais.',
      },
      fr: {
        what: 'Visite disciplinée du management au pied des postes pour observer les faits, écouter et soutenir le standard.',
        when: 'Quotidiennement ou chaque semaine sur un thème ciblé (sécurité, flux, qualité).',
        impact: 'Lien direct Direction-Atelier et levée rapide des obstacles opérationnels.',
      },
    },
  },
  A3: {
    key: 'A3',
    principleTag: { pt: 'Princípio 08 · Resolução Estruturada', fr: 'Principe 08 · Résolution Structurée' },
    title: { pt: 'Relatório A3 — Síntese numa Página', fr: 'Rapport A3 — Synthèse sur Une Page' },
    content: {
      pt: {
        what: 'Documento de síntese única que liga problema medido, análise causa raiz, plano de ação e validação de resultados.',
        when: 'Em problemas crónicos que exigem investigação multidisciplinar e decisão executiva rápida.',
        impact: 'Substitui apresentações pesadas por decisões factuais e acompanhamento claro.',
      },
      fr: {
        what: 'Format unique tenant sur une page A3 reliant constat chiffré, causes racines, contre-mesures et gains vérifiés.',
        when: 'Sur tout problème complexe demandant alignement transversal sans PowerPoint.',
        impact: 'Accélération des décisions CODIR et capitalisation claire des résultats.',
      },
    },
  },
  PDCA: {
    key: 'PDCA',
    principleTag: { pt: 'Princípio 09 · Melhoria Científica', fr: 'Principe 09 · Progrès Continu' },
    title: { pt: 'PDCA — Roda de Deming', fr: 'PDCA — Boucle d’Amélioration' },
    content: {
      pt: {
        what: 'Ciclo iterativo Plan-Do-Check-Act garantindo que cada ação tem meta, teste controlado e verificação de eficácia.',
        when: 'Em toda e qualquer ação corretiva ou projeto de melhoria contínua.',
        impact: 'Impede soluções improvisadas e evita o retorno dos mesmos problemas.',
      },
      fr: {
        what: 'Boucle Plan-Do-Check-Act imposant de vérifier factuellement l’efficacité terrain avant de standardiser.',
        when: 'En pilotage continu de chaque action issue des AIC ou audits.',
        impact: 'Évite les fausses clôtures et verrouille durablement les progrès.',
      },
    },
  },
  '5 Pourquoi': {
    key: '5 Pourquoi',
    principleTag: { pt: 'Princípio 07 · Causa Raiz', fr: 'Principe 07 · Cause Racine' },
    title: { pt: 'Os 5 Porquês', fr: 'Les 5 Pourquoi' },
    content: {
      pt: {
        what: 'Questionamento sucessivo até atingir a causa sistémica profunda de um problema observado no posto.',
        when: 'A quente logo após uma paragem relevante ou defeito repetitivo.',
        impact: 'Eliminação definitiva da recorrência sem culpabilização pessoal.',
      },
      fr: {
        what: 'Questionnement itératif remontant du symptôme constaté jusqu’à la cause organisationnelle ou technique profonde.',
        when: 'À chaud en 10 minutes après un arrêt critique ou une non-conformité.',
        impact: 'Suppression des récidives à la source sans coût d’étude lourd.',
      },
    },
  },
  Ishikawa: {
    key: 'Ishikawa',
    principleTag: { pt: 'Princípio 07 · Análise 5M', fr: 'Principe 07 · Analyse 5M' },
    title: { pt: 'Diagrama de Ishikawa (5M)', fr: 'Diagramme d’Ishikawa (5M)' },
    content: {
      pt: {
        what: 'Estruturação visual de causas potenciais por 5 famílias (Mão de obra, Máquina, Material, Método, Meio).',
        when: 'Quando um problema tem origem incerta e envolve vários departamentos.',
        impact: 'Evita conclusões precipitadas e mobiliza rapidamente técnicos e operadores.',
      },
      fr: {
        what: 'Exploration structurée des causes possibles par familles 5M avant vérification physique sur le poste.',
        when: 'Lorsqu’une dérive multifactorielle divise les avis en atelier.',
        impact: 'Cadrage complet en 30 minutes et alignement de l’équipe vers les faits.',
      },
    },
  },
  ILUO: {
    key: 'ILUO',
    principleTag: { pt: 'Princípio 02 · Polivalência', fr: 'Principe 02 · Polyvalence' },
    title: { pt: 'Matriz ILUO de Competências', fr: 'Matrice ILUO de Polyvalence' },
    content: {
      pt: {
        what: 'Mapa visual de autonomia por posto crítico (Iniciação, Sob tutela, Autónomo, Formador).',
        when: 'Para gerir ausências, férias e rotação segura em linhas técnicas.',
        impact: 'Elimina paragens por falta de especialista único e melhora a flexibilidade.',
      },
      fr: {
        what: 'Tableau visuel mesurant la maîtrise réelle de chaque collaborateur par poste critique (I-L-U-O).',
        when: 'Pour sécuriser l’exploitation face aux congés, absences et pics de charge.',
        impact: 'Zéro arrêt lié au départ ou à l’absence d’un profil clé unique.',
      },
    },
  },
  'Takt Time': {
    key: 'Takt Time',
    principleTag: { pt: 'Princípio 03 · Sincronização', fr: 'Principe 03 · Cadence Client' },
    title: { pt: 'Takt Time — Ritmo da Procura', fr: 'Takt Time — Rythme de la Demande' },
    content: {
      pt: {
        what: 'Intervalo máximo disponível por peça obtido ao dividir o tempo líquido de trabalho pela procura real do cliente.',
        when: 'Para balancear postos de trabalho e dimensionar equipas com exatidão.',
        impact: 'Fim da sobreprodução e deteção imediata de atrasos de cadência por hora.',
      },
      fr: {
        what: 'Temps cible disponible par unité (temps net d’ouverture / demande client réelle) guidant l’équilibrage des postes.',
        when: 'Pour dimensionner précisément les lignes et aligner la fabrication sur les ventes.',
        impact: 'Arrêt de la surproduction et détection horaire des dérives.',
      },
    },
  },
  'TRS / OEE': {
    key: 'TRS / OEE',
    principleTag: { pt: 'Princípio 06 · Eficiência Ativos', fr: 'Principe 06 · Efficience Actifs' },
    title: { pt: 'TRS / OEE — Rendimento Global', fr: 'TRS / OEE — Taux de Rendement Synthétique' },
    content: {
      pt: {
        what: 'Produto de Disponibilidade × Desempenho × Qualidade revelando a fração real de tempo produtivo conforme.',
        when: 'Para medir a capacidade oculta real de qualquer máquina ou linha gargalo.',
        impact: 'Permite recuperar +10 a +20 pontos de OEE evitando compras prematuras de máquinas.',
      },
      fr: {
        what: 'Indicateur synthétique (Disponibilité × Performance × Qualité) mesurant l’usage réel de vos équipements.',
        when: 'En suivi quotidien sur vos lignes clés et machines goulots.',
        impact: '+10 à +20 points de TRS récupérés évitant des investissements lourds.',
      },
    },
  },
  Heijunka: {
    key: 'Heijunka',
    principleTag: { pt: 'Princípio 04 · Nivelamento', fr: 'Principe 04 · Lissage Flux' },
    title: { pt: 'Heijunka — Nivelamento de Carga', fr: 'Heijunka — Lissage Volume & Mix' },
    content: {
      pt: {
        what: 'Nivelamento diário do volume e da mistura de produtos produzidos para suavizar picos na fábrica e fornecedores.',
        when: 'Quando campanhas longas ou entregas concentradas geram horas extras e ruturas.',
        impact: 'Redução de 30% a 50% em stocks acabados e estabilização das equipas.',
      },
      fr: {
        what: 'Séquencement lissé en petits cycles mixtes supprimant les vagues de fin de mois et à-coups amont.',
        when: 'Lorsque l’usine oscille entre surcharge extrême et sous-activité.',
        impact: '-30 % à -50 % de stocks finis et charge régulière pour les ateliers.',
      },
    },
  },
  'S&OP': {
    key: 'S&OP',
    principleTag: { pt: 'Princípio 05 · Alinhamento Executivo', fr: 'Principe 05 · Alignement Direction' },
    title: { pt: 'S&OP / PIC — Planeamento Integrado', fr: 'S&OP / PIC — Plan Industriel et Commercial' },
    content: {
      pt: {
        what: 'Ritual mensal executivo alinhando Vendas, Operações, Compras, Stocks e Finanças a 3-18 meses.',
        when: 'Quando o comercial vende picos que a fábrica não consegue produzir ou compra demasiado tarde.',
        impact: 'Melhoria direta do OTIF, redução de subcontratação urgente e previsibilidade EBITDA.',
      },
      fr: {
        what: 'Processus mensuel de direction synchronisant prévisions commerciales, capacités industrielles, stocks et budget.',
        when: 'Dès que des décalages commerce-usine créent ruptures, surstocks ou sous-traitance coûteuse.',
        impact: 'Plan unique engagé, hausse de l’OTIF et protection des marges.',
      },
    },
  },
};
