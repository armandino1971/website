import { Language } from '../types';

export const INDUSTRY_BENCHMARK = 3.5;

export interface Maturity6Snapshot {
  id: string;
  date: string;
  labelPt: string;
  labelFr: string;
  axisScores: [number, number, number, number, number, number];
}

export interface DiagnosticAxisMeta {
  id: string;
  shortLabel: Record<Language, string>;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  benchmark: number;
}

export interface DiagnosticQuestionOption {
  score: 1 | 2 | 3 | 4 | 5;
  label: Record<Language, string>;
}

export interface DiagnosticQuestion30 {
  id: number;
  axisId: string;
  code: string;
  horizon: '0-30' | '30-90' | '90+';
  title: Record<Language, string>;
  actionHint: Record<Language, string>;
  tools: string[];
  options: DiagnosticQuestionOption[];
}

export interface MaturityLevelScaleItem {
  level: 1 | 2 | 3 | 4 | 5;
  range: string;
  shortTag: Record<Language, string>;
  title: Record<Language, string>;
  summary: Record<Language, string>;
}

export const maturityLevelsScale: MaturityLevelScaleItem[] = [
  {
    level: 1,
    range: '1.0 – 1.7',
    shortTag: { pt: 'Reativo / Informal', fr: 'Réactif / Informel' },
    title: { pt: 'Nível 1 · Gestão por Urgências', fr: 'Niveau 1 · Pilotage dans l’Urgence' },
    summary: {
      pt: 'Ausência de padrões visíveis, dependência de heróis individuais e resolução apenas em crise.',
      fr: 'Absence de standards visuels, dépendance aux individus et réaction à chaud.',
    },
  },
  {
    level: 2,
    range: '1.8 – 2.5',
    shortTag: { pt: 'Iniciativas Locais', fr: 'Initiatives Locales' },
    title: { pt: 'Nível 2 · Ilhas Isoladas', fr: 'Niveau 2 · Îlots Isolés' },
    summary: {
      pt: 'Algumas ferramentas pontuais (ex.: 5S), mas sem rituais diários nem ligação ao P&L.',
      fr: 'Quelques chantiers ponctuels sans rituels quotidiens ni impact P&L mesuré.',
    },
  },
  {
    level: 3,
    range: '2.6 – 3.4',
    shortTag: { pt: 'Padronizado', fr: 'Standardisé' },
    title: { pt: 'Nível 3 · Base Controlada', fr: 'Niveau 3 · Socle Maîtrisé' },
    summary: {
      pt: 'Padrões documentados, AIC regulares e indicadores SQCDP fiáveis nas linhas principais.',
      fr: 'Standards déployés, rituels AIC réguliers et KPI SQCDP fiables.',
    },
  },
  {
    level: 4,
    range: '3.5 – 4.2',
    shortTag: { pt: 'Integrado (Benchmark)', fr: 'Intégré (Benchmark)' },
    title: { pt: 'Nível 4 · Fluxo & Prevenção', fr: 'Niveau 4 · Flux & Prévention' },
    summary: {
      pt: 'Fluxo puxado maduro, TPM/SMED consolidados e resultados consistentes acima da média setorial.',
      fr: 'Flux tiré mature, SMED/TPM ancrés et performance supérieure au secteur.',
    },
  },
  {
    level: 5,
    range: '4.3 – 5.0',
    shortTag: { pt: 'Excelência Autónoma', fr: 'Excellence Autonome' },
    title: { pt: 'Nível 5 · Classe Mundial', fr: 'Niveau 5 · Classe Mondiale' },
    summary: {
      pt: 'Cultura Kaizen diária em todos os turnos, prevenção preditiva e impacto contínuo na margem.',
      fr: 'Culture Kaizen vivante dans chaque équipe, prévention prédictive et marge optimisée.',
    },
  },
];

export const diagnosticAxesMeta: DiagnosticAxisMeta[] = [
  {
    id: '01',
    shortLabel: { pt: '5S & Padrões', fr: '5S & Standards' },
    title: { pt: '01 · Estabilidade, 5S & Padrões de Trabalho', fr: '01 · Stabilité, 5S & Standards de Travail' },
    subtitle: {
      pt: 'Disciplina de posto, gestão visual e consistência de método entre turnos.',
      fr: 'Rigueur au poste, management visuel et homogénéité des pratiques inter-équipes.',
    },
    benchmark: INDUSTRY_BENCHMARK,
  },
  {
    id: '02',
    shortLabel: { pt: 'Fluxo & Lead Time', fr: 'Flux & Délais' },
    title: { pt: '02 · Fluxo Puxado, VSM & Trocas SMED', fr: '02 · Flux Tiré, VSM & Changements SMED' },
    subtitle: {
      pt: 'Sincronização com o Takt Time, redução de lotes e gestão de stocks em curso (WIP).',
      fr: 'Alignement sur le Takt Time, réduction des séries et plafonnement des en-cours.',
    },
    benchmark: INDUSTRY_BENCHMARK,
  },
  {
    id: '03',
    shortLabel: { pt: 'OEE & TPM', fr: 'TRS & TPM' },
    title: { pt: '03 · Fiabilidade de Ativos, TRS & TPM', fr: '03 · Fiabilité Équipements, TRS & TPM' },
    subtitle: {
      pt: 'Disponibilidade dos gargalos, manutenção autónoma e ataque às 6 grandes perdas.',
      fr: 'Disponibilité des goulots, maintenance autonome et éradication des 6 pertes.',
    },
    benchmark: INDUSTRY_BENCHMARK,
  },
  {
    id: '04',
    shortLabel: { pt: 'Qualidade & Causa Raiz', fr: 'Qualité & 0 Défaut' },
    title: { pt: '04 · Jidoka, Poka-Yoke & Resolução de Problemas', fr: '04 · Jidoka, Poka-Yoke & Résolution' },
    subtitle: {
      pt: 'Qualidade na fonte, sistemas anti-erro e erradicação definitiva das causas raiz.',
      fr: 'Qualité intégrée au poste, détrompeurs et traitement A3 / 5 Pourquoi à la source.',
    },
    benchmark: INDUSTRY_BENCHMARK,
  },
  {
    id: '05',
    shortLabel: { pt: 'Liderança & AIC', fr: 'Leadership & AIC' },
    title: { pt: '05 · Rituais SQCDP, Gemba & Polivalência', fr: '05 · Rituels SQCDP, Gemba & Polyvalence' },
    subtitle: {
      pt: 'Supervisão ativa no terreno, animação diária de desvios e matriz de competências ILUO.',
      fr: 'Supervision active, animation courte quotidienne et matrice de compétences ILUO.',
    },
    benchmark: INDUSTRY_BENCHMARK,
  },
  {
    id: '06',
    shortLabel: { pt: 'Supply & P&L', fr: 'Supply & P&L' },
    title: { pt: '06 · S&OP, Stocks, OTIF & Impacto Financeiro', fr: '06 · S&OP, Stocks, OTIF & Impact P&L' },
    subtitle: {
      pt: 'Alinhamento entre procura, aprovisionamentos, tesouraria imobilizada e margem EBITDA.',
      fr: 'Synchronisation demande/capacité, maîtrise du BFR stocks et traduction en EBITDA.',
    },
    benchmark: INDUSTRY_BENCHMARK,
  },
];

const mkOptions = (
  ptLabels: [string, string, string, string, string],
  frLabels: [string, string, string, string, string]
): DiagnosticQuestionOption[] =>
  ([1, 2, 3, 4, 5] as const).map((score, idx) => ({
    score,
    label: { pt: ptLabels[idx], fr: frLabels[idx] },
  }));

export const diagnosticQuestions30: DiagnosticQuestion30[] = [
  // AXE 01: 5S & Padrões (Q1..Q5)
  {
    id: 1,
    axisId: '01',
    code: 'Q01',
    horizon: '0-30',
    title: {
      pt: 'Organização visual e triagem 5S nos postos de trabalho',
      fr: 'Organisation visuelle et tri 5S aux postes de travail',
    },
    actionHint: {
      pt: 'Lançar campanha 5S de 48h nos postos gargalo com marcação no solo e quadros sombra.',
      fr: 'Lancer un chantier 5S de 48 h sur les postes goulots avec marquage au sol et panneaux d’ombres.',
    },
    tools: ['5S', 'Gemba Walk'],
    options: mkOptions(
      [
        'Desordem visível e materiais inúteis acumulados junto às máquinas.',
        'Limpezas pontuais antes de visitas ou auditorias de clientes.',
        'Marcação básica existe mas ferramentas fora do lugar após cada turno.',
        'Quadros sombra e zonas marcadas mantidos em quase todas as áreas.',
        'Qualquer desvio 5S é visível em 3 segundos e corrigido no próprio turno.',
      ],
      [
        'Désordre visible et objets inutiles accumulés au pied des machines.',
        'Rangements ponctuels uniquement avant visites clients ou audits.',
        'Marquage présent mais outils non remis en place en fin d’équipe.',
        'Panneaux d’ombres et zones identifiées tenus sur la majorité des postes.',
        'Tout écart 5S saute aux yeux en 3 secondes et est corrigé dans l’équipe.',
      ]
    ),
  },
  {
    id: 2,
    axisId: '01',
    code: 'Q02',
    horizon: '0-30',
    title: {
      pt: 'Existência e respeito pelos Padrões de Trabalho (SOP) no posto',
      fr: 'Existence et respect des Standards de Travail (SOP) au poste',
    },
    actionHint: {
      pt: 'Converter manuais extensos em SOP visuais A4 com fotos e sequência cronometrada.',
      fr: 'Transformer les modes opératoires textuels en fiches visuelles A4 illustrées au poste.',
    },
    tools: ['Standard Work', '5S'],
    options: mkOptions(
      [
        'Cada operador trabalha à sua maneira; não há padrões escritos.',
        'Existem procedimentos antigos guardados em pastas fora da oficina.',
        'SOP afixados nos postos mas pouco seguidos entre turnos.',
        'SOP visuais claros atualizados e verificados pelos chefes de equipa.',
        'Padrões co-construídos com operadores e atualizados após cada Kaizen.',
      ],
      [
        'Chaque opérateur applique sa propre méthode ; aucun standard affiché.',
        'Procédures anciennes rangées en classeurs ou sur serveur, non utilisées.',
        'Standards affichés mais pratiques hétérogènes selon les équipes.',
        'Standards visuels à jour vérifiés régulièrement par l’encadrement.',
        'Standards co-construits avec le terrain et révisés après chaque Kaizen.',
      ]
    ),
  },
  {
    id: 3,
    axisId: '01',
    code: 'Q03',
    horizon: '0-30',
    title: {
      pt: 'Tempo perdido à procura de ferramentas, paletes, moldes ou documentação',
      fr: 'Temps perdu à chercher outils, outillages, palettes ou documents',
    },
    actionHint: {
      pt: 'Posicionar 100% das ferramentas de uso frequente ao alcance de um braço no ponto de uso.',
      fr: 'Implanter 100 % des outillages fréquents au point d’utilisation avec repères couleur.',
    },
    tools: ['5S', 'SMED'],
    options: mkOptions(
      [
        'Perdas diárias superiores a 30 min por operador em buscas constantes.',
        'Buscas frequentes de ferramentas partilhadas entre linhas.',
        'Organização razoável nos postos fixos, mas desorganizada em trocas.',
        'Quase todas as ferramentas identificadas por posto e código de cor.',
        'Zero tempo de procura; tudo disponível em ponto de uso dedicado.',
      ],
      [
        'Plus de 30 min/jour perdus par opérateur en recherches constantes.',
        'Allers-retours fréquents pour retrouver des outils partagés entre lignes.',
        'Postes fixes organisés mais recherches fréquentes lors des changements.',
        'Outillages dédiés repérés par poste et code couleur respecté.',
        'Zéro recherche ; outillages et documents présents exactement au point d’usage.',
      ]
    ),
  },
  {
    id: 4,
    axisId: '01',
    code: 'Q04',
    horizon: '30-90',
    title: {
      pt: 'Segurança ergonómica, corredores livres e sinalização de fluxos',
      fr: 'Sécurité ergonomique, allées dégagées et signalisation des flux',
    },
    actionHint: {
      pt: 'Redesenhar marcação peões/empilhadores e eliminar armazenamento fora de zonas delimitadas.',
      fr: 'Sécuriser la séparation piétons/chariots et interdire tout stockage hors emplacements.',
    },
    tools: ['5S', 'Gemba Walk'],
    options: mkOptions(
      [
        'Corredores obstruídos por paletes e riscos ergonómicos evidentes.',
        'Marcações desgastadas frequentemente invadidas por stock provisório.',
        'Regras de circulação definidas mas com desvios em picos de carga.',
        'Separação clara peões/empilhadores e zonas de espera respeitadas.',
        'Segurança e ergonomia exemplares auditadas diariamente no início do turno.',
      ],
      [
        'Allées encombrées de palettes et manutentions pénibles non traitées.',
        'Marquages au sol effacés et souvent recouverts de tampons sauvages.',
        'Règles définies mais transgressées lors des pointes d’expédition.',
        'Séparation claire piétons/engins et emplacements tampons respectés.',
        'Ergonomie et flux exemplaires vérifiés chaque jour dès la prise de poste.',
      ]
    ),
  },
  {
    id: 5,
    axisId: '01',
    code: 'Q05',
    horizon: '30-90',
    title: {
      pt: 'Auditorias curtas de manutenção dos padrões e disciplina de fecho de turno',
      fr: 'Audits courts de tenue des standards et discipline de relève',
    },
    actionHint: {
      pt: 'Instaurar check-list visual de 3 minutos na passagem de turno com nota partilhada.',
      fr: 'Déployer une check-list visuelle de 3 minutes à chaque relève d’équipe.',
    },
    tools: ['Standard Work', 'AIC'],
    options: mkOptions(
      [
        'Nenhuma auditoria nem regra formal de passagem de turno.',
        'Auditorias anuais pesadas apenas antes da certificação ISO.',
        'Check-lists existem mas raramente geram ações corretivas.',
        'Auditorias semanais de 5 min conduzidas pelas chefias com plano visual.',
        'Autocontrolo em cada fim de turno mantido naturalmente pela equipa.',
      ],
      [
        'Aucun audit ni rituel de propreté ou rangement en fin de poste.',
        'Audits lourds annuels réalisés uniquement pour renouvellement ISO.',
        'Check-lists remplies mécaniquement sans suivi d’actions.',
        'Audits hebdomadaires rapides (5 min) pilotés par les responsables.',
        'Autocontrôle naturel en fin d’équipe ancré dans les routines.',
      ]
    ),
  },

  // AXE 02: Fluxo & Lead Time (Q6..Q10)
  {
    id: 6,
    axisId: '02',
    code: 'Q06',
    horizon: '0-30',
    title: {
      pt: 'Visibilidade real sobre o Lead Time total e inventário em curso (WIP)',
      fr: 'Maîtrise du Lead Time total et plafonnement des en-cours (WIP)',
    },
    actionHint: {
      pt: 'Realizar mapeamento VSM físico no terreno e instaurar limite máximo de WIP entre operações.',
      fr: 'Tracer une VSM physique réelle sur le terrain et plafonner les en-cours inter-postes.',
    },
    tools: ['VSM', 'Kanban'],
    options: mkOptions(
      [
        'Paletes acumuladas por toda a oficina sem limite nem rastreio.',
        'Tempo de travessia desconhecido; ordens ficam semanas paradas.',
        'Lead Time estimado no ERP mas divergente da realidade física.',
        'VSM mapeado e tetos visuais de WIP definidos entre células.',
        'Fluxo contínuo ou puxado medido diariamente com Lead Time curto e estável.',
      ],
      [
        'En-cours massifs stockés partout dans l’atelier sans aucun plafond.',
        'Temps de traversée inconnu ; commandes bloquées plusieurs semaines.',
        'Délai théorique ERP déconnecté du délai physique observé.',
        'VSM réalisée et limites visuelles d’en-cours respectées par îlot.',
        'Flux continu ou tiré mesuré chaque jour avec Lead Time court et fiable.',
      ]
    ),
  },
  {
    id: 7,
    axisId: '02',
    code: 'Q07',
    horizon: '30-90',
    title: {
      pt: 'Eficiência das trocas de série e preparação rápida (SMED)',
      fr: 'Rapidité et standardisation des changements de série (SMED)',
    },
    actionHint: {
      pt: 'Filmar uma troca crítica, externalizar preparação de ferramentas e eliminar ajustes manuais.',
      fr: 'Filmer un changement goulot, externaliser la préparation et indexer les butées.',
    },
    tools: ['SMED', 'Standard Work'],
    options: mkOptions(
      [
        'Trocas longas e imprevisíveis obrigando a produzir lotes gigantes.',
        'Tempos altos devido a procura de ferramentas e afinações por tentativa.',
        'Registos de duração existem mas sem separação interna/externa.',
        'SMED aplicado nas linhas principais reduzindo trocas em >40%.',
        'Trocas em dígito único (<10 min) permitindo lotes pequenos sem perda.',
      ],
      [
        'Changements longs et aléatoires imposant de très grandes campagnes.',
        'Durées allongées par recherches de pièces et réglages par tâtonnement.',
        'Temps chronométrés mais sans séparation tâche interne/externe.',
        'SMED déployé sur les goulots avec baisse >40 % des arrêts séries.',
        'Changements rapides maîtrisés (<10 min) avec démarrage bon à la 1re pièce.',
      ]
    ),
  },
  {
    id: 8,
    axisId: '02',
    code: 'Q08',
    horizon: '30-90',
    title: {
      pt: 'Controlo de fluxo puxado (Kanban / Supermercados) na alimentação de linhas',
      fr: 'Pilotage en flux tiré (Kanban / Supermarchés) au bord des lignes',
    },
    actionHint: {
      pt: 'Substituir listas empilhadas por caixas Kanban ou duplo caixote (Two-Bin) nos componentes.',
      fr: 'Remplacer le réapprovisionnement poussé par des boucles Kanban ou bacs doubles (Two-Bin).',
    },
    tools: ['Kanban', 'Heijunka'],
    options: mkOptions(
      [
        'Alimentação totalmente manual «ao grito» quando falta material no posto.',
        'Operadores abandonam linhas para ir buscar peças ao armazém.',
        'Reposição em fluxo empurrado gerando excesso junto às linhas.',
        'Supermercados internos e Kanban ativos para referências A/B.',
        'Fluxo puxado sincronizado sem ruturas nem congestionamento de bordo de linha.',
      ],
      [
        'Approvisionnement ligne géré à l’urgence dès qu’une rupture survient.',
        'Opérateurs quittant leur poste pour chercher des composants au magasin.',
        'Réapprovisionnement poussé encombrant les abords de lignes.',
        'Supermarchés et boucles Kanban déployés sur les références clés.',
        'Flux tiré fluide assurant zéro rupture et bord de ligne dégagé.',
      ]
    ),
  },
  {
    id: 9,
    axisId: '02',
    code: 'Q09',
    horizon: '30-90',
    title: {
      pt: 'Sincronização com o Takt Time e balanceamento de postos',
      fr: 'Alignement sur le Takt Time et équilibrage des postes',
    },
    actionHint: {
      pt: 'Medir tempos de ciclo reais face ao Takt Time e reequilibrar tarefas nos gargalos.',
      fr: 'Comparer les temps de cycle réels au Takt Time et rééquilibrer les tâches.',
    },
    tools: ['Takt Time', 'VSM'],
    options: mkOptions(
      [
        'Cadências desconhecidas; sobreprodução num lado e esperas noutro.',
        'Produção à velocidade máxima sem relação com a procura do cliente.',
        'Tempos teóricos desatualizados gerando desequilíbrios crónicos.',
        'Balanceamento revisto periodicamente conforme variação de encomendas.',
        'Linhas balanceadas ao Takt Time com deteção horária de desvios.',
      ],
      [
        'Cadences subies : bourrages en aval et attentes permanentes en amont.',
        'Fabrication à plein régime sans lien avec la demande réelle client.',
        'Gammes théoriques obsolètes créant des surcharges ou attentes.',
        'Équilibrage réajusté régulièrement selon l’évolution du carnet.',
        'Postes cadencés sur le Takt Time avec suivi horaire des écarts.',
      ]
    ),
  },
  {
    id: 10,
    axisId: '02',
    code: 'Q10',
    horizon: '90+',
    title: {
      pt: 'Nivelamento da produção (Heijunka) para evitar picos e horas extras',
      fr: 'Lissage de la production (Heijunka) supprimant les à-coups',
    },
    actionHint: {
      pt: 'Quebrar grandes campanhas mensais em sequências repetitivas niveladas por semana/dia.',
      fr: 'Fractionner les grosses campagnes mensuelles en séquences lissées quotidiennes.',
    },
    tools: ['Heijunka', 'S&OP'],
    options: mkOptions(
      [
        'Caos de fim de mês com horas extras massivas e entregas apressadas.',
        'Alterações constantes no plano diário por prioridades comerciais urgentes.',
        'Plano semanal existe mas sofre cortes diários de emergência.',
        'Sequenciamento nivelado em blocos congelados a curto prazo.',
        'Heijunka estável garantindo carga regular à oficina e fornecedores.',
      ],
      [
        'Effet fin de mois violent générant heures sup. massives et retards.',
        'Remise en cause permanente du planning journalier par les urgences.',
        'Programme hebdomadaire figé sur le papier mais cassé chaque matin.',
        'Séquencement lissé avec horizon gelé respecté en production.',
        'Heijunka stable assurant charge régulière en interne et chez les fournisseurs.',
      ]
    ),
  },

  // AXE 03: OEE & TPM (Q11..Q15)
  {
    id: 11,
    axisId: '03',
    code: 'Q11',
    horizon: '0-30',
    title: {
      pt: 'Medição real e fiável do OEE / TRS nos equipamentos gargalo',
      fr: 'Mesure réelle et fiable du TRS / OEE sur les goulots',
    },
    actionHint: {
      pt: 'Implementar registo simples das 6 perdas diretamente junto ao gargalo sem maquilhagem.',
      fr: 'Mettre en place un relevé simple des 6 pertes au pied du goulot sans filtrage.',
    },
    tools: ['TRS / OEE', 'AIC'],
    options: mkOptions(
      [
        'OEE desconhecido ou não medido na fábrica.',
        'Apenas toneladas/peças totais registadas sem ver perdas de tempo.',
        'Cálculo manual aproximado ignorando micro-paragens e sub-cadência.',
        'OEE real (D×P×Q) acompanhado por turno nas linhas críticas.',
        'Dados OEE fiáveis em tempo real guiando planos de ataque semanais.',
      ],
      [
        'TRS inconnu ou non calculé sur le site.',
        'Seuls les volumes bruts sont suivis sans décomposition des temps perdus.',
        'Calcul partiel masquant les micro-arrêts et baisses de cadence.',
        'TRS complet (D×P×Q) suivi par équipe sur tous les équipements critiques.',
        'TRS fiable analysé en temps réel pour prioriser les chantiers hebdomadaires.',
      ]
    ),
  },
  {
    id: 12,
    axisId: '03',
    code: 'Q12',
    horizon: '0-30',
    title: {
      pt: 'Controlo e redução de micro-paragens e redução deliberada de velocidade',
      fr: 'Maîtrise des micro-arrêts et des bridages de cadence machine',
    },
    actionHint: {
      pt: 'Realizar Pareto de 1 semana às micro-paragens (<5 min) na máquina gargalo.',
      fr: 'Réaliser un Pareto terrain de 5 jours sur les micro-arrêts et sous-cadences du goulot.',
    },
    tools: ['TRS / OEE', '5 Pourquoi'],
    options: mkOptions(
      [
        'Máquinas travam constantemente; operadores ajustam manualmente o tempo todo.',
        'Velocidade reduzida permanentemente para «evitar encravamentos».',
        'Avarias maiores tratadas, mas micro-paragens nunca são medidas.',
        'Top causas de micro-paragem identificadas e tratadas em ciclos PDCA.',
        'Cadência nominal atingida de forma estável com zero micro-paragens crónicas.',
      ],
      [
        'Bourrages permanents ; les opérateurs débloquent à la main sans arrêt.',
        'Cadence volontairement bridée pour « éviter que ça casse ».',
        'Pannes longues tracées mais micro-arrêts jamais enregistrés.',
        'Top causes de micro-arrêts chiffrées et résolues par chantiers ciblés.',
        'Cadence nominale tenue sans perte chronique sur l’ensemble des équipes.',
      ]
    ),
  },
  {
    id: 13,
    axisId: '03',
    code: 'Q13',
    horizon: '30-90',
    title: {
      pt: 'Manutenção autónoma de 1.º nível pelos operadores (Pilar 1 TPM)',
      fr: 'Maintenance autonome de 1er niveau par les opérateurs (TPM)',
    },
    actionHint: {
      pt: 'Treinar operadores em limpeza-inspeção, pontos de lubrificação visuais e etiquetas de anomalia.',
      fr: 'Former les opérateurs au nettoyage-inspection et déployer les étiquettes anomalies.',
    },
    tools: ['TPM', 'Standard Work'],
    options: mkOptions(
      [
        'Separação rígida: operador só carrega no botão e espera manutenção.',
        'Limpeza rara sem inspeção de fugas, folgas ou desgaste.',
        'Algumas ações básicas mas sem padrão visual nem etiquetas.',
        'Limpeza-inspeção, aperto e lubrificação de 1.º nível padronizados.',
        'Operadores autónomos detetando anomalias antes da avaria ocorrer.',
      ],
      [
        'Clivage strict : l’opérateur attend la maintenance au moindre réglage.',
        'Nettoyage occasionnel sans inspection visuelle des jeux ou fuites.',
        'Premiers gestes lancés mais sans standard illustré ni boucle d’étiquettes.',
        'Routines autonomes de nettoyage-inspection et graissage tenues par équipe.',
        'Opérateurs engagés détectant les signaux faibles avant toute panne.',
      ]
    ),
  },
  {
    id: 14,
    axisId: '03',
    code: 'Q14',
    horizon: '30-90',
    title: {
      pt: 'Equilíbrio entre manutenção preventiva planeada e manutenção reativa (curativa)',
      fr: 'Part du préventif planifié face au curatif d’urgence',
    },
    actionHint: {
      pt: 'Classificar máquinas ABC e proteger janelas semanais intocáveis de preventiva nos gargalos.',
      fr: 'Hiérarchiser les actifs ABC et sanctuariser des créneaux préventifs sur les goulots.',
    },
    tools: ['TPM', 'PDCA'],
    options: mkOptions(
      [
        'Mais de 80% do tempo técnico gasto a apagar fogos em avarias imprevistas.',
        'Preventiva adiada sistematicamente por urgências de produção.',
        'Plano preventivo existente mas baseado apenas em calendário genérico.',
        'Mais de 70% de intervenções planeadas respeitando janelas acordadas.',
        'Manutenção condicional/preditiva nos ativos A com disponibilidade >95%.',
      ],
      [
        'Plus de 80 % de la charge maintenance absorbée par des dépannages urgents.',
        'Préventif systématiquement reporté sous pression de la production.',
        'Gammes calendaires standard parfois inadaptées à l’usage réel.',
        'Plus de 70 % d’heures planifiées tenues en coordination usine.',
        'Surveillance conditionnelle/prédictive sur les actifs critiques (>95 % dispo).',
      ]
    ),
  },
  {
    id: 15,
    axisId: '03',
    code: 'Q15',
    horizon: '90+',
    title: {
      pt: 'Gestão de peças de reserva críticas e redução do tempo médio de reparação (MTTR)',
      fr: 'Disponibilité pièces critiques et maîtrise du temps de réparation (MTTR)',
    },
    actionHint: {
      pt: 'Criar kits de desgaste rápido junto às máquinas críticas e organizar armazém técnico 5S.',
      fr: 'Constituer des kits de pièces d’usure en bord de machine et structurer le magasin technique.',
    },
    tools: ['TPM', '5S'],
    options: mkOptions(
      [
        'Falta de peças paralisa linhas durante dias; armazém técnico desorganizado.',
        'Compras de emergência por transporte expresso quase todas as semanas.',
        'Stock de peças existe mas sem min/max nem ligação à criticidade.',
        'Peças críticas identificadas com reposição automática e MTTR medido.',
        'MTTR curto e estável com kits preparados junto às máquinas gargalo.',
      ],
      [
        'Attente de pièces immobilisant des lignes plusieurs jours ; magasin en vrac.',
        'Commandes express fréquentes faute d’anticipation des pièces d’usure.',
        'Stock présent mais sans seuils mini/maxi liés à la criticité machine.',
        'Pièces critiques sous seuil sécurisé avec suivi mensuel MTBF/MTTR.',
        'MTTR maîtrisé grâce aux kits prêts à poser près des équipements goulots.',
      ]
    ),
  },

  // AXE 04: Qualidade & Causa Raiz (Q16..Q20)
  {
    id: 16,
    axisId: '04',
    code: 'Q16',
    horizon: '0-30',
    title: {
      pt: 'Deteção na fonte vs triagem tardia no fim da linha',
      fr: 'Qualité à la source vs tri tardif en fin de ligne',
    },
    actionHint: {
      pt: 'Parar a transferência de peças defeituosas entre postos e instituir autocontrolo na fonte.',
      fr: 'Instaurer l’autocontrôle à la source et stopper le transfert de défauts vers l’aval.',
    },
    tools: ['Poka-Yoke', 'Standard Work'],
    options: mkOptions(
      [
        'Defeitos descobertos apenas pelo cliente ou no embalamento final.',
        'Equipas dedicadas de triagem permanente para «salvar» lotes.',
        'Controlos por amostragem existem mas reagem tarde ao desvio.',
        'Autocontrolo integrado no posto com critérios visuais passa/não passa.',
        'Zero defeito transmitido a jusante; paragem imediata à primeira anomalia.',
      ],
      [
        'Défauts découverts principalement en contrôle final ou chez le client.',
        'Équipes dédiées de retouche ou de tri massif quasi permanentes.',
        'Contrôles en cours par échantillonnage réagissant tardivement.',
        'Autocontrôle au poste appuyé par défauts étalons visuels.',
        'Zéro défaut transmis en aval ; arrêt et alerte dès le 1er écart.',
      ]
    ),
  },
  {
    id: 17,
    axisId: '04',
    code: 'Q17',
    horizon: '30-90',
    title: {
      pt: 'Uso de dispositivos anti-erro (Poka-Yoke) contra erros humanos repetitivos',
      fr: 'Déploiement de détrompeurs anti-erreur (Poka-Yoke)',
    },
    actionHint: {
      pt: 'Instalar travas mecânicas ou sensores simples nas 3 principais falhas humanas históricas.',
      fr: 'Installer des butées physiques ou capteurs sur les 3 principales erreurs opératoires.',
    },
    tools: ['Poka-Yoke', 'A3'],
    options: mkOptions(
      [
        'Respostas recorrentes limitadas a «ter mais atenção» ou repreender operador.',
        'Check-lists manuais assinadas que não impedem o erro físico.',
        'Alguns sensores instalados apenas em linhas recentes.',
        'Poka-Yoke implementados nos riscos críticos de inversão ou omissão.',
        'Conceção de postos à prova de erro testada regularmente com peça padrão.',
      ],
      [
        'Actions limitées au rappel à l’ordre (« faire plus attention »).',
        'Auto-déclarations papier n’empêchant pas physiquement l’erreur.',
        'Quelques capteurs présents uniquement sur les machines récentes.',
        'Détrompeurs mécaniques ou capteurs actifs sur les opérations sensibles.',
        'Systèmes anti-erreur testés à chaque prise de poste avec pièce rouge.',
      ]
    ),
  },
  {
    id: 18,
    axisId: '04',
    code: 'Q18',
    horizon: '0-30',
    title: {
      pt: 'Profundidade da análise de causa raiz (5 Porquês / Ishikawa / A3)',
      fr: 'Rigueur d’analyse de cause racine (5 Pourquoi / Ishikawa / A3)',
    },
    actionHint: {
      pt: 'Obrigar à realização de 5 Porquês no Gemba para qualquer desvio repetido mais de 2 vezes.',
      fr: 'Exiger un 5 Pourquoi factuel sur le Gemba dès qu’un incident se répète.',
    },
    tools: ['5 Pourquoi', 'Ishikawa', 'A3'],
    options: mkOptions(
      [
        'Aplica-se apenas «pensos rápidos» para voltar a produzir sem investigar.',
        'Reuniões longas à procura de culpados sem validação no posto.',
        '5 Porquês utilizados pontualmente em reclamações de grandes clientes.',
        'Análises 5M/5 Porquês conduzidas sistematicamente no terreno em desvios.',
        'Cultura científica de resolução A3 impedindo reincidências crónicas.',
      ],
      [
        'Pansements rapides pour redémarrer sans jamais traiter la cause profonde.',
        'Réunions de recherche de coupable sans observation terrain.',
        'Analyse formelle réservée aux réclamations clients majeures.',
        '5 Pourquoi et 5M pratiqués couramment sur le Gemba avec les opérateurs.',
        'Culture de résolution A3 éradiquant durablement les causes racines.',
      ]
    ),
  },
  {
    id: 19,
    axisId: '04',
    code: 'Q19',
    horizon: '30-90',
    title: {
      pt: 'Visibilidade real do Custo da Não-Qualidade (CNQ: refugo, retrabalho, devoluções)',
      fr: 'Chiffrage et pilotage du Coût de Non-Qualité (CNQ)',
    },
    actionHint: {
      pt: 'Quantificar mensalmente refugo, retrabalho oculto e horas de triagem em % da faturação.',
      fr: 'Valoriser chaque mois rebuts, retouches cachées et tris en % du chiffre d’affaires.',
    },
    tools: ['A3', 'PDCA'],
    options: mkOptions(
      [
        'Refugo e retrabalho não são medidos nem valorizados financeiramente.',
        'Apenas devoluções de clientes são contabilizadas.',
        'Taxa de refugo medida em % mas horas de retrabalho ficam escondidas.',
        'CNQ completo valorizado em € e revisto mensalmente com Finanças.',
        'CNQ abaixo de 1% da faturação com tendência decrescente contínua.',
      ],
      [
        'Rebuts et retouches non mesurés ni valorisés financièrement.',
        'Seuls les retours clients ou avoirs commerciaux sont suivis.',
        'Rebuts mesurés mais heures de retouche masquées dans la main-d’œuvre.',
        'CNQ complet chiffré en euros et suivi chaque mois avec la finance.',
        'CNQ maîtrisé sous 1 % du CA avec plan d’élimination continu.',
      ]
    ),
  },
  {
    id: 20,
    axisId: '04',
    code: 'Q20',
    horizon: '90+',
    title: {
      pt: 'Prevenção a montante (AMDEC processo) em novos produtos ou mudanças',
      fr: 'Prévention amont (AMDEC procédé) lors des lancements',
    },
    actionHint: {
      pt: 'Exigir AMDEC curta e validação de capacidade antes de aceitar novas referências em produção.',
      fr: 'Systématiser une AMDEC procédé courte avant toute mise en série.',
    },
    tools: ['Poka-Yoke', 'PDCA'],
    options: mkOptions(
      [
        'Novos produtos arrancam em produção gerando crises imediatas de qualidade.',
        'Problemas descobertos durante a primeira encomenda urgente de cliente.',
        'Listas de verificação existem mas são preenchidas após o arranque.',
        'AMDEC processo realizada antes de mudanças técnicas ou novas linhas.',
        'Arranques verticais conformes à primeira peça com risco residual controlado.',
      ],
      [
        'Nouveaux produits lancés directement en atelier dans l’urgence.',
        'Défauts de conception ou d’outillage découverts sur la 1re commande client.',
        'Revues d’industrialisation formelles mais réalisées trop tard.',
        'AMDEC procédé menée systématiquement avant mise en série.',
        'Démarrages industriels maîtrisés du premier coup sans dérive qualité.',
      ]
    ),
  },

  // AXE 05: Liderança & AIC (Q21..Q25)
  {
    id: 21,
    axisId: '05',
    code: 'Q21',
    horizon: '0-30',
    title: {
      pt: 'Rituais diários curtos (AIC) e quadros visuais SQCDP junto às linhas',
      fr: 'Rituels quotidiens courts (AIC) devant tableaux visuels SQCDP',
    },
    actionHint: {
      pt: 'Instalar quadros SQCDP simples junto às linhas com ritual diário rigoroso de 10 minutos.',
      fr: 'Installer un tableau SQCDP par équipe avec rituel debout quotidien de 10 minutes.',
    },
    tools: ['AIC', 'Gemba Walk'],
    options: mkOptions(
      [
        'Sem reuniões diárias; problemas só são conhecidos dias ou semanas depois.',
        'Reuniões longas em sala fechada com relatórios retrospetivos.',
        'Quadros existem na oficina mas ficam desatualizados ou sem animação.',
        'AIC1 (equipa) e AIC2 (fábrica) diários com ações atribuídas e datadas.',
        'Rituais vivos de 10 min geridos pelas equipas com resolução rápida de desvios.',
      ],
      [
        'Aucun point quotidien ; les dérives remontent avec plusieurs jours de retard.',
        'Longues réunions assises en salle commentant des tableurs passés.',
        'Tableaux présents dans l’atelier mais figés ou peu utilisés.',
        'AIC1 (équipe) et AIC2 (usine) quotidiens générant des actions datées.',
        'Rituels dynamiques appropriés par les équipes résolvant les écarts sous 24 h.',
      ]
    ),
  },
  {
    id: 22,
    axisId: '05',
    code: 'Q22',
    horizon: '0-30',
    title: {
      pt: 'Tempo real das chefias no terreno (Supervisão Ativa vs Trabalho Administrativo)',
      fr: 'Temps terrain réel des managers (Supervision Active vs Bureau)',
    },
    actionHint: {
      pt: 'Libertar chefes de equipa de relatórios redundantes para atingir >60% de presença no Gemba.',
      fr: 'Supprimer les saisies superflues des chefs d’équipe pour dépasser 60 % de temps terrain.',
    },
    tools: ['Gemba Walk', 'AIC'],
    options: mkOptions(
      [
        'Supervisores passam >75% do turno no PC em ficheiros Excel e emails.',
        'Idas à oficina apenas quando ocorre acidente ou paragem grave.',
        'Presença irregular dependente do perfil individual de cada chefe.',
        'Rondas estruturadas e acompanhamento horário definidos na agenda.',
        'Supervisão ativa diária (>65% no posto) apoiando e formando operadores.',
      ],
      [
        'Chefs d’équipe bloqués >75 % du temps au bureau sur Excel et mails.',
        'Présence atelier limitée aux crises majeures ou visites direction.',
        'Tournées irrégulières selon le tempérament de chaque encadrant.',
        'Tournées terrain structurées et points horaires inscrits au standard.',
        'Supervision active quotidienne (>65 % sur le Gemba) en soutien aux équipes.',
      ]
    ),
  },
  {
    id: 23,
    axisId: '05',
    code: 'Q23',
    horizon: '30-90',
    title: {
      pt: 'Polivalência operacional e Matriz ILUO atualizada nos postos críticos',
      fr: 'Polyvalence opérationnelle et Matrice ILUO sur postes critiques',
    },
    actionHint: {
      pt: 'Construir matriz ILUO visual na célula e assegurar mínimo de 3 autónomos por posto crítico.',
      fr: 'Déployer la matrice ILUO visuelle et former au moins 3 autonomes par poste clé.',
    },
    tools: ['ILUO', 'Standard Work'],
    options: mkOptions(
      [
        'Dependência total de 1 pessoa em postos-chave; férias ou baixas param a linha.',
        'Lista de competências antiga nos RH sem uso no planeamento diário.',
        'Matriz existe mas lacunas de formação não têm plano de fecho.',
        'Matriz ILUO visível no posto com treino cruzado semanal.',
        'Mínimo 3 operadores nível U/O por posto crítico garantindo total flexibilidade.',
      ],
      [
        'Dépendance à un seul expert sur postes clés ; toute absence bloque la ligne.',
        'Fiches RH théoriques inutilisées pour l’affectation quotidienne.',
        'Matrice affichée mais sans heures dédiées au compagnonnage.',
        'Matrice ILUO vivante avec binômages planifiés chaque semaine.',
        'Au moins 3 niveaux U/O par poste critique assurant agilité totale.',
      ]
    ),
  },
  {
    id: 24,
    axisId: '05',
    code: 'Q24',
    horizon: '30-90',
    title: {
      pt: 'Participação dos operadores na melhoria contínua e fecho de irritantes (Kaizen)',
      fr: 'Implication des opérateurs dans l’amélioration continue (Kaizen)',
    },
    actionHint: {
      pt: 'Implementar quadro simples «Ideias & Irritantes» resolvendo 80% das propostas em <7 dias.',
      fr: 'Créer un tableau simple d’irritants terrain avec résolution sous 7 jours.',
    },
    tools: ['PDCA', 'Gemba Walk'],
    options: mkOptions(
      [
        'Operadores não são ouvidos; «caixa de sugestões» abandonada há anos.',
        'Ideias recolhidas mas sem resposta nem execução durante meses.',
        'Equipas participam apenas quando convidadas para projetos pontuais.',
        'Cartões de melhoria tratados semanalmente com retorno visível no quadro.',
        'Cultura Kaizen ativa com múltiplas melhorias simples implementadas por mês.',
      ],
      [
        'Opérateurs jamais consultés ; boîte à idées rouillée ou abandonnée.',
        'Propositions collectées sans aucun retour ni mise en œuvre.',
        'Participation limitée à quelques chantiers ponctuels animés d’en haut.',
        'Irritants terrain traités chaque semaine avec retour visuel au tableau.',
        'Dynamique Kaizen permanente générée directement par les équipes.',
      ]
    ),
  },
  {
    id: 25,
    axisId: '05',
    code: 'Q25',
    horizon: '90+',
    title: {
      pt: 'Alinhamento de objetivos entre Direção, Produção, Qualidade e Manutenção',
      fr: 'Alignement des objectifs entre Direction, Production, Qualité et Maintenance',
    },
    actionHint: {
      pt: 'Desdobrar objetivos trimestrais comuns SQCDP ligando todas as áreas aos mesmos 3 KPIs.',
      fr: 'Cascader 3 objectifs transverses SQCDP partagés entre services sans silos.',
    },
    tools: ['AIC', 'S&OP'],
    options: mkOptions(
      [
        'Departamentos em guerra de culpa: Produção culpa Manutenção, Compras culpa Vendas.',
        'Objetivos contraditórios (ex.: bónus por volume vs bónus por redução de stock).',
        'Metas anuais comunicadas uma vez por ano sem ligação diária.',
        'Indicadores SQCDP partilhados e revistos em conjunto semanalmente.',
        'Alinhamento total da administração ao operador sobre prioridades trimestrais.',
      ],
      [
        'Guerre des silos : Production contre Maintenance, Commerce contre Usine.',
        'Primes et objectifs contradictoires (volume brut vs baisse des stocks).',
        'Objectifs annuels descendant tardivement sans traduction terrain.',
        'Indicateurs SQCDP communs pilotés ensemble chaque semaine.',
        'Alignement vertical complet du CODIR à l’opérateur sur 3 priorités nettes.',
      ]
    ),
  },

  // AXE 06: Supply & P&L (Q26..Q30)
  {
    id: 26,
    axisId: '06',
    code: 'Q26',
    horizon: '0-30',
    title: {
      pt: 'Fiabilidade de entregas ao cliente medida em OTIF estrito (No Prazo e Completo)',
      fr: 'Fiabilité des livraisons mesurée en OTIF strict (À l’heure & Complet)',
    },
    actionHint: {
      pt: 'Medir OTIF sem maquilhagem e atacar em Pareto as 5 primeiras causas de atraso ou rutura.',
      fr: 'Mesurer l’OTIF sans tolérance et traiter en Pareto les 5 premières causes de retard.',
    },
    tools: ['S&OP', 'VSM'],
    options: mkOptions(
      [
        'OTIF desconhecido; reclamações diárias de clientes por atrasos.',
        'Entregas parciais contadas como conformes para esconder ruturas.',
        'Taxa de serviço entre 80% e 90% sustentada à base de fretes urgentes caros.',
        'OTIF acima de 94% com análise semanal das causas de falha.',
        'OTIF sustentado acima de 97,5% com transporte otimizado.',
      ],
      [
        'OTIF non mesuré ; gestion permanente des relances clients mécontents.',
        'Livraisons partielles comptabilisées conformes pour masquer les manquants.',
        'Taux de service entre 80 % et 90 % obtenu au prix de transports express.',
        'OTIF supérieur à 94 % avec analyse Pareto hebdomadaire des écarts.',
        'OTIF durablement au-dessus de 97,5 % sans surcoût logistique.',
      ]
    ),
  },
  {
    id: 27,
    axisId: '06',
    code: 'Q27',
    horizon: '0-30',
    title: {
      pt: 'Controlo de inventários, fiabilidade do stock ERP e eliminação de stock morto',
      fr: 'Fiabilité des stocks informatiques et purge des stocks dormants',
    },
    actionHint: {
      pt: 'Lançar inventários rotativos diários nos itens Classe A e plano de escoamento do stock >12 meses.',
      fr: 'Instaurer des inventaires tournants quotidiens sur la classe A et purger l’obsolète.',
    },
    tools: ['Kanban', '5S'],
    options: mkOptions(
      [
        'Stock fantasma crónico; sistema diz que há stock mas prateleira está vazia.',
        'Apenas inventário geral anual paralisando a empresa com grandes desvios.',
        'Fiabilidade entre 85% e 93% com excesso de referências obsoletas.',
        'Inventários rotativos ativos com fiabilidade >98% e segmentação ABC.',
        'Fiabilidade >99,5% e rotação otimizada libertando caixa continuamente.',
      ],
      [
        'Stocks fantômes permanents bloquant la fabrication ou l’expédition.',
        'Inventaire annuel bloquant révélant d’importants écarts comptables.',
        'Fiabilité entre 85 % et 93 % et accumulation de références dormantes.',
        'Inventaires tournants actifs (>98 % de fiabilité) et suivi ABC.',
        'Fiabilité >99,5 % et rotation optimisée libérant du cash durablement.',
      ]
    ),
  },
  {
    id: 28,
    axisId: '06',
    code: 'Q28',
    horizon: '30-90',
    title: {
      pt: 'Dimensionamento científico de stocks (ABC-XYZ) em vez de regras empíricas',
      fr: 'Paramétrage scientifique des stocks (ABC-XYZ) vs règles empiriques',
    },
    actionHint: {
      pt: 'Recalcular stocks de segurança por fórmula estatística e passar artigos CZ para encomenda.',
      fr: 'Recalculer les stocks de sécurité statistiquement et basculer les articles CZ en MTO.',
    },
    tools: ['Kanban', 'S&OP'],
    options: mkOptions(
      [
        'Parâmetros ERP fixos há anos («30 dias para tudo por via das dúvidas»).',
        'Rutura simultânea nos artigos motores e excesso nos artigos lentos.',
        'Classificação ABC existe mas sem análise de variabilidade XYZ.',
        'Política diferenciada ABC-XYZ ajustada trimestralmente no ERP.',
        'Capital em stock otimizado ao mínimo seguro mantendo OTIF >97%.',
      ],
      [
        'Paramétrage figé depuis des années (« 1 mois de stock partout par sécurité »).',
        'Ruptures récurrentes sur les best-sellers et surstock massif sur le lent.',
        'Segmentation ABC simple sans prise en compte de la volatilité XYZ.',
        'Politique différenciée ABC-XYZ révisée chaque trimestre dans l’ERP.',
        'Stock optimisé mathématiquement protégeant l’OTIF sans immobiliser de cash.',
      ]
    ),
  },
  {
    id: 29,
    axisId: '06',
    code: 'Q29',
    horizon: '30-90',
    title: {
      pt: 'Maturação S&OP (Vendas–Operações–Finanças) e fiabilidade dos prazos fornecedores',
      fr: 'Rituel S&OP (Ventes–Opérations–Finance) et performance fournisseurs',
    },
    actionHint: {
      pt: 'Instalar ciclo mensal S&OP ligando previsões comerciais à capacidade e compras críticas.',
      fr: 'Mettre en place un rituel mensuel S&OP reliant prévisions, capacités et achats.',
    },
    tools: ['S&OP', 'Heijunka'],
    options: mkOptions(
      [
        'Comercial e Fábrica trabalham em universos separados; picos surpresa semanais.',
        'Planeamento de curto prazo reativo apenas com carteira já atrasada.',
        'Reuniões pontuais sem validação financeira nem compromisso de carga.',
        'Ciclo mensal S&OP formalizado com horizonte 6-12 meses e SLA fornecedores.',
        'S&OP maduro equilibrando procura, capacidade, TCO e plano EBITDA.',
      ],
      [
        'Commerce et Usine totalement déconnectés ; à-coups hebdomadaires subis.',
        'Ordonnancement réactif gérant uniquement le retard immédiat.',
        'Points mensuels informels sans arbitrage capacité ni bouclage financier.',
        'Processus S&OP mensuel structuré à 6-12 mois et fournisseurs suivis.',
        'S&OP mature alignant ventes, capacités, achats TCO et trajectoire EBITDA.',
      ]
    ),
  },
  {
    id: 30,
    axisId: '06',
    code: 'Q30',
    horizon: '90+',
    title: {
      pt: 'Tradução sistemática dos ganhos Lean em EBITDA, Margem e Tesouraria (BFR)',
      fr: 'Traduction chiffrée des chantiers Lean en EBITDA et Trésorerie (BFR)',
    },
    actionHint: {
      pt: 'Associar Controlo de Gestão desde o Dia 1 de cada projeto para validar impacto em P&L.',
      fr: 'Associer le Contrôle de Gestion dès le lancement pour valider l’impact P&L et cash.',
    },
    tools: ['A3', 'TRS / OEE', 'S&OP'],
    options: mkOptions(
      [
        'Melhorias nunca são valorizadas financeiramente; direção duvida do ROI.',
        'Poupanças teóricas em PowerPoint que não aparecem nas contas anuais.',
        'Ganhos calculados em horas ganhas mas sem redução real de custo ou mais vendas.',
        'Cada projeto tem ponte financeira validada pelo CFO antes e após execução.',
        'Transformação Lean conduzida como alavanca direta de EBITDA e Cash-Flow.',
      ],
      [
        'Gains jamais chiffrés financièrement ; la direction doute du ROI réel.',
        'Économies théoriques de présentation introuvables dans les comptes.',
        'Heures économisées sur papier sans baisse de coûts ni ventes additionnelles.',
        'Chaque chantier possède son chiffrage P&L validé avec la finance.',
        'Excellence opérationnelle pilotée comme moteur direct d’EBITDA et de cash.',
      ]
    ),
  },
];

export const SAMPLE_ANSWERS_30: Record<number, 1 | 2 | 3 | 4 | 5> = {
  1: 2, 2: 2, 3: 1, 4: 3, 5: 2,
  6: 2, 7: 2, 8: 1, 9: 2, 10: 2,
  11: 2, 12: 1, 13: 2, 14: 2, 15: 3,
  16: 2, 17: 2, 18: 3, 19: 2, 20: 2,
  21: 2, 22: 2, 23: 1, 24: 2, 25: 3,
  26: 2, 27: 2, 28: 1, 29: 2, 30: 2,
};

export function getDefaultEvolution6History(): Maturity6Snapshot[] {
  return [
    {
      id: 'demo-j0',
      date: '2026-01-10',
      labelPt: 'J0 · Diagnóstico Inicial',
      labelFr: 'J0 · Audit Initial',
      axisScores: [2.0, 1.8, 2.0, 2.2, 2.0, 1.8],
    },
    {
      id: 'demo-j45',
      date: '2026-02-24',
      labelPt: 'J+45 · Pós-5S, AIC & SMED',
      labelFr: 'J+45 · Post-5S, AIC & SMED',
      axisScores: [3.2, 2.9, 2.8, 3.0, 3.1, 2.7],
    },
    {
      id: 'demo-j90',
      date: '2026-04-10',
      labelPt: 'J+90 · Autonomia & Impacto P&L',
      labelFr: 'J+90 · Autonomie & Impact P&L',
      axisScores: [3.9, 3.6, 3.7, 3.8, 3.9, 3.5],
    },
  ];
}
