import { Language } from '../types';

export type FicheCategory = 'lean' | 'mgmt' | 'prod' | 'supply' | 'achats' | 'strat';

export interface FicheResource {
  book: string;
  author: string;
  note: string;
}

export interface FicheTerrain {
  id: number;
  cat: FicheCategory;
  catName: string;
  title: string;
  definition: string;
  functioning: string[];
  example: string;
  benefits: string[];
  resources?: FicheResource[];
}

export const ficheCategoryOrder: FicheCategory[] = [
  'lean',
  'mgmt',
  'prod',
  'supply',
  'achats',
  'strat',
];

export const ficheCategoryMeta: Record<
  FicheCategory,
  { label: Record<Language, string>; accent: string; dot: string }
> = {
  lean: {
    label: {
      pt: 'Lean, Qualidade & Resolução (17)',
      fr: 'Lean, Qualité & Résolution (17)',
    },
    accent: '#D75700',
    dot: '#D75700',
  },
  mgmt: {
    label: {
      pt: 'Gestão Operacional & Terreno (15)',
      fr: 'Management Opérationnel (15)',
    },
    accent: '#1E2229',
    dot: '#F97300',
  },
  prod: {
    label: {
      pt: 'Produção, Manutenção & OEE (11)',
      fr: 'Production, Maintenance & TRS (11)',
    },
    accent: '#A64100',
    dot: '#D75700',
  },
  supply: {
    label: {
      pt: 'Supply Chain, Stocks & Armazém (19)',
      fr: 'Supply Chain, Stocks & Entrepôt (19)',
    },
    accent: '#424B5A',
    dot: '#F97300',
  },
  achats: {
    label: {
      pt: 'Compras, Sourcing & TCO (7)',
      fr: 'Achats, Sourcing & TCO (7)',
    },
    accent: '#D75700',
    dot: '#FFFFFF',
  },
  strat: {
    label: {
      pt: 'Estratégia, S&OP & Finanças (4)',
      fr: 'Stratégie, S&OP & Finance (4)',
    },
    accent: '#424B5A',
    dot: '#D75700',
  },
};

const CAT_NAMES: Record<Language, Record<FicheCategory, string>> = {
  pt: {
    lean: 'Lean & Qualidade',
    mgmt: 'Gestão & Terreno',
    prod: 'Produção & Manutenção',
    supply: 'Supply Chain & Stocks',
    achats: 'Compras & TCO',
    strat: 'Estratégia & S&OP',
  },
  fr: {
    lean: 'Lean & Qualité',
    mgmt: 'Management & Terrain',
    prod: 'Production & Maintenance',
    supply: 'Supply Chain & Stocks',
    achats: 'Achats & TCO',
    strat: 'Stratégie & S&OP',
  },
};

interface BilingualText {
  title: string;
  definition: string;
  functioning: string[];
  example: string;
  benefits: string[];
  resources?: FicheResource[];
}

interface RawFicheEntry {
  id: number;
  cat: FicheCategory;
  pt: BilingualText;
  fr: BilingualText;
}

const RAW_FICHES: RawFicheEntry[] = [
  {
    id: 1,
    cat: 'lean',
    pt: {
      title: 'Kaizen (Melhoria Contínua)',
      definition:
        'Filosofia e método de melhoria contínua diária conduzida com as equipas de terreno através de ciclos curtos, mensuráveis e sem grandes investimentos de capital.',
      functioning: [
        'Observar o posto real no Gemba com os operadores.',
        'Identificar uma irritação, perda ou risco de qualidade concreto.',
        'Testar uma contramedida simples em 24 a 72 horas.',
        'Padronizar a nova prática e medir o ganho após 2 semanas.',
      ],
      example:
        'Oficina de embalamento: aproximação das caixas de cartão a 40 cm do operador e eliminação de 12 deslocações por hora (+14% de produtividade sem CAPEX).',
      benefits: [
        'Envolvimento direto dos operadores',
        'Ganhos rápidos sem investimento pesado',
        'Redução contínua de micro-paragens',
        'Cultura de disciplina no terreno',
      ],
      resources: [
        {
          book: 'Kaizen: The Key to Japan’s Competitive Success',
          author: 'Masaaki Imai',
          note: 'Obra fundadora sobre melhoria contínua e gestão orientada a processos no Gemba.',
        },
      ],
    },
    fr: {
      title: 'Kaizen (Amélioration Continue)',
      definition:
        'Démarche d’amélioration continue quotidienne menée avec les équipes terrain par boucles courtes, mesurables et sans Capex lourd.',
      functioning: [
        'Observer le poste réel sur le Gemba avec les opérateurs.',
        'Cibler un irritant concret, une perte de temps ou un risque défaut.',
        'Déployer une contre-mesure simple en 24 à 72 heures.',
        'Standardiser la pratique validée et auditer la tenue à J+14.',
      ],
      example:
        'Ligne de conditionnement : rapprochement des cartons à 40 cm du poste, supprimant 12 pas par cycle et générant +14 % de cadence sans investissement.',
      benefits: [
        'Engagement direct des équipes terrain',
        'Gains rapides sans Capex',
        'Suppression des micro-pertes répétitives',
        'Ancrage durable des standards',
      ],
      resources: [
        {
          book: 'Kaizen: The Key to Japan’s Competitive Success',
          author: 'Masaaki Imai',
          note: 'Ouvrage fondateur sur le Kaizen de terrain et le pilotage par les processus.',
        },
      ],
    },
  },
  {
    id: 2,
    cat: 'lean',
    pt: {
      title: '5S — Ordem, Rigor & Segurança Visual',
      definition:
        'Método estruturado em 5 etapas (Seiri, Seiton, Seiso, Seiketsu, Shitsuke) para tornar qualquer desvio imediatamente visível em menos de 3 segundos.',
      functioning: [
        'Seiri (Triagem): remover do posto tudo o que não é necessário à produção atual.',
        'Seiton (Arrumação): um lugar identificado para cada ferramenta, no ponto de uso.',
        'Seiso (Limpeza-Inspeção): limpar para detetar fugas, folgas e desgaste precoce.',
        'Seiketsu & Shitsuke: regras visuais claras e auditoria semanal de 5 minutos.',
      ],
      example:
        'Célula de maquinagem: quadros sombra e marcação no solo reduzem o tempo de procura de ferramentas de 18 min para 1,5 min por turno.',
      benefits: [
        'Zero tempo perdido à procura de ferramentas',
        'Redução de acidentes e quase-acidentes',
        'Deteção imediata de fugas e anomalias',
        'Base indispensável para TPM e SMED',
      ],
      resources: [
        {
          book: '5 Pillars of the Visual Workplace',
          author: 'Hiroyuki Hirano',
          note: 'Referência técnica para a implementação operacional do 5S na indústria.',
        },
      ],
    },
    fr: {
      title: '5S — Organisation, Rigueur & Management Visuel',
      definition:
        'Méthode structurée en 5 étapes (Seiri, Seiton, Seiso, Seiketsu, Shitsuke) pour rendre toute dérive immédiatement visible en moins de 3 secondes.',
      functioning: [
        'Seiri (Trier) : évacuer du poste tout objet inutile à la fabrication en cours.',
        'Seiton (Ranger) : une place identifiée pour chaque outil au point d’utilisation.',
        'Seiso (Nettoyer-Inspecter) : nettoyer pour révéler fuites, jeux mécaniques et usures.',
        'Seiketsu & Shitsuke : standards visuels partagés et audit terrain de 5 min/semaine.',
      ],
      example:
        'Atelier d’usinage : panneaux d’ombres et marquage au sol réduisant la recherche d’outillage de 18 min à 1,5 min par équipe.',
      benefits: [
        'Suppression des recherches d’outils',
        'Baisse immédiate des risques sécurité',
        'Détection précoce des dérives machine',
        'Socle obligatoire du SMED et de la TPM',
      ],
      resources: [
        {
          book: '5 Pillars of the Visual Workplace',
          author: 'Hiroyuki Hirano',
          note: 'Référence pratique de mise en œuvre du 5S et de l’usine visuelle.',
        },
      ],
    },
  },
  {
    id: 3,
    cat: 'lean',
    pt: {
      title: 'VSM — Value Stream Mapping & Lead Time',
      definition:
        'Cartografia ponta-a-ponta do fluxo físico e do fluxo de informação, desde a receção de matéria-prima até à expedição ao cliente.',
      functioning: [
        'Percorrer fisicamente o fluxo ao contrário, da expedição até à receção.',
        'Medir tempos de ciclo, inventários intermédios (WIP) e taxas de defeito por etapa.',
        'Separar tempo de valor acrescentado real do tempo de espera em stock.',
        'Desenhar o VSM futuro com fluxos puxados, redução de lotes e plano de 90 dias.',
      ],
      example:
        'Fábrica metalomecânica: 22 dias de Lead Time total para apenas 48 minutos de transformação real. A redução de WIP baixou o prazo para 6 dias.',
      benefits: [
        'Visão clara dos gargalos e stocks ocultos',
        'Redução drástica do Lead Time cliente',
        'Libertação de tesouraria imobilizada em WIP',
        'Alinhamento entre Comercial, Planeamento e Fábrica',
      ],
      resources: [
        {
          book: 'Learning to See',
          author: 'Mike Rother & John Shook',
          note: 'Guia clássico para mapear o estado atual e projetar o fluxo de valor futuro.',
        },
      ],
    },
    fr: {
      title: 'VSM — Cartographie des Flux & Temps de Traversée',
      definition:
        'Cartographie de bout en bout du flux physique et du flux d’information, de la réception matière jusqu’à l’expédition client.',
      functioning: [
        'Parcourir physiquement le flux à contre-courant sur le terrain (Gemba).',
        'Relever temps de cycle, en-cours (WIP), changements de série et taux de rebut.',
        'Distinguer le temps de valeur ajoutée réel du temps d’attente en stock.',
        'Construire la VSM cible et le plan de chantier à 90 jours.',
      ],
      example:
        'Site mécanique : 22 jours de Lead Time total pour 48 minutes de valeur ajoutée réelle. Le lissage et la réduction des en-cours ont ramené le délai à 6 jours.',
      benefits: [
        'Visualisation immédiate des goulots',
        'Compression du Lead Time client',
        'Libération du BFR bloqué en en-cours',
        'Feuille de route partagée direction-terrain',
      ],
      resources: [
        {
          book: 'Learning to See',
          author: 'Mike Rother & John Shook',
          note: 'Manuel de référence pour diagnostiquer et transformer une chaîne de valeur.',
        },
      ],
    },
  },
  {
    id: 4,
    cat: 'lean',
    pt: {
      title: 'SMED — Troca Rápida de Série',
      definition:
        'Metodologia de redução sistemática do tempo de mudança de formato ou referência para permitir lotes mais pequenos sem perder capacidade.',
      functioning: [
        'Filmar a troca atual do último produto conforme até ao primeiro produto conforme.',
        'Separar operações internas (máquina parada) de operações externas (em marcha).',
        'Converter o máximo de operações internas em externas antes da paragem.',
        'Padronizar apertos rápidos, batentes calibrados e eliminar afinações por tentativa.',
      ],
      example:
        'Linha de enchimento: tempo de troca reduzido de 58 min para 14 min (-76%), libertando +280 horas produtivas por ano por linha.',
      benefits: [
        'Ganho imediato de capacidade sem comprar máquinas',
        'Redução de lotes mínimos e stocks de produto acabado',
        'Arranques conformes à primeira peça',
        'Maior flexibilidade face a encomendas urgentes',
      ],
      resources: [
        {
          book: 'A Revolution in Manufacturing: The SMED System',
          author: 'Shigeo Shingo',
          note: 'Obra original de Shigeo Shingo com a metodologia completa passo a passo.',
        },
      ],
    },
    fr: {
      title: 'SMED — Changement Rapide de Série',
      definition:
        'Méthode systématique de réduction des temps de changement de format afin de produire en petits lots sans sacrifier la capacité machine.',
      functioning: [
        'Filmer le changement complet du dernier bon produit au premier bon produit.',
        'Séparer les tâches internes (machine arrêtée) des tâches externes (machine en marche).',
        'Externaliser en préparation amont tout ce qui ne nécessite pas l’arrêt.',
        'Standardiser brides rapides, butées indexées et supprimer les réglages par tâtonnement.',
      ],
      example:
        'Ligne de conditionnement : temps de changement abaissé de 58 min à 14 min (-76 %), libérant +280 heures utiles par an et par ligne.',
      benefits: [
        'Capacité supplémentaire sans Capex',
        'Réduction des tailles de lots et des stocks',
        'Démarrage bon du premier coup',
        'Agilité face aux urgences clients',
      ],
      resources: [
        {
          book: 'A Revolution in Manufacturing: The SMED System',
          author: 'Shigeo Shingo',
          note: 'Ouvrage fondateur de Shigeo Shingo détaillant la conversion interne/externe.',
        },
      ],
    },
  },
  {
    id: 5,
    cat: 'lean',
    pt: {
      title: 'DMAIC (Six Sigma)',
      definition:
        'Estrutura rigorosa em 5 fases (Define, Measure, Analyze, Improve, Control) para eliminar variabilidade crónica e defeitos complexos.',
      functioning: [
        'Define: enquadrar o problema, o impacto financeiro no P&L e o perímetro.',
        'Measure: validar a fiabilidade da medição (MSA/R&R) e recolher dados reais.',
        'Analyze: testar causas raiz estatísticas e validar a relação causa-efeito.',
        'Improve & Control: implementar solução robusta, cartas de controlo e plano de vigilância.',
      ],
      example:
        'Extrusão polimérica: redução da dispersão de espessura em 44%, poupando 115 k€/ano em sobreconsumo de matéria-prima.',
      benefits: [
        'Decisões baseadas em dados validados',
        'Eliminação de defeitos crónicos recorrentes',
        'Redução direta de refugo e retrabalho',
        'Controlo estatístico estável ao longo do tempo',
      ],
      resources: [
        {
          book: 'The Six Sigma Handbook',
          author: 'Thomas Pyzdek & Paul Keller',
          note: 'Referência completa sobre ferramentas estatísticas e condução de projetos DMAIC.',
        },
      ],
    },
    fr: {
      title: 'DMAIC (Six Sigma)',
      definition:
        'Démarche structurée en 5 phases (Define, Measure, Analyze, Improve, Control) destinée à réduire la variabilité et éradiquer les défauts chroniques.',
      functioning: [
        'Define : cadrer le périmètre, l’enjeu client et l’impact P&L chiffré.',
        'Measure : fiabiliser les instruments (R&R) et collecter la capabilité initiale.',
        'Analyze : identifier les facteurs critiques X expliquant la dérive Y.',
        'Improve & Control : déployer la solution optimisée et verrouiller par carte de contrôle.',
      ],
      example:
        'Extrusion plastique : réduction de 44 % de la dispersion d’épaisseur, économisant 115 k€/an de surconsommation matière.',
      benefits: [
        'Décisions fondées sur des faits mesurés',
        'Éradication des défauts chroniques',
        'Baisse des coûts de non-qualité',
        'Maîtrise statistique durable du procédé',
      ],
      resources: [
        {
          book: 'The Six Sigma Handbook',
          author: 'Thomas Pyzdek & Paul Keller',
          note: 'Ouvrage de référence pour le pilotage statistique et la conduite DMAIC.',
        },
      ],
    },
  },
  {
    id: 6,
    cat: 'lean',
    pt: {
      title: 'Takt Time — Ritmo do Cliente',
      definition:
        'Cadência teórica que marca o intervalo máximo disponível para produzir uma unidade em alinhamento estrito com a procura real do cliente.',
      functioning: [
        'Calcular o tempo líquido de abertura disponível por turno ou por dia (sem pausas).',
        'Dividir esse tempo líquido pela procura média diária real do cliente.',
        'Comparar o Takt Time com o Tempo de Ciclo de cada operador ou máquina.',
        'Reequilibrar os postos (Yamazumi) se o ciclo exceder o Takt Time.',
      ],
      example:
        '450 min disponíveis / 900 unidades procuradas por dia = Takt Time de 30 segundos por peça. Qualquer posto acima de 27 s exige balanceamento.',
      benefits: [
        'Alinhamento da fábrica à procura real',
        'Fim da sobreprodução e acumulação de stock',
        'Dimensionamento exato da mão de obra',
        'Deteção imediata de atrasos no turno',
      ],
      resources: [
        {
          book: 'Toyota Production System',
          author: 'Taiichi Ohno',
          note: 'Obra essencial onde Ohno explica o sincronismo entre procura e ritmo de fluxo.',
        },
      ],
    },
    fr: {
      title: 'Takt Time — Cadence Client',
      definition:
        'Rythme cible indiquant l’intervalle maximal autorisé pour produire une unité afin de satisfaire exactement la demande client.',
      functioning: [
        'Calculer le temps d’ouverture net disponible par équipe ou journée (hors pauses).',
        'Diviser ce temps disponible par la demande client journalière réelle.',
        'Comparer le Takt Time au temps de cycle observé sur chaque poste.',
        'Rééquilibrer les tâches (graphe Yamazumi) dès qu’un poste dépasse le Takt.',
      ],
      example:
        '450 min nettes / 900 pièces par jour = Takt Time de 30 secondes. Tout poste dépassant 27 s crée un goulot ou des heures supplémentaires.',
      benefits: [
        'Synchronisation flux / demande réelle',
        'Arrêt de la surproduction',
        'Dimensionnement juste des équipes',
        'Visibilité instantanée des écarts horaires',
      ],
      resources: [
        {
          book: 'Toyota Production System',
          author: 'Taiichi Ohno',
          note: 'Texte fondateur expliquant l’alignement du flux sur la cadence du marché.',
        },
      ],
    },
  },
  {
    id: 7,
    cat: 'lean',
    pt: {
      title: 'TRS / OEE — Rendimento Global de Equipamento',
      definition:
        'Indicador sintético que mede a percentagem de tempo em que um equipamento produz peças boas à cadência nominal (Disponibilidade × Desempenho × Qualidade).',
      functioning: [
        'Disponibilidade = Tempo de Funcionamento / Tempo Requerido (perdas por avarias e trocas).',
        'Desempenho = Produção Real / Produção Teórica no tempo de marcha (micro-paragens e sub-cadência).',
        'Qualidade = Peças Boas / Peças Produzidas (refugo e retrabalho).',
        'Multiplicar os 3 rácios e atacar em Pareto a maior das 6 grandes perdas.',
      ],
      example:
        'Disponibilidade 85% × Desempenho 80% × Qualidade 95% = OEE de 64,6%. Subir para 75% evita comprar uma nova linha de 1,2 M€.',
      benefits: [
        'Linguagem única entre Produção, Manutenção e Direção',
        'Revelação da capacidade oculta disponível',
        'Adiamento ou eliminação de investimentos em máquinas',
        'Priorização objetiva dos planos de ação',
      ],
      resources: [
        {
          book: 'OEE for Operators',
          author: 'Productivity Press Development Team',
          note: 'Manual direto para medir e atuar sobre as 6 perdas de equipamento.',
        },
      ],
    },
    fr: {
      title: 'TRS / OEE — Taux de Rendement Synthétique',
      definition:
        'Indicateur clé mesurant la part du temps requis réellement consacrée à produire des pièces conformes à cadence nominale (Disponibilité × Performance × Qualité).',
      functioning: [
        'Disponibilité = Temps de marche / Temps requis (pannes et changements de série).',
        'Performance = Production réelle / Production théorique (micro-arrêts et sous-cadences).',
        'Qualité = Pièces bonnes / Pièces produites (rebuts et retouches).',
        'Multiplier les 3 taux et traiter en Pareto la première cause de perte.',
      ],
      example:
        'Dispo 85 % × Perf 80 % × Qualité 95 % = TRS de 64,6 %. Passer à 75 % sur 2 lignes évite l’achat d’une 3e machine à 1,2 M€.',
      benefits: [
        'Référentiel chiffré commun Production / Maintenance',
        'Mise en évidence de la capacité cachée',
        'Évitement de Capex inutiles',
        'Priorisation factuelle des chantiers terrain',
      ],
      resources: [
        {
          book: 'OEE for Operators',
          author: 'Productivity Press Development Team',
          note: 'Guide pragmatique pour le calcul et l’analyse terrain du TRS.',
        },
      ],
    },
  },
  {
    id: 8,
    cat: 'lean',
    pt: {
      title: 'Poka-Yoke (Sistema Anti-Erro)',
      definition:
        'Dispositivo físico, geométrico ou lógico simples que impede o erro humano antes que se transforme num defeito expedido ao cliente.',
      functioning: [
        'Listar os erros de montagem, inversão ou esquecimento recorrentes no posto.',
        'Conceber uma trava física assimétrica, sensor ou gabarito de passagem obrigatória.',
        'Distinguir Poka-Yoke de bloqueio (impede prosseguir) de sinalização (alerta imediato).',
        'Testar semanalmente com uma peça defeituosa padrão (peça vermelha) para validar o sensor.',
      ],
      example:
        'Posto de montagem automóvel: pino assimétrico na fixação impede a montagem invertida do suporte; defeito passou de 1,8% para 0%.',
      benefits: [
        'Zero defeitos transmitidos ao posto seguinte',
        'Alívio da carga mental do operador',
        'Custo muito inferior a inspeções finais',
        'Qualidade garantida na fonte',
      ],
      resources: [
        {
          book: 'Zero Quality Control: Source Inspection and the Poka-Yoke System',
          author: 'Shigeo Shingo',
          note: 'Obra de referência sobre inspeção na fonte e dispositivos anti-erro.',
        },
      ],
    },
    fr: {
      title: 'Poka-Yoke (Détrompeur Anti-Erreur)',
      definition:
        'Dispositif mécanique, géométrique ou capteur simple empêchant qu’une erreur humaine ne devienne un défaut transmis au client.',
      functioning: [
        'Recenser les erreurs de montage, d’oubli ou d’orientation sur le poste.',
        'Concevoir une butée asymétrique, un gabarit ou un verrouillage capteur.',
        'Privilégier le blocage à la source plutôt que le simple contrôle a posteriori.',
        'Valider chaque début d’équipe avec une pièce défaut étalon (« pièce rouge »).',
      ],
      example:
        'Poste d’assemblage : pion de centrage asymétrique rendant le montage inversé physiquement impossible ; taux de non-conformité ramené de 1,8 % à 0 %.',
      benefits: [
        'Zéro défaut transmis en aval',
        'Baisse de la charge mentale opérateur',
        'Coût marginal vs contrôle 100 % humain',
        'Qualité intégrée dans le procédé',
      ],
      resources: [
        {
          book: 'Zero Quality Control: Source Inspection and the Poka-Yoke System',
          author: 'Shigeo Shingo',
          note: 'Référence historique sur la qualité à la source et les détrompeurs.',
        },
      ],
    },
  },
  {
    id: 9,
    cat: 'lean',
    pt: {
      title: 'Kanban — Fluxo Puxado & Reposição Visual',
      definition:
        'Sistema de controlo visual que autoriza a produção ou reposição apenas quando o cliente a jusante consome efetivamente um contentor.',
      functioning: [
        'Calcular o número de cartões/contentores: (Procura × Lead Time + Stock Segurança) / Capacidade do Contentor.',
        'Definir pontos visuais de recolha, entrega e quadro Kanban de lançamento.',
        'Proibir produção sem cartão ou sinal de consumo ativo.',
        'Rever o dimensionamento trimestralmente face à sazonalidade.',
      ],
      example:
        'Supermercado de componentes: 120 referências em duplo caixote (Two-Bin) eliminaram 100% das ruturas de montagem e baixaram o stock em 35%.',
      benefits: [
        'Eliminação de ruturas na linha de produção',
        'Controlo rígido do nível máximo de WIP',
        'Simplicidade de gestão sem complexidade de ERP',
        'Redução de capital circulante',
      ],
      resources: [
        {
          book: 'Creating Level Pull',
          author: 'Art Smalley',
          note: 'Guia prático de implementação de supermercados Kanban em ambiente industrial.',
        },
      ],
    },
    fr: {
      title: 'Kanban — Flux Tiré & Réapprovisionnement Visuel',
      definition:
        'Système de pilotage visuel autorisant la fabrication ou le réapprovisionnement uniquement après consommation réelle en aval.',
      functioning: [
        'Dimensionner le nombre de cartes : (Demande × Délai + Stock Sécurité) / Taille du contenant.',
        'Installer les bacs et le tableau de lancement visuel au point de consommation.',
        'Interdire toute fabrication ou transfert sans carte Kanban libérée.',
        'Réajuster le nombre de boucles à chaque variation saisonnière.',
      ],
      example:
        'Supermarché de composants : passage en double bac (Two-Bin) sur 120 références, supprimant les ruptures ligne tout en réduisant le stock de 35 %.',
      benefits: [
        'Suppression des ruptures sur ligne',
        'Plafonnement physique des en-cours',
        'Pilotage simple et visuel sans re-planification permanente',
        'Libération directe de trésorerie',
      ],
      resources: [
        {
          book: 'Creating Level Pull',
          author: 'Art Smalley',
          note: 'Guide concret pour dimensionner les boucles Kanban et supermarchés.',
        },
      ],
    },
  },
  {
    id: 10,
    cat: 'lean',
    pt: {
      title: 'PDCA — Roda de Deming',
      definition:
        'Ciclo iterativo de gestão científica (Plan-Do-Check-Act) que transforma cada problema numa hipótese testada, verificada e padronizada.',
      functioning: [
        'Plan: definir o objetivo quantificado, analisar causas e planear a ação.',
        'Do: executar o teste em perímetro controlado formando os envolvidos.',
        'Check: medir os resultados reais face à meta prevista.',
        'Act: padronizar se validado ou reiniciar o ciclo se o desvio persistir.',
      ],
      example:
        'Redução de micro-paragens de etiquetadora: 3 ciclos PDCA em 3 semanas estabilizaram a disponibilidade em 97,5%.',
      benefits: [
        'Fim das soluções improvisadas sem acompanhamento',
        'Aprendizagem rigorosa baseada em resultados',
        'Rastreabilidade clara das decisões',
        'Sustentabilidade das melhorias no tempo',
      ],
      resources: [
        {
          book: 'Out of the Crisis',
          author: 'W. Edwards Deming',
          note: 'Obra fundadora sobre melhoria científica de sistemas industriais.',
        },
      ],
    },
    fr: {
      title: 'PDCA — Roue de Deming',
      definition:
        'Boucle itérative de progrès scientifique (Plan-Do-Check-Act) qui transforme chaque écart en hypothèse testée, mesurée et standardisée.',
      functioning: [
        'Plan : fixer l’objectif chiffré, analyser les causes et préparer le test.',
        'Do : déployer l’action sur un périmètre pilote avec l’équipe.',
        'Check : vérifier l’effet réel sur l’indicateur cible.',
        'Act : généraliser et intégrer au standard, ou ajuster en relançant la boucle.',
      ],
      example:
        'Étiqueteuse de ligne : 3 boucles PDCA en 3 semaines ont remonté la disponibilité de 88 % à 97,5 %.',
      benefits: [
        'Fin des actions correctives non vérifiées',
        'Apprentissage structuré des équipes',
        'Traçabilité des décisions terrain',
        'Pérennité des gains obtenus',
      ],
      resources: [
        {
          book: 'Out of the Crisis',
          author: 'W. Edwards Deming',
          note: 'Ouvrage classique sur le pilotage par la qualité et la boucle PDSA/PDCA.',
        },
      ],
    },
  },
  {
    id: 11,
    cat: 'lean',
    pt: {
      title: 'Ishikawa (Diagrama 5M / Espinha de Peixe)',
      definition:
        'Ferramenta gráfica de análise de causas potenciais agrupadas em 5 famílias (Mão de obra, Máquina, Material, Método, Meio) antes de ir validar no terreno.',
      functioning: [
        'Formular o defeito ou desvio preciso na cabeça do diagrama.',
        'Listar hipóteses nas 5 famílias (ou 6M com Medição) com operadores e manutenção.',
        'Destacar as 3 causas mais prováveis em equipa.',
        'Ir ao posto real verificar com factos quais as causas que efetivamente se confirmam.',
      ],
      example:
        'Fissuras em soldadura: o 5M permitiu verificar em 45 min que a origem estava no gás de proteção húmido (Material) e não na velocidade do robô.',
      benefits: [
        'Análise exaustiva sem enviesamentos individuais',
        'Mobilização multidisciplinar rápida',
        'Base estruturada para os 5 Porquês',
        'Visibilidade imediata para relatórios A3 ou 8D',
      ],
    },
    fr: {
      title: 'Ishikawa (Diagramme 5M / Arête de Poisson)',
      definition:
        'Outil visuel structurant toutes les causes potentielles d’un problème selon 5 familles (Main-d’œuvre, Machine, Matière, Méthode, Milieu) avant vérification terrain.',
      functioning: [
        'Énoncer factuellement le défaut ou la dérive en tête de diagramme.',
        'Recenser les hypothèses par famille (5M / 6M avec Mesure) avec le terrain.',
        'Sélectionner les 3 pistes prioritaires par vote pondéré.',
        'Vérifier physiquement au poste les causes réellement actives.',
      ],
      example:
        'Fissuration en soudure : l’analyse 5M a permis d’isoler en 45 minutes un lot de gaz de protection humide (Matière) plutôt que de dérégler le robot.',
      benefits: [
        'Exploration complète sans oubli de famille',
        'Animation transversale rapide',
        'Base directe pour les 5 Pourquoi',
        'Support clair en rapport A3 ou 8D',
      ],
    },
  },
  {
    id: 12,
    cat: 'lean',
    pt: {
      title: 'Os 5 Porquês — Causa Raiz Técnica & Sistémica',
      definition:
        'Técnica de questionamento sucessivo até atingir a causa organizacional ou técnica profunda cuja eliminação impede o regresso do problema.',
      functioning: [
        'Partir exclusivamente de um facto observado no posto (não de uma opinião).',
        'Perguntar «Porque ocorreu?» verificando a resposta fisicamente a cada nível.',
        'Evitar parar na culpabilização humana («erro do operador»).',
        'Definir uma contramedida sobre o sistema, método ou equipamento.',
      ],
      example:
        'Motor queimou → fusível não atuou → fusível sobredimensionado → referência incorreta na ficha técnica → ausência de controlo na receção de peças.',
      benefits: [
        'Eliminação definitiva da recorrência',
        'Rapidez de utilização em AIC de 10 minutos',
        'Substituição da culpa pela melhoria de processo',
        'Custo quase nulo de aplicação',
      ],
    },
    fr: {
      title: 'Les 5 Pourquoi — Cause Racine Opérationnelle',
      definition:
        'Méthode d’interrogation itérative permettant de remonter du symptôme visible jusqu’à la cause racine technique ou organisationnelle.',
      functioning: [
        'Partir d’un fait observé et mesuré sur le poste réel.',
        'Poser « Pourquoi ? » en validant chaque lien de causalité par une observation.',
        'Ne jamais s’arrêter à « erreur humaine » ou « manque d’attention ».',
        'Traiter la faille système, standard ou conception qui a rendu l’erreur possible.',
      ],
      example:
        'Moteur grillé → fusible trop fort → mauvaise référence en stock → absence de code article normalisé à la réception.',
      benefits: [
        'Suppression durable des récidives',
        'Déploiement immédiat en AIC de 10 minutes',
        'Culture factuelle non punitive',
        'Aucune lourdeur administrative',
      ],
    },
  },
  {
    id: 13,
    cat: 'lean',
    pt: {
      title: '5W2H / QQOQCCP — Enquadramento Factual',
      definition:
        'Grelha universal de qualificação de qualquer anomalia ou plano de ação através de 7 perguntas fechadas: O quê, Quem, Onde, Quando, Como, Quanto e Porquê.',
      functioning: [
        'Descrever objetivamente o fenómeno (O quê) e o impacto (Quanto).',
        'Localizar exatamente na linha, turno e máquina (Onde, Quando).',
        'Identificar o processo e responsáveis (Quem, Como).',
        'Clarificar o objetivo antes de iniciar ações (Porquê).',
      ],
      example:
        'Em vez de «A linha está sempre a falhar», o 5W2H precisa: «Paragem da embaladora 2 no turno da noite às 02h15 devido a encravamento de filme, 45 min perdidos».',
      benefits: [
        'Elimina discussões vagas e interpretações',
        'Acelera o diagnóstico em 50%',
        'Padroniza a passagem de turno',
        'Obriga a quantificar cada desvio',
      ],
    },
    fr: {
      title: '5W2H / QQOQCCP — Qualification Factuelle',
      definition:
        'Grille universelle de caractérisation d’un problème ou d’un plan d’action : Qui, Quoi, Où, Quand, Comment, Combien, Pourquoi.',
      functioning: [
        'Décrire le fait précis (Quoi) et son impact mesuré (Combien).',
        'Circonscrire le lieu exact, la machine et la plage horaire (Où, Quand).',
        'Identifier les acteurs et le mode opératoire observé (Qui, Comment).',
        'Valider l’enjeu et passer à l’analyse des causes (Pourquoi).',
      ],
      example:
        'Au lieu de « la ligne bloque tout le temps », le QQOQCCP précise : « Bourrage film sur formeuse L2 entre 02h et 04h sur format 500 g : 45 min/nuit ».',
      benefits: [
        'Élimine le flou en réunion opérationnelle',
        'Divise par deux le temps de cadrage',
        'Fiabilise les passations d’équipe',
        'Impose une mesure chiffrée dès le départ',
      ],
    },
  },
  {
    id: 14,
    cat: 'lean',
    pt: {
      title: 'Método 8D — Resolução de Reclamações Críticas',
      definition:
        'Protocolo estruturado em 8 disciplinas concebido para conter imediatamente o risco cliente, eliminar a causa raiz e evitar repetição em processos análogos.',
      functioning: [
        'D1-D2: constituir equipa e qualificar o desvio.',
        'D3: contenção imediata de lotes suspeitos (stock, trânsito, cliente).',
        'D4-D5: identificar causa raiz (deteção e ocorrência) e validar ações permanentes.',
        'D6-D8: implementar, estender transversalmente (Read-Across) e encerrar com a equipa.',
      ],
      example:
        'Reclamação de cliente automóvel por falta de furação: contenção em 4 h (D3), Poka-Yoke instalado em 48 h (D5) e extensão às 4 prensas idênticas (D7).',
      benefits: [
        'Proteção imediata do cliente e da faturação',
        'Credibilidade junto de grandes clientes industriais',
        'Extensão preventiva a todas as linhas irmãs',
        'Rastreabilidade completa para auditorias IATF/ISO',
      ],
    },
    fr: {
      title: 'Méthode 8D — Traitement des Crises Qualité',
      definition:
        'Protocole rigoureux en 8 disciplines destiné à sécuriser immédiatement le client, éradiquer la cause racine et verrouiller les lignes similaires.',
      functioning: [
        'D1-D2 : constituer l’équipe pluridisciplinaire et décrire l’écart.',
        'D3 : sécurisation immédiate des stocks internes, transit et parc client.',
        'D4-D5 : recherche de cause racine (occurrence + non-détection) et choix d’actions.',
        'D6-D8 : déploiement, transversalisation (D7) sur lignes sœurs et clôture.',
      ],
      example:
        'Réclamation client pour perçage manquant : tri sécurisé en 4 h (D3), capteur détrompeur monté en 48 h (D5) et répliqué sur 4 presses sœurs (D7).',
      benefits: [
        'Protection immédiate du client final',
        'Conformité exigences IATF 16949 / Aéronautique',
        'Prévention des récidives sur lignes jumelles',
        'Relation client renforcée par la réactivité',
      ],
    },
  },
  {
    id: 15,
    cat: 'lean',
    pt: {
      title: 'Relatório A3 — Gestão & Síntese numa Só Folha',
      definition:
        'Formato de síntese visual numa única folha A3 que conta a história completa de um problema ou projeto: contexto, estado atual, causa raiz, plano e acompanhamento.',
      functioning: [
        'Lado esquerdo: Contexto, Estado Atual com dados e gráfico, Objetivo, Análise Causa Raiz.',
        'Lado direito: Contramedidas, Plano de Ação (Quem/Quando) e Acompanhamento de Resultados.',
        'Obriga a validar cada etapa no Gemba com o patrocinador antes de avançar.',
        'Utilizado em revisões semanais de 15 minutos sem apresentações PowerPoint.',
      ],
      example:
        'Projeto de redução de refugo de pintura numa única página A3 gerido durante 8 semanas: -41% de defeitos e poupança de 90 k€.',
      benefits: [
        'Zero slides inúteis, 100% foco operacional',
        'Desenvolvimento do raciocínio lógico das chefias',
        'Alinhamento rápido com a Direção Executiva',
        'Memória técnica reutilizável na fábrica',
      ],
      resources: [
        {
          book: 'Managing to Learn',
          author: 'John Shook',
          note: 'Obra de referência sobre a lógica do pensamento A3 como ferramenta de liderança.',
        },
      ],
    },
    fr: {
      title: 'Rapport A3 — Pilotage & Synthèse sur Une Page',
      definition:
        'Format structuré sur une seule page A3 racontant le fil logique complet d’un chantier : enjeu, situation mesurée, causes racines, actions et résultats.',
      functioning: [
        'Colonne gauche : Contexte, Situation initiale chiffrée, Objectif cible, Causes racines.',
        'Colonne droite : Contre-mesures, Plan d’action (Qui/Quand) et Suivi des gains.',
        'Revue hebdomadaire de 15 min sur le terrain sans diaporama PowerPoint.',
        'Validation factuelle avec le sponsor avant passage à l’étape suivante.',
      ],
      example:
        'Chantier de baisse des rebuts peinture piloté sur un seul A3 durant 8 semaines : -41 % de retouches et 90 k€ économisés.',
      benefits: [
        'Zéro slide superflu, 100 % décisionnel',
        'Montée en rigueur des managers de proximité',
        'Alignement rapide Direction / Atelier',
        'Capitalisation claire du savoir-faire',
      ],
      resources: [
        {
          book: 'Managing to Learn',
          author: 'John Shook',
          note: 'Ouvrage clé présentant l’A3 comme système de management et de coaching.',
        },
      ],
    },
  },
  {
    id: 16,
    cat: 'lean',
    pt: {
      title: 'Lean Six Sigma — Fluxo Rápido + Variabilidade Zero',
      definition:
        'Combinação pragmática da velocidade de fluxo e eliminação de desperdícios (Lean) com a precisão estatística de redução de variabilidade (Six Sigma).',
      functioning: [
        'Limpar primeiro o fluxo e estabilizar padrões básicos com ferramentas Lean (5S, VSM, SMED).',
        'Aplicar ferramentas Six Sigma apenas onde persiste variabilidade estatística ou defeito subtil.',
        'Priorizar sempre o retorno financeiro líquido (EBITDA/Cash) sobre o rigor académico.',
        'Sustentar os ganhos com controlo visual diário no chão de fábrica.',
      ],
      example:
        'Unidade química: VSM reduziu o Lead Time de lote em 40% e DOE (Planeamento de Experiências) eliminou 70% das correções de viscosidade.',
      benefits: [
        'Ataca simultaneamente prazos e qualidade',
        'Evita usar estatística pesada em problemas simples',
        'Maximiza impacto direto na margem bruta',
        'Metodologia escalável a indústria e serviços',
      ],
    },
    fr: {
      title: 'Lean Six Sigma — Vitesse de Flux & Maîtrise Statistique',
      definition:
        'Synergie pragmatique entre la fluidification des flux sans gaspillages (Lean) et la réduction statistique de la variabilité (Six Sigma).',
      functioning: [
        'Stabiliser d’abord le terrain et les flux (5S, VSM, Standard Work, SMED).',
        'Déployer les outils statistiques (DMAIC, capabilité) sur les dérives résiduelles complexes.',
        'Piloter chaque projet par l’impact cash et marge brute validé avec la finance.',
        'Verrouiller les gains par management visuel quotidien.',
      ],
      example:
        'Usine chimique : VSM (-40 % de délai de lot) couplée à un plan d’expériences réduisant de 70 % les ajustements de viscosité.',
      benefits: [
        'Traitement conjoint des délais et de la non-qualité',
        'Juste dosage entre bon sens terrain et statistique',
        'Impact direct et rapide sur l’EBITDA',
        'Applicable en production et processus administratifs',
      ],
    },
  },
  {
    id: 17,
    cat: 'lean',
    pt: {
      title: 'Os 3 Males: Muda, Mura, Muri',
      definition:
        'Classificação Lean das três fontes de ineficiência operacional: Muda (desperdícios sem valor), Mura (irregularidade de carga) e Muri (sobrecarga humana ou mecânica).',
      functioning: [
        'Eliminar primeiro Mura (nivelamento) e Muri (ergonomia/capacidade), que frequentemente geram Muda.',
        'Caçar os 8 Muda: Transportes, Stock, Movimentos, Espera, Sobreprodução, Sobreprocessamento, Defeitos, Competências subaproveitadas.',
        'Medir quanto do tempo pago pelo cliente acrescenta efetivamente valor.',
        'Transformar cada desperdício eliminado em capacidade vendável ou redução de custo.',
      ],
      example:
        'Picos de expedição sexta-feira às 16h (Mura) criavam horas extras exaustivas (Muri) e erros de paletização (Muda). Nivelamento diário resolveu os três.',
      benefits: [
        'Ataca a origem estrutural dos custos ocultos',
        'Reduz fadiga, absentismo e avarias',
        'Liberta tempo produtivo sem contratar',
        'Base simples para formar qualquer equipa',
      ],
    },
    fr: {
      title: 'Les 3 Maux — Muda, Mura, Muri',
      definition:
        'Grille d’analyse Lean distinguant les 3 ennemis de la performance : Muda (gaspillages), Mura (irrégularité de charge) et Muri (surcharge physique ou machine).',
      functioning: [
        'Traiter en priorité Mura (lissage) et Muri (surcharge), générateurs mécaniques de Muda.',
        'Traquer les 8 Muda : Transport, Stock, Mouvements, Attente, Surproduction, Sur-qualité, Défauts, Talents gâchés.',
        'Chiffrer l’écart entre temps payé et valeur ajoutée réelle.',
        'Convertir chaque gaspillage supprimé en capacité ou cash.',
      ],
      example:
        'Vagues d’expédition du vendredi soir (Mura) créant fatigue et erreurs de préparation (Muri + Muda) : le lissage journalier a supprimé les 3.',
      benefits: [
        'Vision systémique des pertes cachées',
        'Baisse de la pénibilité et de l’absentéisme',
        'Productivité libérée sans surcoût',
        'Grille intuitive partageable dès le 1er jour',
      ],
    },
  },
  {
    id: 18,
    cat: 'mgmt',
    pt: {
      title: 'Gestão Visual & AIC (Animação de Intervalo Curto)',
      definition:
        'Ritual diário curto (5 a 15 min) junto ao quadro físico no chão de fábrica para rever desvios SQCDP e lançar ações imediatas em 24 horas.',
      functioning: [
        'AIC Nível 1 (Turno): 5-10 min frente ao quadro da equipa com foco nas últimas 24 h.',
        'AIC Nível 2 (Direção de Produção): 15 min para desbloquear escalamentos interdepartamentais.',
        'Seguir sempre a ordem SQCDP: Segurança, Qualidade, Custo/Cadência, Prazo, Pessoas.',
        'Cada indicador vermelho exige uma ação imediata com responsável e prazo visíveis.',
      ],
      example:
        'Fábrica agroalimentar: introdução de AIC1 + AIC2 às 08h30 e 09h00 reduziu tempo de resposta a desvios de 4 dias para menos de 2 horas.',
      benefits: [
        'Deteção imediata de desvios no turno',
        'Comunicação direta sem reuniões longas',
        'Escalonamento rápido de bloqueios',
        'Autonomia progressiva das equipas',
      ],
    },
    fr: {
      title: 'Management Visuel & AIC (Animation à Intervalle Court)',
      definition:
        'Rituel terrain court (5 à 15 min) debout devant le tableau d’équipe pour traiter immédiatement les écarts SQCDP et escalader les blocages sous 24 h.',
      functioning: [
        'AIC 1 (Équipe / Ligne) : 5-10 min en début ou relève de poste sur les faits des 24 h.',
        'AIC 2 (Atelier / Usine) : 15 min pour arbitrer les points bloquants interservices.',
        'Suivre invariablement l’ordre SQCDP : Sécurité, Qualité, Coût/Cadence, Délai, Personnel.',
        'Chaque point rouge déclenche une action datée avec un pilote nommé.',
      ],
      example:
        'Site agroalimentaire : mise en place d’AIC1 à 8h30 et AIC2 à 9h00 ; délai de résolution des incidents abaissé de 4 jours à moins de 2 heures.',
      benefits: [
        'Réactivité terrain immédiate',
        'Suppression des réunions de salle interminables',
        'Escalade claire des blocages vers le support',
        'Responsabilisation des chefs d’équipe',
      ],
    },
  },
  {
    id: 19,
    cat: 'mgmt',
    pt: {
      title: 'Padrão de Trabalho (Standard Work / SOP)',
      definition:
        'Descrição clara, visual e sequenciada da melhor forma atual de executar uma operação em segurança, qualidade e tempo definido.',
      functioning: [
        'Construir o padrão no posto com os melhores operadores (nunca no escritório).',
        'Incluir sequência exata, pontos-chave de qualidade/segurança, tempo ciclo e stock padrão em processo.',
        'Usar fotos anotadas e esquemas visuais em vez de textos longos.',
        'Atualizar o padrão após cada Kaizen validado.',
      ],
      example:
        'Linha de embalagem farmacêutica: conversão de manuais de 18 páginas em folhas visuais A4 com 6 fotos reduziu desvios de lote em 68%.',
      benefits: [
        'Redução drástica da variabilidade entre turnos',
        'Base indispensável para formar novos operadores',
        'Sem padrão não há melhoria duradoura possível',
        'Proteção do saber-fazer crítico da empresa',
      ],
    },
    fr: {
      title: 'Standard de Travail (SOP Visuel)',
      definition:
        'Référentiel visuel et séquencé de la meilleure façon connue à date d’exécuter une tâche en garantissant sécurité, qualité et temps de cycle.',
      functioning: [
        'Rédiger le standard au poste avec les opérateurs expérimentés.',
        'Préciser séquence opératoire, points clés qualité/sécurité, temps et en-cours standard.',
        'Privilégier schémas et photos annotées plutôt que des paragraphes texte.',
        'Réviser immédiatement le standard après chaque Kaizen validé.',
      ],
      example:
        'Conditionnement pharmaceutique : transformation de notices de 18 pages en fiches visuelles A4 à 6 photos ; -68 % d’écarts entre équipes.',
      benefits: [
        'Élimination des écarts de pratique inter-équipes',
        'Accélération de l’intégration des intérimaires',
        'Point d’ancrage obligatoire de tout progrès',
        'Préservation du savoir-faire critique',
      ],
    },
  },
  {
    id: 20,
    cat: 'mgmt',
    pt: {
      title: 'Matriz ILUO — Polivalência & Competências',
      definition:
        'Quadro visual que mapeia o nível de domínio de cada colaborador por posto crítico (I: Iniciação, L: Sob tutela, U: Autónomo, O: Formador).',
      functioning: [
        'Listar todos os postos críticos de qualidade, segurança e cadência.',
        'Avaliar objetivamente cada operador nos 4 níveis I-L-U-O no terreno.',
        'Definir regra mínima de robustez: mínimo 3 pessoas nível U/O por posto crítico.',
        'Planear treino semanal de 2 horas para fechar lacunas identificadas.',
      ],
      example:
        'Identificação de dependência crítica de um único operador em 4 máquinas; plano ILUO em 10 semanas eliminou paragens por férias ou baixas.',
      benefits: [
        'Fim do risco de paragem por ausência individual',
        'Flexibilidade operacional entre linhas',
        'Plano de formação focado nas necessidades reais',
        'Equidade e transparência na evolução de carreira',
      ],
    },
    fr: {
      title: 'Matrice ILUO — Polyvalence & Compétences',
      definition:
        'Tableau visuel pilotant la maîtrise réelle de chaque opérateur par poste critique (I : Initié, L : Accompagné, U : Autonome, O : Formateur).',
      functioning: [
        'Recenser tous les postes clés et opérations sensibles.',
        'Évaluer factuellement chaque membre sur le poste selon l’échelle I-L-U-O.',
        'Fixer le seuil minimal de sécurité : au moins 3 niveaux U/O par poste critique.',
        'Planifier les binômages hebdomadaires pour combler les zones fragiles.',
      ],
      example:
        'Atelier dépendant d’un seul régleur sur 4 lignes : déploiement ILUO sur 10 semaines supprimant les arrêts liés aux congés et absences.',
      benefits: [
        'Sécurisation de la continuité de production',
        'Souplesse d’affectation lors des pics de charge',
        'Ciblage précis des budgets formation',
        'Traçabilité complète pour audits clients',
      ],
    },
  },
  {
    id: 21,
    cat: 'mgmt',
    pt: {
      title: 'Gemba Walk — Ronda Estruturada de Terreno',
      definition:
        'Deslocação disciplinada da direção e chefias ao local onde o valor é criado para observar anomalias, ouvir quem faz e verificar o cumprimento dos padrões.',
      functioning: [
        'Definir um tema claro por ronda (ex.: Segurança, Fluxo de WIP, Trocas SMED).',
        'Observar o processo durante 5 minutos em silêncio antes de fazer perguntas abertas.',
        'Pedir para mostrar os factos e padrões em vez de pedir opiniões.',
        'Registar no máximo 2 ações imediatas e validar na ronda seguinte.',
      ],
      example:
        'Ronda matinal de 25 min do Diretor Industrial detetou paletes a bloquear corredor logístico, gerando solução imediata em 15 minutos.',
      benefits: [
        'Alinhamento imediato entre estratégia e realidade',
        'Reconhecimento visível do trabalho das equipas',
        'Deteção de desvios antes de chegarem aos relatórios',
        'Decisões rápidas baseadas em evidência física',
      ],
    },
    fr: {
      title: 'Gemba Walk — Tournée Terrain Structurée',
      definition:
        'Visite disciplinée du management là où se crée la valeur pour observer les écarts, écouter les opérateurs et soutenir le respect des standards.',
      functioning: [
        'Choisir un thème précis avant d’entrer dans l’atelier (ex : flux WIP, SMED, sécurité).',
        'Observer le poste en silence puis poser des questions ouvertes non accusatrices.',
        'Vérifier les standards physiques et données affichées.',
        'Noter 1 à 2 actions de déblocage et contrôler la clôture à la tournée suivante.',
      ],
      example:
        'Tournée matinale de 25 min du Directeur de Site révélant un blocage d’allée récurrent ; réorganisation validée et déployée le jour même.',
      benefits: [
        'Connexion directe direction / réalité atelier',
        'Valorisation concrète des équipes',
        'Détection précoce avant dérive financière',
        'Arbitrages rapides sur le terrain',
      ],
    },
  },
  {
    id: 22,
    cat: 'mgmt',
    pt: {
      title: 'Maturidade de Gestão Industrial',
      definition:
        'Modelo progressivo em 5 níveis que avalia se a organização opera em modo reativo («apagar fogos») ou em modo preventivo e autónomo.',
      functioning: [
        'Nível 1-2 (Reativo/Informal): dependência de heróis individuais e processos não escritos.',
        'Nível 3 (Padronizado): padrões documentados, AIC regulares e KPI fiáveis.',
        'Nível 4-5 (Preditivo/Excelência): antecipação estatística e melhoria autónoma contínua.',
        'Diagnosticar cada eixo sem complacência para focar o nível seguinte, nunca saltar etapas.',
      ],
      example:
        'Transição de Nível 1,8 para 3,3 em 6 meses através da implantação sequencial de AIC, matriz ILUO e plano de manutenção preventiva.',
      benefits: [
        'Diagnóstico objetivo do ponto de partida',
        'Roteiro realista adaptado à maturidade da equipa',
        'Evita implementar ferramentas avançadas em terreno instável',
        'Acompanhamento trimestral mensurável pela direção',
      ],
    },
    fr: {
      title: 'Maturité Managériale Industrielle',
      definition:
        'Échelle progressive à 5 niveaux évaluant si le site fonctionne en mode réactif (« pompier ») ou selon des standards robustes et prédictifs.',
      functioning: [
        'Niveaux 1-2 (Réactif) : dépendance aux individus clés et gestion dans l’urgence.',
        'Niveau 3 (Maîtrisé) : standards respectés, AIC structurées et KPI fiables.',
        'Niveaux 4-5 (Optimisé) : anticipation prédictive et amélioration autonome.',
        'Cibler toujours la marche suivante sans brûler les fondamentaux.',
      ],
      example:
        'Passage du niveau 1,8 à 3,3 en 6 mois via rituels AIC, standards visuels et maintenance préventive de base.',
      benefits: [
        'État des lieux sans complaisance',
        'Feuille de route progressive et crédible',
        'Zéro outil complexe déployé sur socle instable',
        'Mesure trimestrielle des progrès par le CODIR',
      ],
    },
  },
  {
    id: 23,
    cat: 'mgmt',
    pt: {
      title: 'Supervisão Ativa (Active Supervision)',
      definition:
        'Prática diária em que os chefes de equipa dedicam pelo menos 60% do turno no terreno a verificar cadências horárias, resolver bloqueios e formar colaboradores.',
      functioning: [
        'Libertar chefes de equipa de tarefas administrativas redundantes no PC.',
        'Instaurar rondas horárias rápidas (Short Interval Control) nos gargalos.',
        'Corrigir desvios de método no momento exato em que acontecem.',
        'Preparar antecipadamente recursos (materiais, ferramentas, ordens) do turno seguinte.',
      ],
      example:
        'Ao libertar 2 horas/dia de burocracia aos supervisores para rondas horárias, a produtividade da linha aumentou +11% em 4 semanas.',
      benefits: [
        'Correção de desvios a cada hora e não no fim do mês',
        'Apoio imediato ao operador em dificuldade',
        'Redução drástica do trabalho fora de hora',
        'Liderança visível e respeitada no terreno',
      ],
    },
    fr: {
      title: 'Supervision Active (Short Interval Control)',
      definition:
        'Posture quotidienne plaçant le chef d’équipe au cœur de l’atelier (>60 % du temps) pour piloter les cadences heure par heure et lever les obstacles.',
      functioning: [
        'Alléger la saisie administrative superflue des chefs d’équipe.',
        'Instaurer un point rapide toutes les heures sur les postes goulots.',
        'Corriger les écarts de standard en temps réel avec pédagogie.',
        'Préparer systématiquement les ressources de l’équipe suivante.',
      ],
      example:
        'En réaffectant 2 h/jour du bureau vers la ligne, le contrôle horaire a permis de gagner +11 % de production conforme en 4 semaines.',
      benefits: [
        'Rattrapage des dérives dans l’heure',
        'Soutien immédiat aux opérateurs',
        'Baisse des heures supplémentaires subies',
        'Autorité technique légitime sur le terrain',
      ],
    },
  },
  {
    id: 24,
    cat: 'mgmt',
    pt: {
      title: 'Feedback Técnico Construtivo',
      definition:
        'Método estruturado e factual de retorno imediato no posto de trabalho para reforçar boas práticas ou corrigir um desvio ao padrão sem gerar conflito.',
      functioning: [
        'Abordar imediatamente e em privado se for correção crítica, ou no momento se técnico.',
        'Descrever exclusivamente o facto observado vs padrão (sem juízos pessoais).',
        'Explicar o impacto na segurança, qualidade ou cliente.',
        'Solicitar o compromisso prático e verificar na ronda seguinte.',
      ],
      example:
        'Em vez de «Trabalhas sem cuidado», formular: «Observei que faltou verificar a junta antes do aperto; isto provoca fugas no ensaio cliente. Vamos rever os 3 passos do padrão».',
      benefits: [
        'Correção rápida sem deteriorar o clima social',
        'Reforço contínuo do respeito pelos padrões',
        'Redução de desvios repetitivos de qualidade',
        'Desenvolvimento da confiança mútua',
      ],
    },
    fr: {
      title: 'Feedback Technique Structuré',
      definition:
        'Méthode factuelle d’entretien court au poste pour ancrer les bonnes pratiques ou recadrer un écart au standard sans tension relationnelle.',
      functioning: [
        'Intervenir rapidement après l’observation d’un fait concret.',
        'Comparer objectivement le geste observé au standard affiché.',
        'Expliquer la conséquence sur la sécurité, la qualité ou le client.',
        'Valider l’ajustement immédiat et valoriser la mise en conformité.',
      ],
      example:
        'Remplacer « Vous faites n’importe quoi » par « Le contrôle joint a été sauté sur cette pièce ; cela génère 12 % de fuites au test. Reprenons ensemble l’étape 3 du standard ».',
      benefits: [
        'Tenue des standards sans climat conflictuel',
        'Montée en rigueur rapide des équipes',
        'Baisse durable des défauts opératoires',
        'Climat social apaisé et exigeant',
      ],
    },
  },
  {
    id: 25,
    cat: 'mgmt',
    pt: {
      title: 'Objetivos SMART & OKR Operacionais',
      definition:
        'Desdobramento claro dos objetivos estratégicos da empresa em metas específicas, mensuráveis, alcançáveis, relevantes e datadas (SMART) até à equipa.',
      functioning: [
        'Traduzir a meta anual de EBITDA/OTIF em 3 objetivos operacionais trimestrais máximos.',
        'Garantir métrica numérica clara, linha de base e prazo fechado.',
        'Ligar cada indicador de resultado a ações concretas controladas pela equipa.',
        'Rever mensalmente o avanço e ajustar recursos se necessário.',
      ],
      example:
        'Em vez de «Melhorar qualidade», definir: «Reduzir taxa de refugo interno da Linha A de 4,2% para 2,0% até 30 de setembro via SMED e Poka-Yoke».',
      benefits: [
        'Alinhamento total entre Direção e Terreno',
        'Fim das metas vagas sem dono',
        'Foco em 3 prioridades reais em vez de 20',
        'Avaliação justa baseada em factos',
      ],
    },
    fr: {
      title: 'Objectifs SMART & OKR Opérationnels',
      definition:
        'Déploiement en cascade des ambitions stratégiques en cibles Spécifiques, Mesurables, Atteignables, Réalistes et Temporelles jusqu’aux équipes.',
      functioning: [
        'Limiter chaque entité à 3 objectifs prioritaires par trimestre.',
        'Associer une valeur de départ, une cible chiffrée et une échéance ferme.',
        'Relier l’objectif de résultat à des leviers d’action pilotables par l’équipe.',
        'Revoir l’avancement chaque mois en comité opérationnel.',
      ],
      example:
        'Remplacer « Améliorer la qualité » par : « Réduire le taux de rebut ligne A de 4,2 % à 2,0 % d’ici le 30 septembre ».',
      benefits: [
        'Alignement strict Direction / Atelier',
        'Clarté totale sur les attentes',
        'Focalisation des ressources sur l’essentiel',
        'Mesure objective de la performance',
      ],
    },
  },
  {
    id: 26,
    cat: 'mgmt',
    pt: {
      title: 'Liderança Situacional (Hersey & Blanchard)',
      definition:
        'Adaptação do estilo de chefia (Diretivo, Persuasivo, Participativo ou Delegativo) consoante o nível real de competência e compromisso de cada colaborador na tarefa.',
      functioning: [
        'S1 (Diretivo): instruções claras e acompanhamento próximo para principiante motivado.',
        'S2 (Coaching/Persuasivo): explicar o porquê e acompanhar prática em fase de aprendizagem.',
        'S3 (Apoio/Participativo): estimular decisão de colaborador competente mas inseguro.',
        'S4 (Delegação): atribuir autonomia e objetivo claro ao especialista autónomo.',
      ],
      example:
        'Um operador veterano em máquina antiga (S4) requer delegação, mas ao operar uma nova linha automatizada volta temporariamente a S1/S2.',
      benefits: [
        'Redução de erros na integração de novos colaboradores',
        'Libertação de tempo das chefias via delegação segura',
        'Aumento da retenção e motivação técnica',
        'Gestão adaptada a cada contexto de tarefa',
      ],
    },
    fr: {
      title: 'Leadership Situationnel',
      definition:
        'Adaptation du style managérial (Directif, Persuasif, Participatif, Délégatif) au niveau réel d’autonomie et d’engagement de chaque collaborateur sur une tâche.',
      functioning: [
        'S1 (Directif) : cadrage précis et contrôle rapproché sur tâche nouvelle.',
        'S2 (Persuasif) : explication du sens et entraînement accompagné.',
        'S3 (Participatif) : soutien et co-décision pour collaborateur compétent mais hésitant.',
        'S4 (Délégatif) : autonomie complète sur objectifs clairs pour l’expert.',
      ],
      example:
        'Un régleur expert (S4) sur presse mécanique repasse en accompagnement S1/S2 durant les 3 premières semaines sur un nouveau centre robotisé.',
      benefits: [
        'Intégration sécurisée des nouveaux profils',
        'Délégation efficace libérant le manager',
        'Meilleure rétention des techniciens',
        'Posture juste sans micro-management inutile',
      ],
    },
  },
  {
    id: 27,
    cat: 'mgmt',
    pt: {
      title: 'Curva da Mudança & Adesão no Terreno',
      definition:
        'Gestão estruturada das fases emocionais e técnicas da transformação (Choque, Resistência, Exploração, Compromisso) para evitar o fracasso silencioso dos projetos.',
      functioning: [
        'Comunicar o «Porquê» económico e operacional antes de impor novos métodos.',
        'Envolver influenciadores informais e líderes de opinião da oficina na fase piloto.',
        'Entregar uma vitória rápida (Quick Win) visível nos primeiros 15 dias.',
        'Ouvir objeções técnicas reais no Gemba para adaptar a solução sem ceder no rigor.',
      ],
      example:
        'Antes de instalar novo software de apontamento, co-desenho com 3 operadores-chave reduziu o tempo de apontamento de 30 s para 4 s.',
      benefits: [
        'Aceleração da adoção de novos padrões',
        'Redução de boicote passivo ou regressão',
        'Valorização das competências internas',
        'Sustentabilidade após a saída do consultor',
      ],
    },
    fr: {
      title: 'Courbe du Changement & Conduite de Terrain',
      definition:
        'Pilotage pragmatique de l’appropriation humaine (Choc, Résistance, Exploration, Engagement) afin d’éviter le rejet silencieux des nouveaux standards.',
      functioning: [
        'Expliquer factuellement le pourquoi économique et client dès le lancement.',
        'Associer dès le pilote les opérateurs influents et leaders d’atelier.',
        'Démontrer un gain concret d’ergonomie ou de simplicité sous 15 jours.',
        'Traiter les objections techniques sur le poste sans compromis sur la cible.',
      ],
      example:
        'Co-conception d’un poste de saisie atelier avec 3 opérateurs pilotes : temps de déclaration abaissé de 30 s à 4 s et adoption unanime.',
      benefits: [
        'Adoption rapide des nouveaux outils',
        'Prévention des retours en arrière après projet',
        'Mobilisation des leaders naturels de l’usine',
        'Autonomie durable après fin de mission',
      ],
    },
  },
  {
    id: 28,
    cat: 'mgmt',
    pt: {
      title: 'Reunião Operacional Eficaz',
      definition:
        'Enquadramento disciplinado das reuniões para eliminar desperdício de tempo executivo: máximo 30 minutos, agenda fechada, decisões datadas e fim de reuniões sem ação.',
      functioning: [
        'Nenhuma reunião sem objetivo claro e lista de participantes estritamente necessários.',
        'Partilhar os números 24 h antes para que a reunião sirva para decidir, não para ler slides.',
        'Nomear moderador e guardião do tempo; fechar nos últimos 5 min com plano Quem/O quê/Quando.',
        'Reuniões operacionais realizadas de pé junto aos indicadores.',
      ],
      example:
        'Substituição da reunião semanal de produção de 2h00 sentada por revisão de 25 min com quadro A3/SQCDP poupou 450 horas/ano de chefias.',
      benefits: [
        'Devolução de tempo útil para o terreno',
        'Decisões claras em cada sessão',
        'Zero atas intermináveis sem execução',
        'Ritmo de execução acelerado',
      ],
    },
    fr: {
      title: 'Réunion Opérationnelle Efficace',
      definition:
        'Discipline de conduite de réunion supprimant les heures perdues en salle : ordre du jour orienté décision, durée bornée et relevé d’actions immédiat.',
      functioning: [
        'Exiger un objectif décisionnel et limiter les participants aux décideurs concernés.',
        'Diffuser les données en amont pour consacrer la séance à l’arbitrage.',
        'Tenir les revues opérationnelles debout devant les KPI.',
        'Conclure systématiquement par : Qui fait Quoi pour Quand.',
      ],
      example:
        'Remplacement du point production hebdomadaire de 2 h en salle par une revue de 25 min devant le tableau SQCDP : +450 heures terrain récupérées/an.',
      benefits: [
        'Temps managérial réinvesti sur le Gemba',
        'Arbitrages rapides et assumés',
        'Fin des comptes-rendus stériles',
        'Cadence d’exécution renforcée',
      ],
    },
  },
  {
    id: 29,
    cat: 'mgmt',
    pt: {
      title: 'RETEX — Retorno de Experiência / Lessons Learned',
      definition:
        'Análise estruturada após um projeto, arranque de linha ou incidente maior para converter experiência real em padrões preventivos para a empresa.',
      functioning: [
        'Realizar o RETEX até 7 dias após o evento enquanto os factos estão frescos.',
        'Analisar objetivamente: o que funcionou bem, o que falhou e o porquê.',
        'Identificar decisões a preservar e regras a alterar nos processos.',
        'Atualizar listas de verificação de projeto, formação ou manutenção.',
      ],
      example:
        'Após paragem anual de manutenção com atraso de 12 h, o RETEX integrou verificação prévia de peças sobressalentes críticas, garantindo 0 atraso no ano seguinte.',
      benefits: [
        'Evita repetir os mesmos erros de projeto',
        'Capitalização institucional do conhecimento',
        'Redução de derrapagens em novos arranques',
        'Melhoria contínua da engenharia de métodos',
      ],
    },
    fr: {
      title: 'RETEX — Retour d’Expérience (Lessons Learned)',
      definition:
        'Bilan factuel réalisé après un chantier, un arrêt technique ou une crise afin de transformer l’expérience vécue en règles préventives durables.',
      functioning: [
        'Organiser le RETEX à chaud sous 7 jours avec les acteurs impliqués.',
        'Comparer objectifs initiaux vs réalité : réussites à conserver et écarts à corriger.',
        'Identifier les causes organisationnelles sans recherche de bouc émissaire.',
        'Mettre à jour les check-lists, gammes et standards projets.',
      ],
      example:
        'Suite à un arrêt technique dépassé de 12 h, le RETEX a instauré le kitting préalable des pièces critiques à J-15 : 0 heure de retard l’année suivante.',
      benefits: [
        'Non-répétition des erreurs passées',
        'Capitalisation collective du savoir-faire',
        'Sécurisation des futurs démarrages',
        'Progression mesurable des équipes projets',
      ],
    },
  },
  {
    id: 30,
    cat: 'mgmt',
    pt: {
      title: 'Plano de Ação Operacional (PDCA Tracker)',
      definition:
        'Ferramenta única de acompanhamento de execução que liga cada desvio identificado a uma ação concreta, um único responsável, um prazo e um critério de validação.',
      functioning: [
        'Um único responsável nominal por linha (nunca «Equipa» ou dois nomes).',
        'Verbo de ação mensurável + data-limite fechada (não «em curso»).',
        'Distinguir data prevista vs estado de eficácia verificada após implantação.',
        'Rever semanalmente apenas ações atrasadas ou bloqueadas.',
      ],
      example:
        'Consolidação de 5 ficheiros dispersos num único plano de 20 ações prioritárias elevou a taxa de encerramento no prazo de 34% para 89%.',
      benefits: [
        'Responsabilização clara e sem ambiguidade',
        'Aumento drástico da taxa de execução',
        'Foco executivo nos bloqueios reais',
        'Rastreabilidade auditável dos ganhos',
      ],
    },
    fr: {
      title: 'Plan d’Action Opérationnel',
      definition:
        'Outil unique d’exécution reliant chaque écart à une action concrète, un pilote unique nommé, une échéance ferme et un critère de validation terrain.',
      functioning: [
        'Un seul responsable nommé par ligne (jamais un service générique).',
        'Formuler par verbe d’action vérifiable et date butoir fixe.',
        'Séparer la clôture technique de la vérification d’efficacité à J+15.',
        'Consacrer la revue hebdomadaire aux seuls points rouges et retards.',
      ],
      example:
        'Fusion de 5 fichiers disparates en un plan unique de 20 actions critiques : taux de réalisation à l’heure remonté de 34 % à 89 %.',
      benefits: [
        'Responsabilité individuelle limpide',
        'Exécution disciplinée des engagements',
        'Visibilité immédiate des blocages',
        'Auditabilité directe des résultats',
      ],
    },
  },
  {
    id: 31,
    cat: 'mgmt',
    pt: {
      title: 'Matriz Ganho / Esforço (Priorização de Impacto)',
      definition:
        'Matriz de decisão 2×2 que classifica ações pelo impacto financeiro/operacional versus esforço/custo de execução para iniciar pelos ganhos rápidos.',
      functioning: [
        'Listar todas as iniciativas ou desperdícios identificados no diagnóstico.',
        'Avaliar impacto no EBITDA, OEE ou Caixa (Alto/Baixo) e esforço/Capex (Baixo/Alto).',
        'Executar primeiro o quadrante Quick Wins (Alto Ganho / Baixo Esforço).',
        'Planear Projetos Estruturantes, automatizar tarefas simples e eliminar falsos projetos.',
      ],
      example:
        'De 42 ideias de melhoria, 11 Quick Wins de baixo custo geraram 65% dos ganhos do trimestre em menos de 30 dias.',
      benefits: [
        'Retorno financeiro imediato (Cash em 30 dias)',
        'Credibilidade rápida junto das equipas e acionistas',
        'Evita dispersão em projetos caros e lentos',
        'Clareza na afetação de recursos limitados',
      ],
    },
    fr: {
      title: 'Matrice Gain / Effort — Priorisation Cash',
      definition:
        'Matrice de triage 2×2 classant les actions selon leur impact financier/client face à l’effort et au Capex requis afin de capter les Quick Wins en priorité.',
      functioning: [
        'Recenser toutes les pistes issues du diagnostic terrain.',
        'Coter l’impact P&L / OEE / Cash (Fort/Faible) et le coût/délai (Faible/Fort).',
        'Lancer immédiatement les Quick Wins (Fort Gain / Faible Effort).',
        'Séquencer les chantiers structurants et écarter les fausses priorités.',
      ],
      example:
        'Sur 42 pistes identifiées, 11 Quick Wins ont délivré 65 % de l’impact trimestriel en moins de 30 jours.',
      benefits: [
        'Impact trésorerie rapide sous 30 jours',
        'Adhésion immédiate grâce aux résultats visibles',
        'Concentration des ressources sur l’essentiel',
        'Protection contre la dispersion projet',
      ],
    },
  },
  {
    id: 32,
    cat: 'mgmt',
    pt: {
      title: 'Matriz de Eisenhower (Urgência vs Importância)',
      definition:
        'Método de gestão do tempo executivo que separa trabalho estrutural de valor acrescentado (Importante) da agitação diária (Urgente).',
      functioning: [
        'Q1 (Urgente & Importante): crises reais a resolver imediatamente e prevenir recorrência.',
        'Q2 (Importante, Não Urgente): prevenção, padrões, formação ILUO — onde se ganha o futuro.',
        'Q3 (Urgente, Não Importante): interrupções a delegar ou filtrar.',
        'Q4: tarefas sem valor a eliminar imediatamente.',
      ],
      example:
        'Reserva protegida de 90 min diários em Q2 pelos chefes de unidade reduziu em 55% as emergências Q1 ao fim de 6 semanas.',
      benefits: [
        'Saída do ciclo crónico de apagar fogos',
        'Tempo protegido para melhoria preventiva',
        'Delegação mais clara na equipa',
        'Redução de stress e decisões precipitadas',
      ],
    },
    fr: {
      title: 'Matrice d’Eisenhower (Urgence vs Importance)',
      definition:
        'Outil de pilotage du temps managérial distinguant les chantiers de fond à forte valeur (Important) de la pression court-termiste (Urgent).',
      functioning: [
        'Q1 (Urgent & Important) : crises à traiter sans délai puis à verrouiller par prévention.',
        'Q2 (Important, Non Urgent) : standards, maintenance préventive, ILUO — levier de rentabilité.',
        'Q3 (Urgent, Non Important) : sollicitations à filtrer ou déléguer.',
        'Q4 : tâches inutiles à supprimer.',
      ],
      example:
        'Sanctuariser 90 min/jour en Q2 pour les chefs d’atelier a réduit de 55 % les urgences Q1 en 6 semaines.',
      benefits: [
        'Sortie du pilotage permanent par l’urgence',
        'Temps sanctuarisé pour la prévention',
        'Meilleure délégation opérationnelle',
        'Décisions posées et durables',
      ],
    },
  },
  {
    id: 33,
    cat: 'prod',
    pt: {
      title: 'Tempos de Estado (TRS/OEE) & 6 Grandes Perdas',
      definition:
        'Decomposição normalizada do tempo total em tempo útil líquido versus 6 perdas (avarias, trocas, micro-paragens, sub-cadência, defeitos de processo, perdas de arranque).',
      functioning: [
        'Partir do Tempo Total → subtrair paragens não planeadas (Tempo Requerido).',
        'Registar todas as paragens acima de 2 minutos por código simples no posto.',
        'Medir a cadência real versus cadência nominal de projeto.',
        'Classificar refugo de arranque separado do refugo em regime estável.',
      ],
      example:
        'Descoberta de 19% de perda oculta em sub-cadência (velocidade reduzida deliberadamente para evitar encravamentos), nunca registada como avaria.',
      benefits: [
        'Visibilidade total sobre perdas invisíveis',
        'Linguagem rigorosa de engenharia industrial',
        'Base fiável para cálculo de capacidade real',
        'Direcionamento exato da manutenção',
      ],
    },
    fr: {
      title: 'Les Temps d’État (TRS) & les 6 Grandes Pertes',
      definition:
        'Décomposition normalisée du temps d’ouverture jusqu’au temps utile net selon les 6 pertes TPM (pannes, séries, micro-arrêts, sous-cadence, rebuts, démarrages).',
      functioning: [
        'Isoler le Temps Requis hors ouvertures non planifiées et essais programmés.',
        'Codifier simplement chaque arrêt terrain (>2 min) au pied de la machine.',
        'Mesurer les écarts de vitesse réelle face à la cadence nominale.',
        'Séparer les rebuts de démarrage des rebuts en régime établi.',
      ],
      example:
        'Mise au jour de 19 % de perte cachée par bridage volontaire de cadence pour éviter les bourrages, invisible dans les rapports de pannes.',
      benefits: [
        'Transparence complète des pertes cachées',
        'Standardisation des calculs de capacité',
        'Ciblage précis des interventions techniques',
        'Fin des débats stériles sur les chiffres TRS',
      ],
    },
  },
  {
    id: 34,
    cat: 'prod',
    pt: {
      title: 'Teoria das Restrições (TOC — Goldratt)',
      definition:
        'Princípio de que o débito financeiro global de uma fábrica é limitado exclusivamente pelo seu elo mais fraco (o Gargalo), e nunca pelos postos não-gargalo.',
      functioning: [
        'Identificar o único recurso gargalo do fluxo (onde se acumula maior fila de WIP).',
        'Explorar ao máximo o gargalo: zero paragem por falta de material, pausas rendidas, controlo qualidade a montante.',
        'Subordinar todos os outros postos ao ritmo do gargalo (Drum-Buffer-Rope).',
        'Elevar a capacidade do gargalo apenas após esgotar as otimizações gratuitas.',
      ],
      example:
        'Garantir alimentação contínua e inspeção prévia antes do forno gargalo aumentou a faturação mensal da unidade em +18% sem horas extras nos outros postos.',
      benefits: [
        'Aumento imediato da produção vendida (Throughput)',
        'Concentração de energia no único ponto que gera margem',
        'Redução de inventário nos postos não-gargalo',
        'Evita investir onde não aumenta o débito final',
      ],
      resources: [
        {
          book: 'The Goal (A Meta)',
          author: 'Eliyahu M. Goldratt',
          note: 'Obra incontornável que introduz a gestão pelo gargalo e Drum-Buffer-Rope.',
        },
      ],
    },
    fr: {
      title: 'Théorie des Contraintes (TOC — Goulot)',
      definition:
        'Principe démontrant que le débit financier global d’une usine est dicté uniquement par son maillon le plus contraint (le Goulot).',
      functioning: [
        'Identifier le goulot réel du flux (là où s’accumule l’en-cours amont).',
        'Exploiter chaque minute du goulot : zéro attente matière, relève aux pauses, tri amont.',
        'Subordonner la cadence des postes amont au goulot (Drum-Buffer-Rope).',
        'N’investir pour lever le goulot qu’après avoir optimisé son exploitation.',
      ],
      example:
        'Suppression du manque matière et contrôle qualité avant le four goulot : +18 % de chiffre d’affaires expédié sans embauche ni Capex.',
      benefits: [
        'Hausse directe des ventes facturables',
        'Priorité absolue sur le point à fort ROI',
        'Baisse des en-cours sur postes non-goulots',
        'Décisions d’investissement rationnelles',
      ],
      resources: [
        {
          book: 'The Goal (Le But)',
          author: 'Eliyahu M. Goldratt',
          note: 'Roman industriel fondateur expliquant la gestion par les contraintes.',
        },
      ],
    },
  },
  {
    id: 35,
    cat: 'prod',
    pt: {
      title: 'KPIs de Produção (SQCDP)',
      definition:
        'Conjunto equilibrado de 5 eixos de medição diária (Segurança, Qualidade, Custo/Cadência, Prazo/OTIF, Pessoas) para evitar otimizar volume destruindo qualidade ou segurança.',
      functioning: [
        'Limitar a 1 ou 2 indicadores por letra SQCDP no quadro de equipa.',
        'Atualizar manualmente com caneta verde/vermelha pelos operadores para garantir apropriação.',
        'Analisar sempre pela ordem S → Q → C → D → P.',
        'Alinhar os indicadores da linha com os resultados financeiros da administração.',
      ],
      example:
        'A substituição de relatórios mensais de 40 métricas por 5 indicadores SQCDP visíveis reduziu o refugo em 32% e estabilizou o OTIF acima de 97%.',
      benefits: [
        'Equilíbrio saudável entre cadência, segurança e qualidade',
        'Compreensão imediata por qualquer operador',
        'Alinhamento vertical completo da empresa',
        'Fim dos indicadores de vaidade sem ação',
      ],
    },
    fr: {
      title: 'KPIs de Production (SQCDP)',
      definition:
        'Tableau de bord équilibré en 5 dimensions (Sécurité, Qualité, Coût/Cadence, Délai/OTIF, Personnel) empêchant de faire du volume au détriment de la sécurité ou de la qualité.',
      functioning: [
        'Limiter l’affichage à 1 ou 2 indicateurs actionnables par lettre SQCDP.',
        'Renseigner manuellement en vert/rouge sur le terrain pour ancrer la lecture.',
        'Traiter les points dans l’ordre strict S → Q → C → D → P.',
        'Relier chaque indicateur ligne au compte de résultat usine.',
      ],
      example:
        'Remplacement d’un reporting mensuel de 40 KPI par un SQCDP quotidien : -32 % de rebuts et OTIF stabilisé au-dessus de 97 %.',
      benefits: [
        'Pilotage équilibré sécurité / qualité / coût / délai',
        'Lecture instantanée par chaque collaborateur',
        'Cascade claire usine → équipe',
        'Élimination des indicateurs inutiles',
      ],
    },
  },
  {
    id: 36,
    cat: 'prod',
    pt: {
      title: 'Decisão Make or Buy (Fazer vs Subcontratar)',
      definition:
        'Arbitragem económica, técnica e estratégica para decidir se um componente ou processo deve ser fabricado internamente ou comprado a fornecedores.',
      functioning: [
        'Avaliar criticidade de propriedade intelectual e diferenciação perante o cliente.',
        'Comparar custo completo interno (incluindo setup, OEE real e capital) vs custo total externo (TCO + risco transporte).',
        'Considerar capacidade do gargalo interno e sazonalidade da procura.',
        'Rever a decisão anualmente face à evolução de volumes e preços.',
      ],
      example:
        'Subcontratação de peças simples de baixa margem libertou horas numa fresadora gargalo, aumentando o lucro operacional anual em +140 k€.',
      benefits: [
        'Alocação inteligente do Capex e máquinas internas',
        'Proteção do know-how diferenciador',
        'Conversão de custos fixos em variáveis nos picos',
        'Melhoria direta do retorno sobre ativos (ROCE)',
      ],
    },
    fr: {
      title: 'Arbitrage Make or Buy (Faire ou Faire Faire)',
      definition:
        'Décision stratégique et économique visant à déterminer s’il est plus rentable et sûr de produire un sous-ensemble en interne ou de le sous-traiter.',
      functioning: [
        'Évaluer la criticité du savoir-faire et le risque de perte de compétence.',
        'Comparer coût complet interne réel (TRS, réglages, BFR) vs TCO externe (transport, qualité, droits).',
        'Analyser la saturation des machines goulots internes.',
        'Réévaluer périodiquement selon les volumes et taux de change.',
      ],
      example:
        'Externalisation de pièces simples à faible valeur ajoutée pour libérer 600 h sur centre d’usinage goulot : +140 k€ d’EBITDA net.',
      benefits: [
        'Optimisation de la charge des actifs critiques',
        'Protection des procédés cœurs de métier',
        'Variabilisation des pics de charge',
        'Amélioration du ROCE industriel',
      ],
    },
  },
  {
    id: 37,
    cat: 'prod',
    pt: {
      title: 'Estratégias Produtivas: MTS, ATO, MTO, ETO',
      definition:
        'Posicionamento estratégico do ponto de desacoplamento cliente-fábrica (Make-to-Stock, Assemble-to-Order, Make-to-Order, Engineer-to-Order) segundo prazo exigido e personalização.',
      functioning: [
        'MTS (Stock): produtos padrão de alta rotação e prazo imediato.',
        'ATO (Montagem sob Encomenda): módulos comuns em stock e configuração final rápida.',
        'MTO / ETO (Fabrico/Engenharia sob Encomenda): alta personalização com engenharia e aprovisionamento dedicados.',
        'Evitar aplicar regras MTS em referências lentas que geram stock morto.',
      ],
      example:
        'Conversão de 400 variantes finais em MTS para 35 módulos base em ATO reduziu o stock acabado em 48% mantendo prazo de entrega de 48 h.',
      benefits: [
        'Redução drástica de stock obsoleto',
        'Prazo comercial competitivo com variedade',
        'Alinhamento correto do planeamento MRP/Kanban',
        'Melhor utilização da capacidade fabril',
      ],
    },
    fr: {
      title: 'Stratégies de Flux : MTS, ATO, MTO, ETO',
      definition:
        'Positionnement du point de découplage entre prévisions et commandes fermes (Make-to-Stock, Assemble-to-Order, Make-to-Order, Engineer-to-Order).',
      functioning: [
        'MTS : articles standards à forte rotation et délai client court.',
        'ATO : sous-ensembles stockés en commun puis assemblés à la commande.',
        'MTO / ETO : fabrication ou conception spécifique déclenchée par commande ferme.',
        'Segmenter le portefeuille pour ne pas stocker à tort des références lentes.',
      ],
      example:
        'Passage de 400 références finies en MTS vers 35 modules ATO : -48 % de stock fini pour un délai client maintenu à 48 h.',
      benefits: [
        'Réduction massive des stocks dormants',
        'Délai court malgré la diversité produit',
        'Paramétrage ERP juste par famille',
        'Libération de trésorerie durable',
      ],
    },
  },
  {
    id: 38,
    cat: 'prod',
    pt: {
      title: 'Just-in-Time (JAT) — Fluxo Sincronizado',
      definition:
        'Sistema de produção que entrega exatamente a peça certa, na quantidade certa e no momento exato em que o cliente ou posto seguinte precisa.',
      functioning: [
        'Apoiar-se em 3 pilares: Takt Time, Fluxo Contínuo (One-Piece Flow) e Sistema Puxado.',
        'Exigir fornecedores fiáveis em entregas curtas e qualidade garantida.',
        'Estabilizar primeiro o plano de produção (Heijunka) e tempos de troca (SMED).',
        'Dimensionar buffers de segurança inteligentes apenas onde o risco é real.',
      ],
      example:
        'Entrega sequenciada de subconjuntos de bancos a cada 2 horas na linha de montagem reduziu a área de armazenagem em 62%.',
      benefits: [
        'Redução radical de espaços e movimentações',
        'Deteção imediata de problemas de qualidade',
        'Capital circulante otimizado ao mínimo seguro',
        'Alta velocidade de resposta ao mercado',
      ],
    },
    fr: {
      title: 'Le Juste-à-Temps (JAT / JIT)',
      definition:
        'Organisation de production visant à fournir exactement le bon article, dans la bonne quantité, au moment précis du besoin réel.',
      functioning: [
        'S’appuyer sur 3 piliers : Takt Time, Flux continu (pièce à pièce) et Flux tiré.',
        'Sécuriser en amont la fiabilité machine (TPM) et les changements rapides (SMED).',
        'Lisser le carnet de fabrication (Heijunka) pour éviter les à-coups.',
        'Conserver des tampons ciblés sur les aléas non encore maîtrisés.',
      ],
      example:
        'Livraison synchrone toutes les 2 heures au bord de ligne : -62 % de surface de stockage atelier et -40 % d’en-cours.',
      benefits: [
        'Compression des surfaces et manutentions',
        'Mise en évidence immédiate des défauts',
        'Réduction forte du BFR',
        'Réactivité commerciale accrue',
      ],
    },
  },
  {
    id: 39,
    cat: 'prod',
    pt: {
      title: 'AMDEC / FMEA — Análise Preventiva de Falhas',
      definition:
        'Método preventivo estruturado para identificar modos de falha potenciais de um produto ou processo, calcular a criticidade (IPR = G × O × D) e agir antes da avaria ou defeito.',
      functioning: [
        'Listar cada função/etapa do processo ou equipamento.',
        'Identificar modos de falha potenciais, efeitos no cliente e causas.',
        'Cotar Gravidade (G), Ocorrência (O) e Deteção (D) de 1 a 10 (IPR = G×O×D).',
        'Lançar ações preventivas em todos os riscos críticos ou Gravidade ≥ 9.',
      ],
      example:
        'AMDEC processo antes do lançamento de nova linha farmacêutica detetou falha potencial de selagem térmica (IPR 240) e instalou alarme redundante antes da validação.',
      benefits: [
        'Qualidade e fiabilidade concebidas a montante',
        'Evita custos milionários de recolha ou retrabalho',
        'Requisito normativo chave (ISO 9001 / IATF)',
        'Memória técnica viva das equipas de engenharia',
      ],
    },
    fr: {
      title: 'AMDEC (FMEA) — Analyse Préventive des Défaillances',
      definition:
        'Méthode préventive recensant les modes de défaillance potentiels d’un produit, procédé ou moyen, évalués par criticité (IPR = G × O × D) afin d’agir avant l’incident.',
      functioning: [
        'Décomposer chaque étape du procédé ou composant critique.',
        'Identifier les défaillances possibles, effets clients et causes probables.',
        'Coter Gravité (G), Occurrence (O) et Non-Détection (D) ; calculer IPR.',
        'Déployer des actions réduisant d’abord l’occurrence puis améliorant la détection.',
      ],
      example:
        'AMDEC procédé avant mise en service d’une ligne stérile : correction préventive d’un risque de thermoscellage (IPR 240) avant qualification.',
      benefits: [
        'Prévention des défauts dès la conception',
        'Évitement de rappels ou non-conformités majeures',
        'Conformité IATF / Pharma / Aéronautique',
        'Capitalisation technique partagée',
      ],
    },
  },
  {
    id: 40,
    cat: 'prod',
    pt: {
      title: 'Manutenção MBF / RCM (Centrada na Fiabilidade)',
      definition:
        'Metodologia de engenharia de manutenção que adapta a estratégia (Preventiva sistemática, Condicional, Preditiva ou Corretiva) à criticidade real de cada componente.',
      functioning: [
        'Classificar equipamentos em A (Crítico/Gargalo), B (Importante) e C (Secundário).',
        'Aplicar manutenção preditiva (vibração, termografia, óleo) em ativos Classe A.',
        'Definir preventivas simples ou substituição após falha em ativos Classe C redundantes.',
        'Eliminar tarefas preventivas inúteis que não reduzem risco nem aumentam vida útil.',
      ],
      example:
        'Revisão RCM de 120 gamas preventivas numa fábrica química reduziu em 28% as horas de manutenção programada e diminuiu as avarias críticas em 45%.',
      benefits: [
        'Fim do sobre-custo de manutenção excessiva',
        'Fiabilidade máxima nos ativos gargalo',
        'Alocação ótima das equipas técnicas',
        'Previsibilidade do orçamento de manutenção',
      ],
    },
    fr: {
      title: 'Maintenance MBF / RCM (Fiabilité)',
      definition:
        'Méthode d’ingénierie adaptant précisément la politique de maintenance (prédictive, conditionnelle, systématique ou corrective) à la criticité réelle de chaque organe.',
      functioning: [
        'Hiérarchiser le parc machine en criticité A (goulot/sécurité), B et C.',
        'Déployer la surveillance conditionnelle (vibratoire, thermographie) sur les actifs A.',
        'Simplifier ou passer en correctif maîtrisé les organes C sans impact client.',
        'Supprimer les interventions systématiques inutiles générant des pannes post-arrêt.',
      ],
      example:
        'Refonte RCM sur 120 gammes préventives : -28 % de charge préventive inutile tout en divisant par deux les pannes critiques.',
      benefits: [
        'Optimisation directe du budget maintenance',
        'Disponibilité maximale des goulots',
        'Ciblage juste des techniciens spécialisés',
        'Réduction des pannes induites par démontage excessif',
      ],
    },
  },
  {
    id: 41,
    cat: 'prod',
    pt: {
      title: 'MTBF, MTTR & MTTF — Fiabilidade & Reparabilidade',
      definition:
        'Trio de indicadores fundamentais de manutenção: Tempo Médio Entre Avarias (MTBF), Tempo Médio de Reparação (MTTR) e Tempo Médio Até à Falha para componentes não reparáveis (MTTF).',
      functioning: [
        'MTBF = Tempo Total de Marcha / Número de Avarias (mede a fiabilidade).',
        'MTTR = Tempo Total de Paragem por Avaria / Número de Avarias (mede a eficácia de intervenção).',
        'Atacar o MTBF via causas raiz e preventiva; atacar o MTTR via peças disponíveis, acesso e diagnóstico.',
        'Monitorizar evolução mensal nas 5 máquinas mais críticas (Top 5 Bad Actors).',
      ],
      example:
        'Criação de kit de peças de desgaste junto à máquina crítica reduziu o MTTR de 95 min para 28 min em 6 semanas.',
      benefits: [
        'Distinção clara entre fiabilidade e rapidez de reparação',
        'Dimensionamento racional do stock de peças de reserva',
        'Eliminação progressiva das avarias crónicas',
        'Base objetiva para avaliação técnica de máquinas',
      ],
    },
    fr: {
      title: 'MTBF, MTTR & MTTF — Fiabilité & Maintenabilité',
      definition:
        'Indicateurs piliers de la maintenance : Temps Moyen Entre Pannes (MTBF), Temps Moyen de Réparation (MTTR) et Durée Moyenne avant Défaillance (MTTF).',
      functioning: [
        'MTBF = Temps de fonctionnement / Nombre de pannes (fiabilité intrinsèque).',
        'MTTR = Temps total d’arrêt panne / Nombre de pannes (réactivité et accessibilité).',
        'Améliorer le MTBF par éradication des causes ; réduire le MTTR par pièces à proximité et gammes.',
        'Suivre mensuellement le Top 5 des équipements pénalisants.',
      ],
      example:
        'Mise en place d’un kit de pièces d’usure en bord de machine goulot : MTTR abaissé de 95 min à 28 min en 6 semaines.',
      benefits: [
        'Pilotage distinct de la fiabilité et de la réparabilité',
        'Ajustement rationnel du stock de pièces détachées',
        'Traitement prioritaire des pannes répétitives',
        'Objectivation des choix de renouvellement parc',
      ],
    },
  },
  {
    id: 42,
    cat: 'prod',
    pt: {
      title: 'TPM — Manutenção Produtiva Total',
      definition:
        'Sistema global de manutenção participativa visando Zero Avarias, Zero Defeitos e Zero Acidentes ao unir Operadores (Manutenção Autónoma) e Técnicos Especializados.',
      functioning: [
        'Nível 1 (Limpeza & Inspeção): operadores limpam, lubrificam e detetam folgas (etiquetas de anomalia).',
        'Manutenção Planeada: técnicos tratam intervenções complexas e fiabilização.',
        'Melhoria Focada: equipas conjuntas eliminam perdas crónicas de OEE.',
        'Medir redução de avarias imprevistas e taxa de conclusão de etiquetas.',
      ],
      example:
        'Implementação do Pilar 1 (Manutenção Autónoma) em 3 linhas de embalagem reduziu avarias imprevistas em 52% em 4 meses.',
      benefits: [
        'Fim da fronteira rígida Produção vs Manutenção',
        'Aumento sustentado de 8 a 15 pontos de OEE',
        'Prolongamento da vida útil dos ativos industriais',
        'Redução de custos de emergência e horas extras',
      ],
      resources: [
        {
          book: 'Introduction to TPM',
          author: 'Seiichi Nakajima',
          note: 'Obra seminal do fundador da metodologia TPM industrial.',
        },
      ],
    },
    fr: {
      title: 'TPM — Total Productive Maintenance',
      definition:
        'Démarche globale visant Zéro Panne, Zéro Défaut et Zéro Accident en associant maintenance autonome de premier niveau par les opérateurs et expertise technique.',
      functioning: [
        'Maintenance Autonome : nettoyage-inspection, resserrage, graissage et pose d’étiquettes anomalies.',
        'Maintenance Planifiée : prise en charge des interventions complexes et fiabilisation.',
        'Amélioration Ciblée : groupes mixtes Production/Maintenance sur les pertes TRS.',
        'Suivre le taux de clôture des étiquettes et la baisse des pannes subies.',
      ],
      example:
        'Déploiement de la maintenance autonome sur 3 lignes de conditionnement : -52 % de pannes imprévues en 4 mois.',
      benefits: [
        'Disparition du clivage Production / Maintenance',
        'Gain durable de +8 à +15 points de TRS',
        'Allongement de la durée de vie des équipements',
        'Baisse des interventions d’urgence coûteuses',
      ],
      resources: [
        {
          book: 'Introduction to TPM',
          author: 'Seiichi Nakajima',
          note: 'Ouvrage fondateur expliquant les piliers de la TPM.',
        },
      ],
    },
  },
  {
    id: 43,
    cat: 'prod',
    pt: {
      title: 'Árvore das Causas (Segurança & Incidentes)',
      definition:
        'Método lógico e não punitivo de investigação de acidentes de trabalho ou incidentes críticos reconstituindo todos os factos que permitiram o evento.',
      functioning: [
        'Recolher exclusivamente factos observáveis no local o mais cedo possível (sem opiniões).',
        'Construir a árvore regressiva: para cada facto, perguntar o que foi necessário acontecer antes.',
        'Testar as ligações lógicas (conjunção e disjunção).',
        'Escolher ações preventivas técnicas e organizacionais sobre os ramos controláveis.',
      ],
      example:
        'Queda em cais de carga revelou falta de iluminação, pavimento húmido e ausência de calço de bloqueio: 3 ações físicas implementadas em 48 h.',
      benefits: [
        'Prevenção real de acidentes graves',
        'Abordagem objetiva focada em condições e não em culpa',
        'Participação ativa dos representantes e equipas',
        'Conformidade exemplar em inspeções HSE',
      ],
    },
    fr: {
      title: 'Arbre des Causes — Analyse d’Accidents & Incidents',
      definition:
        'Méthode rigoureuse et non culpabilisante d’analyse d’accidents ou presqu’accidents reconstituant l’enchaînement factuel des conditions ayant mené à l’événement.',
      functioning: [
        'Relever à chaud uniquement des faits vérifiés (Individu, Tâche, Matériel, Milieu).',
        'Remonter de l’accident vers l’amont en vérifiant chaque lien logique nécessaire.',
        'Identifier les facteurs sur lesquels l’entreprise peut agir techniquement.',
        'Déployer et auditer les mesures de prévention durables.',
      ],
      example:
        'Glissade sur quai : l’arbre des causes a mis en évidence éclairage défaillant, fuite toiture et absence de cale roue — 3 mesures corrigées sous 48 h.',
      benefits: [
        'Prévention efficace des récidives graves',
        'Analyse factuelle sans recherche de coupable',
        'Engagement fort des équipes sécurité',
        'Conformité réglementaire HSE exemplaire',
      ],
    },
  },
  {
    id: 44,
    cat: 'supply',
    pt: {
      title: 'Arquitetura Global da Supply Chain',
      definition:
        'Integração coordenada dos fluxos físicos, de informação e financeiros, desde o fornecedor de matéria-prima até à entrega ao cliente final e logística inversa.',
      functioning: [
        'Sincronizar previsão de vendas, aprovisionamento, fabrico e distribuição.',
        'Eliminar decisões em silo (Compras a comprar em massa vs Logística sem espaço).',
        'Gerir o triângulo permanente: Nível de Serviço (OTIF), Custo Logístico e Capital em Stock.',
        'Medir a cadeia ponta-a-ponta com um único conjunto de objetivos.',
      ],
      example:
        'Coordenação mensal S&OP entre Compras, Produção e Logística reduziu ruturas de matéria-prima em 70% e baixou fretes urgentes em 85%.',
      benefits: [
        'Visibilidade completa de ponta a ponta',
        'Redução do efeito chicote (Bullwhip Effect)',
        'Fim dos custos ocultos entre departamentos',
        'Vantagem competitiva em prazo e fiabilidade',
      ],
      resources: [
        {
          book: 'Supply Chain Management: Strategy, Planning, and Operation',
          author: 'Sunil Chopra',
          note: 'Referência académica e prática sobre desenho e coordenação de cadeias logísticas.',
        },
      ],
    },
    fr: {
      title: 'Architecture Globale de la Supply Chain',
      definition:
        'Pilotage intégré des flux physiques, d’information et financiers, des fournisseurs amont jusqu’au client final et retours.',
      functioning: [
        'Aligner prévisions commerciales, approvisionnements, production et transport.',
        'Supprimer les silos (achats en gros volumes sans prise en compte du coût de stockage).',
        'Arbitrer en permanence entre Taux de service (OTIF), Coûts logistiques et BFR stock.',
        'Éviter l’effet coup de fouet (Bullwhip Effect) en partageant la demande réelle.',
      ],
      example:
        'Synchronisation mensuelle Achats / Usine / Transport : -70 % de ruptures composants et -85 % de transports express subis.',
      benefits: [
        'Maîtrise transversale des flux',
        'Compression du BFR global',
        'Éradication des surcoûts d’urgence',
        'Fiabilité de livraison perçue par le client',
      ],
      resources: [
        {
          book: 'Supply Chain Management: Strategy, Planning, and Operation',
          author: 'Sunil Chopra',
          note: 'Ouvrage de référence sur la conception et l’équilibrage des réseaux logistiques.',
        },
      ],
    },
  },
  {
    id: 45,
    cat: 'supply',
    pt: {
      title: 'FIFO, LIFO & FEFO — Regras de Rotação de Stock',
      definition:
        'Regras rigorosas de saída de stock para garantir integridade do produto, rastreabilidade de lotes e prevenção de obsolescência ou caducidade.',
      functioning: [
        'FIFO (First In, First Out): o primeiro lote a entrar é o primeiro a sair (padrão industrial e qualidade).',
        'FEFO (First Expired, First Out): sai primeiro o lote com validade mais próxima (obrigatório em agroalimentar, química e pharma).',
        'LIFO (Last In, First Out): reservado apenas a cargas a granel ou empilhamento sem data de validade.',
        'Garantir FIFO/FEFO fisicamente através de racks dinâmicos ou pistas com marcação visual.',
      ],
      example:
        'Instalação de prateleiras dinâmicas por gravidade (Flow Rack) eliminou 100% das quebras por validade ultrapassada (-65 k€/ano).',
      benefits: [
        'Zero quebras por caducidade ou envelhecimento',
        'Rastreabilidade limpa por lote em caso de recolha',
        'Redução do tempo de escolha pelo operador',
        'Cumprimento de auditorias IFS / BRC / GMP',
      ],
    },
    fr: {
      title: 'FIFO, LIFO & FEFO — Règles de Rotation des Stocks',
      definition:
        'Règles strictes d’ordonnancement des prélèvements garantissant fraîcheur produit, traçabilité des lots et maîtrise de l’obsolescence.',
      functioning: [
        'FIFO (Premier entré, premier sorti) : règle standard pour maîtriser le vieillissement.',
        'FEFO (Premier périmé, premier sorti) : impératif en agroalimentaire, chimie et pharmacie.',
        'LIFO (Dernier entré, premier sorti) : limité au stockage de masse sans péremption.',
        'Matérialiser physiquement le FIFO par racks dynamiques ou couloirs dédiés.',
      ],
      example:
        'Passage en racks dynamiques gravitaires sur produits frais : suppression complète des destructions pour DLC dépassée (65 k€/an économisés).',
      benefits: [
        'Zéro perte par péremption évitable',
        'Traçabilité lot sans faille',
        'Suppression des erreurs de prélèvement',
        'Conformité IFS / BRC / GMP',
      ],
    },
  },
  {
    id: 46,
    cat: 'supply',
    pt: {
      title: 'As 6 Funções Económicas do Stock',
      definition:
        'Análise funcional que distingue o stock útil (ciclo, segurança, antecipação sazonal, trânsito, especulativo) do stock morto resultante de falta de coordenação.',
      functioning: [
        'Stock de Ciclo: resulta do tamanho do lote de compra ou fabrico.',
        'Stock de Segurança: absorve variabilidade de procura ou atrasos de fornecedores.',
        'Stock Sazonal/Antecipação: suaviza picos de procura superiores à capacidade.',
        'Auditar todo o stock existente atribuindo-lhe uma das 6 funções; eliminar o restante.',
      ],
      example:
        'Auditoria a 3,4 M€ de inventário revelou 950 k€ de stock sem função económica (lotes mínimos obsoletos e erros de parâmetros ERP).',
      benefits: [
        'Libertação massiva de tesouraria (Cash)',
        'Política de inventário racional por família',
        'Redução de custos de armazenagem e seguros',
        'Menor exposição a obsolescência',
      ],
    },
    fr: {
      title: 'Les 6 Fonctions Économiques du Stock',
      definition:
        'Grille de diagnostic distinguant le stock légitime (cycle, sécurité, anticipation, transit, découplage, opportunité) du stock injustifié issu des dysfonctionnements.',
      functioning: [
        'Stock de cycle : lié aux tailles de lots d’achat ou de fabrication.',
        'Stock de sécurité : tampon contre l’incertitude de demande ou de délai.',
        'Stock d’anticipation : lissage saisonnier ou préparation d’arrêt technique.',
        'Chiffrer chaque euro en stock : tout ce qui ne relève pas d’une fonction claire doit être purgé.',
      ],
      example:
        'Audit d’un stock de 3,4 M€ identifiant 950 k€ de surstock sans justification économique due à des paramètres ERP figés depuis 5 ans.',
      benefits: [
        'Libération directe de BFR et trésorerie',
        'Pilotage différencié par catégorie',
        'Baisse des coûts de possession et manutention',
        'Réduction du risque d’obsolescence',
      ],
    },
  },
  {
    id: 47,
    cat: 'supply',
    pt: {
      title: 'Custo Real de Posse de Stock (Holding Cost)',
      definition:
        'Cálculo financeiro completo do custo anual de manter inventário em armazém — geralmente entre 18% e 28% do valor do stock por ano.',
      functioning: [
        'Somar: custo do capital imobilizado (WACC/juros) + espaço/energia + seguro + mão de obra de movimentação.',
        'Adicionar quebras, avarias de manuseamento, obsolescência e inventários.',
        'Dividir o total anual pelo valor médio de stock para obter a taxa real (%).',
        'Utilizar esta taxa real nas decisões de lotes económicos e descontos de compra.',
      ],
      example:
        'Um desconto de 3% para comprar 12 meses de consumo destrói valor líquido quando o custo real de posse de stock é de 22% ao ano.',
      benefits: [
        'Impede falsas poupanças de compra por volume',
        'Sensibiliza Compras e Vendas para o custo do stock',
        'Melhora a rentabilidade líquida e geração de Cash',
        'Justifica investimentos em SMED e fluxo puxado',
      ],
    },
    fr: {
      title: 'Coût Réel de Possession du Stock',
      definition:
        'Calcul financier complet de ce que coûte réellement la détention d’un stock sur un an — typiquement 18 % à 28 % de la valeur immobilisée.',
      functioning: [
        'Additionner : coût du capital (WACC) + m²/énergie + assurances + manutention.',
        'Intégrer démarque, casse, dépréciation et obsolescence.',
        'Diviser le total annuel par le stock moyen valorisé.',
        'Imposer ce taux réel dans les calculs de quantité économique et remises volume.',
      ],
      example:
        'Accepter une remise achat de 3 % contre 12 mois de stock détruit de la valeur dès lors que la possession coûte 22 % par an.',
      benefits: [
        'Arbitrage financier lucide sur les achats de masse',
        'Alignement Achats / Finance sur le BFR',
        'Justification chiffrée des réductions de lots',
        'Amélioration directe du cash-flow libre',
      ],
    },
  },
  {
    id: 48,
    cat: 'supply',
    pt: {
      title: 'Unidades Logísticas, Paletização & Transporte',
      definition:
        'Otimização da cadeia de embalamento (Unidade de Venda → Caixa → Palete → Camião/Contentor) para maximizar taxa de enchimento e evitar danos em trânsito.',
      functioning: [
        'Normalizar paletes (EUR-EPAL 800×1200 mm ou ISO 1000×1200 mm) segundo mercado destino.',
        'Otimizar altura e padrão de empilhamento para atingir >90% de enchimento de camião.',
        'Evitar sobre-embalamento e transportes com ar (otimização volumétrica).',
        'Controlar peso por eixo, estabilidade de filme retrátil e etiquetas SSCC.',
      ],
      example:
        'Reconfiguração do plano de paletização de 48 para 60 caixas por palete reduziu em 20% o número de camiões anuais expedidos (-180 k€/ano).',
      benefits: [
        'Redução direta da fatura de transporte',
        'Diminuição de avarias e reclamações em trânsito',
        'Menor pegada de carbono por unidade expedida',
        'Receção mais rápida nos armazéns clientes',
      ],
    },
    fr: {
      title: 'Unités Logistiques, Palettisation & Transport',
      definition:
        'Optimisation des conditionnements imbriqués (UVC → Colis → Palette → Camion/Conteneur) pour maximiser le taux de remplissage et protéger les produits.',
      functioning: [
        'Standardiser les formats palettes (EUR 800×1200 ou ISO 1000×1200) selon les réseaux.',
        'Calculer les plans de palettisation pour dépasser 90 % de remplissage utile.',
        'Supprimer le vide transporté et optimiser le poids volumétrique.',
        'Garantir filmage, protection d’angles et étiquetage GS1/SSCC lisible.',
      ],
      example:
        'Nouveau plan de palettisation passant de 48 à 60 colis par palette : -20 % de camions expédiés sur l’année (-180 k€ de fret).',
      benefits: [
        'Économie directe sur les coûts de transport',
        'Chute de la casse durant le transit',
        'Baisse des émissions CO₂ à la tonne transportée',
        'Fluidité aux quais de réception clients',
      ],
    },
  },
  {
    id: 49,
    cat: 'supply',
    pt: {
      title: 'Taxa de Serviço Logístico (OTIF)',
      definition:
        'Indicador supremo de fiabilidade perante o cliente (On-Time In-Full): mede a percentagem de encomendas entregues na data prometida E na quantidade e qualidade completas.',
      functioning: [
        'OTIF = Encomendas Entregues no Prazo × Encomendas Completas × Sem Defeito.',
        'Medir na data solicitada pelo cliente (OTIF Request) e na data confirmada (OTIF Promise).',
        'Não mascarar falhas através de entregas parciais faturadas como conformes.',
        'Analisar diariamente em Pareto os motivos das falhas de OTIF (stock, transporte, produção).',
      ],
      example:
        '92% no prazo × 93% completas = OTIF real de apenas 85,5%. Foco nas 5 causas principais elevou o OTIF para 97,8% em 12 semanas.',
      benefits: [
        'Fidelização e retenção de grandes contas',
        'Eliminação de penalizações logísticas de retalho',
        'Redução drástica de telefonemas e gestão de reclamações',
        'Visão fiel da experiência real do cliente',
      ],
    },
    fr: {
      title: 'Taux de Service Logistique (OTIF)',
      definition:
        'Indicateur clé de performance perçue client (On-Time In-Full) mesurant la part des commandes livrées à l’heure promise, en quantité intégrale et conformes.',
      functioning: [
        'Calcul strict : une commande livrée complète mais en retard, ou à l’heure mais incomplète, vaut 0 en OTIF.',
        'Mesurer face à la date demandée client et face à la date confirmée.',
        'Traiter en Pareto quotidien les causes racines de non-OTIF.',
        'Inclure la fiabilité transport et litiges qualité à la réception.',
      ],
      example:
        '92 % à l’heure × 93 % complet = 85,5 % d’OTIF réel. Plan ciblé sur 5 causes racines : remontée à 97,8 % en 12 semaines.',
      benefits: [
        'Confiance commerciale et gains de parts de marché',
        'Suppression des pénalités de retard grande distribution',
        'Baisse du temps passé au service client en litiges',
        'Mesure sans fard de la promesse tenue',
      ],
    },
  },
  {
    id: 50,
    cat: 'supply',
    pt: {
      title: 'Análise ABC (Lei de Pareto 80/20)',
      definition:
        'Segmentação de referências, fornecedores ou clientes por ordem decrescente de impacto no consumo, margem ou faturação para diferenciar regras de gestão.',
      functioning: [
        'Classe A (~20% dos códigos = 80% do valor): controlo rígido, contagem frequente, localização próxima dos cais.',
        'Classe B (~30% dos códigos = 15% do valor): gestão intermédia automatizada.',
        'Classe C (~50% dos códigos = 5% do valor): reposição simples (Two-Bin/Kanban) ou encomenda sob pedido.',
        'Atualizar a classificação a cada 6 meses.',
      ],
      example:
        'Reorganização do armazém colocando os 180 artigos Classe A nos primeiros corredores reduziu as distâncias percorridas pelos preparadores em 42%.',
      benefits: [
        'Concentração de energia onde está 80% do valor',
        'Otimização imediata da implantação do armazém',
        'Simplificação da gestão dos artigos Classe C',
        'Redução de erros de inventário nos itens críticos',
      ],
    },
    fr: {
      title: 'Analyse ABC (Loi de Pareto 80/20)',
      definition:
        'Segmentation des références, fournisseurs ou clients selon leur contribution décroissante au chiffre d’affaires ou aux sorties afin d’adapter l’effort de pilotage.',
      functioning: [
        'Classe A (~20 % des SKU = 80 % de la valeur) : suivi serré, implantations proches des quais.',
        'Classe B (~30 % des SKU = 15 % de la valeur) : pilotage automatisé standard.',
        'Classe C (~50 % des SKU = 5 % de la valeur) : gestion simplifiée (double bac ou à la commande).',
        'Recalculer les classes deux fois par an.',
      ],
      example:
        'Réimplantation des 180 références A en zone chaude proche expédition : -42 % de kilomètres parcourus par les préparateurs.',
      benefits: [
        'Focalisation du contrôle sur 80 % des enjeux',
        'Gains immédiats de productivité entrepôt',
        'Allégement administratif des petites références',
        'Fiabilité de stock accrue sur les produits moteurs',
      ],
    },
  },
  {
    id: 51,
    cat: 'supply',
    pt: {
      title: 'Classificação ABC-XYZ (Valor × Regularidade)',
      definition:
        'Cruzamento do peso económico (ABC) com a previsibilidade/volatilidade da procura (X: regular, Y: variável/sazonal, Z: errática) para definir a política exata de stock.',
      functioning: [
        'AX / BX: consumo estável — candidatos ideais a Fluxo Puxado / JIT / entregas frequentes com stock mínimo.',
        'AY / BY: variações sazonais previsíveis — stock de segurança calculado estatisticamente.',
        'CZ: baixo valor e procura errática — candidatar a fabrico sob encomenda (MTO) ou eliminação de catálogo.',
        'Definir matriz de parâmetros distinta no ERP para cada uma das 9 células.',
      ],
      example:
        'A passagem de 620 referências CZ de stock permanente para fornecimento sob encomenda (MTO) libertou 310 k€ de caixa sem impactar o OTIF.',
      benefits: [
        'Política científica contra regras únicas cegas',
        'Redução de ruturas nos itens AX e de excessos nos Z',
        'Racionalização objetiva do portfólio de produtos',
        'Parâmetros ERP verdadeiramente calibrados',
      ],
    },
    fr: {
      title: 'Classification ABC-XYZ (Valeur × Volatilité)',
      definition:
        'Matrice à 9 cases croisant l’importance économique (ABC) et la variabilité de la demande (X régulier, Y saisonnier, Z erratique) pour calibrer les stocks.',
      functioning: [
        'AX / BX : demande stable — flux tendu, réapprovisionnements fréquents et faible stock.',
        'AY / BY : demande fluctuante — prévisions ajustées et stock de sécurité calculé.',
        'CZ : faible rotation et demande aléatoire — bascule en MTO ou rationalisation catalogue.',
        'Paramétrer l’ERP selon chacune des 9 combinaisons.',
      ],
      example:
        'Passage de 620 références CZ du stock permanent vers l’achat à la commande : 310 k€ de trésorerie libérés sans baisse de service.',
      benefits: [
        'Fin des règles uniformes inadaptées',
        'Moins de ruptures sur les produits réguliers',
        'Purge rationnelle de la longue traîne dormante',
        'Paramétrage ERP fiable et justifiable',
      ],
    },
  },
  {
    id: 52,
    cat: 'supply',
    pt: {
      title: 'Fluxo Empurrado (Push) vs Fluxo Puxado (Pull)',
      definition:
        'Comparação entre produzir com base em previsões de longo prazo (Push / MRP) versus desencadear produção/reposição pelo consumo real do cliente (Pull / Kanban).',
      functioning: [
        'Push: adequado quando prazos de compra excedem o prazo aceite pelo cliente.',
        'Pull: limita fisicamente o nível máximo de WIP e adapta a fábrica às vendas reais.',
        'Modelo Híbrido: MRP para planear capacidade/compras de ciclo longo + Pull na execução diária de oficina.',
        'Impedir a criação de ordens de fabrico sem capacidade ou material disponível.',
      ],
      example:
        'Substituição do lançamento semanal cego em Push por quadro Pull na montagem final reduziu o stock em curso de 18 para 5 dias.',
      benefits: [
        'Redução drástica de inventários intermédios',
        'Aumento da velocidade de resposta a alterações',
        'Menor distorção por previsões falhadas',
        'Fábrica visualmente mais limpa e controlável',
      ],
    },
    fr: {
      title: 'Flux Poussés (Push) vs Flux Tirés (Pull)',
      definition:
        'Opposition entre pilotage par prévisions (flux poussé MRP) et déclenchement par la consommation aval réelle (flux tiré Kanban/CONWIP).',
      functioning: [
        'Flux poussé : nécessaire pour les approvisionnements à délai long via MRP.',
        'Flux tiré : plafonne les en-cours atelier et aligne l’exécution sur la vente réelle.',
        'Approche hybride : MRP pour l’anticipation capacité/matière + tiré pour l’ordonnancement quotidien.',
        'Ne jamais lancer un ordre en atelier sans disponibilité matière et capacité.',
      ],
      example:
        'Passage d’un lancement hebdomadaire poussé vers un pilotage tiré en assemblage final : en-cours réduits de 18 jours à 5 jours.',
      benefits: [
        'Compression majeure des en-cours atelier',
        'Réactivité accrue face aux aléas commerciaux',
        'Moindre dépendance aux erreurs de prévision',
        'Fluidité visuelle des allées de production',
      ],
    },
  },
  {
    id: 53,
    cat: 'supply',
    pt: {
      title: 'Processos Fundamentais de Gestão de Armazém',
      definition:
        'Cadeia disciplinada das 5 operações físicas de armazém (Receção, Arrumação, Armazenagem, Preparação/Picking, Expedição) garantindo exatidão de stock >99,5%.',
      functioning: [
        'Receção: conferência quantitativa/qualitativa imediata + bloqueio de desvios no cais.',
        'Arrumação (Put-away): endereço confirmado por leitor código barras/WMS em tempo real.',
        'Picking & Controlo: separação guiada reduzindo deslocações a vazio.',
        'Expedição: consolidação por rota e verificação documental antes do fecho do camião.',
      ],
      example:
        'Implementação de leitura de código de barras obrigatória na receção e expedição elevou a fiabilidade do stock ERP de 86% para 99,6%.',
      benefits: [
        'Eliminação de stock fantasma e atrasos de linha',
        'Rastreio em tempo real de cada palete',
        'Redução drástica de erros de expedição',
        'Maior produtividade por hora logística',
      ],
    },
    fr: {
      title: 'Processus Clés de Gestion d’Entrepôt',
      definition:
        'Maîtrise séquencée des 5 maillons entrepôt (Réception, Mise en stock, Stockage, Préparation, Expédition) garantissant une fiabilité de stock supérieure à 99,5 %.',
      functioning: [
        'Réception : contrôle physique et qualité immédiat sur quai avec mise en quarantaine des écarts.',
        'Mise en stock (Put-away) : confirmation d’adresse en temps réel.',
        'Préparation (Picking) : parcours optimisés avec validation scan.',
        'Expédition : contrôle chargement par tournée avant départ transporteur.',
      ],
      example:
        'Généralisation du scan code-barres à chaque mouvement : fiabilité de stock informatique passée de 86 % à 99,6 % en 8 semaines.',
      benefits: [
        'Disparition des écarts de stock fantômes',
        'Traçabilité immédiate des emplacements',
        'Baisse des litiges clients de livraison',
        'Productivité accrue des équipes logistiques',
      ],
    },
  },
  {
    id: 54,
    cat: 'supply',
    pt: {
      title: 'O Armazém Ideal & Zonagem (Slotting)',
      definition:
        'Implantação lógica das zonas e prateleiras segundo rotação (ABC), ergonomia e compatibilidade para minimizar deslocações que consomem 55% do tempo de picking.',
      functioning: [
        'Colocar artigos Classe A ao nível da cintura (Golden Zone) e junto dos cais de saída.',
        'Separar fisicamente fluxos de paletes completas (empilhador) de picking à caixa (peões).',
        'Agrupar artigos frequentemente comprados juntos para encurtar rotas.',
        'Garantir largura de corredor compatível com equipamentos e segurança.',
      ],
      example:
        'Re-slotting trimestral de um centro de distribuição de 6.000 m² aumentou as linhas preparadas por hora/operador em +29% sem novo software.',
      benefits: [
        'Aumento imediato da capacidade de expedição diária',
        'Redução de fadiga e lesões dorso-lombares',
        'Diminuição de colisões e avarias em estantes',
        'Aproveitamento vertical otimizado do m³',
      ],
    },
    fr: {
      title: 'L’Entrepôt Idéal & Zonage (Slotting)',
      definition:
        'Organisation spatiale des adresses de stockage selon les rotations (ABC), l’ergonomie et les compatibilités produits pour réduire les déplacements (55 % du temps de picking).',
      functioning: [
        'Placer les références A à hauteur d’homme (Golden Zone) et près des quais d’expédition.',
        'Séparer les allées chariots masse des zones de prélèvement piéton.',
        'Rapprocher les articles souvent commandés ensemble.',
        'Dimensionner largeurs d’allées et hauteurs selon les engins utilisés.',
      ],
      example:
        'Campagne de re-slotting sur un entrepôt de 6 000 m² : +29 % de lignes préparées par heure sans investissement logiciel.',
      benefits: [
        'Capacité d’expédition accrue sans embauche',
        'Amélioration directe de l’ergonomie opérateur',
        'Réduction des accrochages racks/chariots',
        'Densité de stockage optimisée',
      ],
    },
  },
  {
    id: 55,
    cat: 'supply',
    pt: {
      title: 'Configurações de Armazém: Fluxo em U vs Atravessante',
      definition:
        'Escolha arquitetónica dos cais e fluxos internos consoante o perfil de operações: receção e expedição no mesmo lado (em U) ou em fachadas opostas (atravessante/I).',
      functioning: [
        'Fluxo em U: ideal para armazéns versáteis, partilha equipamentos de cais e facilita cross-docking rápido.',
        'Fluxo Atravessante (I): indicado para altíssimos volumes e grandes unidades sem cruzamento de fluxos.',
        'Evitar cruzamentos perigosos entre empilhadores de entrada e saída.',
        'Alinhar corredores de estantes perpendicularmente ou paralelamente para minimizar curvas.',
      ],
      example:
        'Conversão de um cais congestionado para configuração em U libertou 3 portas adicionais em picos de hora de ponta sem ampliar o edifício.',
      benefits: [
        'Melhor aproveitamento dos cais e empilhadores',
        'Zero cruzamentos de risco entre entrada e saída',
        'Flexibilidade entre picos de receção e expedição',
        'Fluxo claro desde a descarga até ao carregamento',
      ],
    },
    fr: {
      title: 'Configurations d’Entrepôt : Flux en U vs Traversant',
      definition:
        'Choix d’implantation des quais et circulations internes : réception et expédition sur la même façade (flux en U) ou sur façades opposées (flux traversant en I).',
      functioning: [
        'Flux en U : mutualise les quais et chariots entre matin/après-midi et facilite le cross-docking.',
        'Flux Traversant (I) : sépare strictement amont et aval pour les flux continus massifs.',
        'Supprimer les croisements dangereux entre engins entrants et sortants.',
        'Orienter les allées pour limiter les manœuvres et temps morts.',
      ],
      example:
        'Réorganisation en U d’un entrepôt congestionné : gain de 3 portes de quai disponibles aux heures de pointe sans extension bâtiment.',
      benefits: [
        'Mutualisation optimale des quais et chariots',
        'Sécurité accrue par suppression des croisements',
        'Adaptabilité aux pointes de réception/expédition',
        'Lisibilité immédiate des zones tampons',
      ],
    },
  },
  {
    id: 56,
    cat: 'supply',
    pt: {
      title: 'KPIs de Desempenho de Armazém',
      definition:
        'Painel sintético para dirigir produtividade, qualidade de serviço, utilização de espaço e segurança logística sem sobrecarga administrativa.',
      functioning: [
        'Qualidade: Exatidão de Inventário (%) e Taxa de Preparação Sem Erros (%).',
        'Produtividade: Linhas ou Paletes preparadas por Hora-Homem e Custo Logístico por Encomenda.',
        'Tempo: Ciclo de Receção (Dock-to-Stock < 4 h) e Cumprimento de Hora de Corte.',
        'Capacidade: Taxa de Ocupação de Posições-Palete (alerta acima de 85%).',
      ],
      example:
        'Monitorização do Dock-to-Stock baixou o tempo entre descarga do camião e disponibilidade em stock de 36 horas para 3,5 horas.',
      benefits: [
        'Controlo diário da rentabilidade logística',
        'Alerta precoce antes da saturação do armazém',
        'Comparação objetiva entre turnos ou unidades',
        'Suporte claro a decisões de externalização',
      ],
    },
    fr: {
      title: 'KPIs de Performance d’Entrepôt',
      definition:
        'Tableau de bord ciblé mesurant productivité, qualité de préparation, délai de mise à disposition et saturation volumique de l’entrepôt.',
      functioning: [
        'Qualité : Fiabilité de stock (%) et Taux de colis conformes sans erreur.',
        'Productivité : Lignes préparées / heure et coût logistique par commande.',
        'Rapidité : Délai Dock-to-Stock (< 4 h) et respect des cut-off transporteurs.',
        'Capacité : Taux de remplissage des emplacements (seuil d’alerte à 85 %).',
      ],
      example:
        'Suivi quotidien du Dock-to-Stock : délai entre arrivée camion et disponibilité informatique ramené de 36 h à 3,5 h.',
      benefits: [
        'Pilotage chiffré des coûts entrepôt',
        'Anticipation avant saturation physique',
        'Comparabilité factuelle entre équipes',
        'Aide objective aux arbitrages capacitaires',
      ],
    },
  },
  {
    id: 57,
    cat: 'supply',
    pt: {
      title: 'Modos de Preparação de Encomendas (Picking)',
      definition:
        'Seleção do método ótimo de recolha (Single Order, Batch/Wave, Pick-by-Zone, Pick-to-Light) consoante tamanho médio de encomenda e volume diário de linhas.',
      functioning: [
        'Por Encomenda (Single Order): ideal para poucas encomendas com muitas linhas pesadas.',
        'Por Lote/Vaga (Batch Picking): um operador recolhe várias encomendas pequenas numa única volta.',
        'Por Zona (Pick-and-Pass): cada operador domina uma zona curta sem caminhar pelo armazém todo.',
        'Validar separação por código de barras ou voz/luz para eliminar trocas de referência.',
      ],
      example:
        'Mudança de picking unitário para Batch Picking de 8 encomendas em simultâneo duplicou a produtividade de e-commerce B2B (+95%).',
      benefits: [
        'Multiplicação da produtividade de separação',
        'Redução drástica de quilómetros caminhados',
        'Atraso mínimo nos cortes de expedição',
        'Redução de erros de envio ao cliente',
      ],
    },
    fr: {
      title: 'Modes de Préparation de Commandes (Picking)',
      definition:
        'Choix du mode de prélèvement optimal (À la commande, Par vague/Batch, Par zone, Pick-to-Light) selon le profil de commandes et la densité de lignes.',
      functioning: [
        'À la commande : adapté aux grosses commandes multi-palettes.',
        'Multi-commandes (Batch Picking) : regrouper 6 à 12 petites commandes en un seul parcours.',
        'Par zone : limiter chaque préparateur à un îlot dédié.',
        'Sécuriser par scan ou guidage visuel pour maintenir <0,2 % d’erreur.',
      ],
      example:
        'Passage en Batch Picking de 8 commandes simultanées en distribution B2B : productivité de prélèvement quasiment doublée (+95 %).',
      benefits: [
        'Gain majeur de productivité picking',
        'Baisse des déplacements inutiles',
        'Absorption aisée des pics de fin de journée',
        'Qualité d’expédition maîtrisée',
      ],
    },
  },
  {
    id: 58,
    cat: 'supply',
    pt: {
      title: 'Cross-Docking — Trânsito Sem Armazenagem',
      definition:
        'Fluxo logístico em que mercadorias recebidas nos cais de entrada são imediatamente triadas e transferidas para os cais de expedição sem entrar em prateleira.',
      functioning: [
        'Pre-alocar quantidades recebidas às encomendas clientes antes da chegada do camião.',
        'Descarregar, ler código de barras e encaminhar diretamente para a pista de saída em < 4 horas.',
        'Exige fornecedores altamente fiáveis e agendamento preciso de janelas de cais.',
        'Eliminar operações duplas de arrumação e picking.',
      ],
      example:
        'Plataforma de retalho com Cross-Docking em 35% do volume reduziu necessidade de área de estantes em 1.800 m² e cortou 2 dias no prazo loja.',
      benefits: [
        'Eliminação de custos de arrumação e picking',
        'Redução radical de tempo de trânsito e stock',
        'Frescura máxima para produtos perecíveis',
        'Menor taxa de manuseamento e avarias',
      ],
    },
    fr: {
      title: 'Cross-Docking — Transit Sans Mise en Stock',
      definition:
        'Organisation logistique transférant directement les palettes ou colis du quai de réception au quai d’expédition sous quelques heures sans passage en rack.',
      functioning: [
        'Pré-allouer informatiquement les marchandises avant l’arrivée du fournisseur.',
        'Réceptionner, contrôler/étiqueter et acheminer en zone de départ sous 2 à 4 h.',
        'Imposer une ponctualité stricte des rendez-vous transporteurs.',
        'Supprimer mise en rack, réapprovisionnement et picking intermédiaires.',
      ],
      example:
        'Bascule de 35 % des flux en cross-docking sur une plateforme régionale : économie de 1 800 m² de racks et gain de 48 h de délai.',
      benefits: [
        'Suppression des manipulations sans valeur ajoutée',
        'Compression du stock et des coûts fixes m²',
        'Fraîcheur produit maximale',
        'Moins de chocs et de casse interne',
      ],
    },
  },
  {
    id: 59,
    cat: 'supply',
    pt: {
      title: 'Alavancas de Redução de Stocks (Sem Quebrar OTIF)',
      definition:
        'Plano técnico metódico para reduzir capital imobilizado em inventário entre 20% e 40% mantendo ou melhorando a disponibilidade ao cliente.',
      functioning: [
        'Purgar primeiro o stock obsoleto e parametrizar cortes claros (Classe Z).',
        'Reduzir Lead Times de fornecedores e lotes mínimos de produção (SMED).',
        'Ajustar stocks de segurança com base estatística em vez de intuição («por via das dúvidas»).',
        'Substituir multiplicidade de armazéns locais por consolidação ou envio direto.',
      ],
      example:
        'Programa de 16 semanas numa PME industrial libertou 620 k€ em redução de stock enquanto o OTIF subiu de 91% para 96,5%.',
      benefits: [
        'Injeção imediata de liquidez na tesouraria',
        'Menos stock morto e depreciações contabilísticas',
        'Libertação de espaço físico saturado',
        'Melhoria simultânea do serviço ao cliente',
      ],
    },
    fr: {
      title: 'Leviers de Réduction des Stocks (Sans Dégrader l’OTIF)',
      definition:
        'Méthode d’ingénierie supply chain permettant de réduire de 20 % à 40 % le capital immobilisé en stock tout en augmentant le taux de service.',
      functioning: [
        'Assainir l’obsolète et stopper le stockage automatique des références CZ.',
        'Compresser les délais fournisseurs et les tailles de lots usine (SMED).',
        'Recalculer mathématiquement les stocks de sécurité (fin des marges empiriques doublées).',
        'Mutualiser la variabilité en centralisant plutôt qu’en multipliant les dépôts.',
      ],
      example:
        'Plan de 16 semaines sur un site industriel : 620 k€ de cash libérés tout en remontant l’OTIF de 91 % à 96,5 %.',
      benefits: [
        'Cash immédiat pour l’entreprise',
        'Chute des dépréciations de fin d’année',
        'Désengorgement immédiat des entrepôts',
        'Hausse simultanée du taux de disponibilité',
      ],
    },
  },
  {
    id: 60,
    cat: 'supply',
    pt: {
      title: 'Cálculo Estatístico do Stock de Segurança',
      definition:
        'Dimensionamento matemático do inventário tampão para absorver simultaneamente a volatilidade da procura e a variabilidade real dos prazos de entrega.',
      functioning: [
        'Definir o nível de serviço pretendido (Z: ex. 1,65 para 95%, 2,05 para 98%).',
        'Medir o desvio-padrão real da procura (σD) e o desvio-padrão real do prazo fornecedor (σL).',
        'Aplicar a fórmula combinada: SS = Z × √(L̄ × σD² + D̄² × σL²).',
        'Rever o cálculo trimestralmente evitando valores fixos arbitrários no ERP.',
      ],
      example:
        'Substituir «30 dias fixos para tudo» pela fórmula estatística aumentou stock apenas nos 15% críticos e cortou em 38% os restantes 85%.',
      benefits: [
        'Alocação cirúrgica do dinheiro onde há risco real',
        'Fim das ruturas em referências voláteis',
        'Eliminação de sobre-stock em artigos estáveis',
        'Justificação financeira clara perante a direção',
      ],
    },
    fr: {
      title: 'Calcul Statistique du Stock de Sécurité',
      definition:
        'Dimensionnement mathématique du tampon de protection absorbant à la fois les aléas de demande client et les écarts de délai fournisseur.',
      functioning: [
        'Choisir le taux de service cible (facteur Z : ex. 1,65 pour 95 %, 2,05 pour 98 %).',
        'Mesurer l’écart-type de la demande (σD) et l’écart-type du délai réel (σL).',
        'Appliquer : SS = Z × √(Lmoy × σD² + Dmoy² × σL²).',
        'Mettre à jour trimestriellement dans l’ERP pour éviter les paramètres figés.',
      ],
      example:
        'Remplacement de « 30 jours forfaitaires partout » par la formule statistique : protection accrue sur les 15 % risqués et -38 % de stock global.',
      benefits: [
        'Investissement stock ciblé là où est le risque',
        'Baisse forte des ruptures critiques',
        'Suppression du surstock sur références stables',
        'Méthode transparente et reproductible',
      ],
    },
  },
  {
    id: 61,
    cat: 'supply',
    pt: {
      title: 'Inventários Rotativos (Cycle Counting)',
      definition:
        'Substituição ou reforço do inventário anual paralisante através de contagens diárias curtas focadas nos artigos Classe A e nas localizações com desvios.',
      functioning: [
        'Contar itens Classe A 4 a 12 vezes/ano, Classe B 2 vezes/ano e Classe C 1 vez/ano.',
        'Desencadear contagem automática sempre que o stock teórico atinge zero ou dá erro de picking.',
        'Investigar a causa raiz de cada diferença antes de validar ajuste contabilístico.',
        'Eliminar gradualmente a paragem fabril anual de inventário geral.',
      ],
      example:
        '15 minutos diários de contagem rotativa de 20 localizações mantiveram fiabilidade de 99,7% e evitaram 2 dias anuais de fábrica fechada.',
      benefits: [
        'Zero paragem da produção ou expedições',
        'Correção imediata da origem dos erros de registo',
        'Auditoria financeira anual facilitada e fiável',
        'Maior confiança de vendas e planeamento no ERP',
      ],
    },
    fr: {
      title: 'Inventaires Tournants (Cycle Counting)',
      definition:
        'Méthode de comptage continu par petites tranches quotidiennes remplaçant l’arrêt complet d’usine tout en portant la fiabilité de stock au-delà de 99,5 %.',
      functioning: [
        'Compter les classes A 4 à 12 fois/an, B 2 fois/an et C 1 fois/an.',
        'Déclencher un comptage ciblé à chaque écart de picking ou passage à zéro.',
        'Chercher la cause racine des écarts avant de passer l’ajustement comptable.',
        'Supprimer l’inventaire général bloquant dès validation des commissaires aux comptes.',
      ],
      example:
        '15 minutes quotidiennes sur 20 emplacements ont stabilisé la fiabilité à 99,7 % et économisé 2 jours complets d’arrêt annuel.',
      benefits: [
        'Continuité totale des livraisons clients',
        'Traitement à chaud des erreurs de saisie',
        'Fiabilité certifiée pour les audits financiers',
        'Confiance restaurée dans le CBN/MRP',
      ],
    },
  },
  {
    id: 62,
    cat: 'supply',
    pt: {
      title: 'Heijunka — Nivelamento da Produção',
      definition:
        'Nivelamento simultâneo do volume diário e do mix de referências produzidas (caixa Heijunka) para estabilizar a carga nas linhas e nos fornecedores.',
      functioning: [
        'Calcular a procura média periódica e dividir em pequenos incrementos repetitivos.',
        'Alternar referências A, B e C em ciclos curtos (ex.: A-B-A-C) em vez de grandes campanhas mensais.',
        'Exige preparação SMED prévia para tornar trocas frequentes economicamente neutras.',
        'Gerir através de quadro físico ou sequência nivelada por turno.',
      ],
      example:
        'Nivelamento em ciclos diários A-B-C em vez de lotes quinzenais reduziu o stock de produto acabado em 50% e eliminou picos de hora extra.',
      benefits: [
        'Estabilização da carga sobre operadores e máquinas',
        'Redução drástica do efeito chicote a montante',
        'Disponibilidade contínua de todas as referências',
        'Redução forte de prazos de reposição',
      ],
    },
    fr: {
      title: 'Heijunka — Lissage de la Production',
      definition:
        'Lissage conjoint du volume et du mix produit sur de courts intervalles (boîte Heijunka) pour stabiliser la charge usine et fournisseurs.',
      functioning: [
        'Lisser la charge totale pour supprimer les vagues de début/fin de mois.',
        'Séquencer en petits cycles mixtes (A-B-A-C) plutôt qu’en campagnes massives.',
        'Coupler impérativement avec le SMED pour absorber la fréquence de changements.',
        'Piloter l’exécution par boîte de lancement horaire ou par équipe.',
      ],
      example:
        'Passage de campagnes bimensuelles au séquencement journalier lissé : -50 % de stock fini et disparition des pointes d’intérim.',
      benefits: [
        'Charge régulière sur l’outil industriel',
        'Suppression des à-coups sur les fournisseurs',
        'Réactivité permanente sur tout le catalogue',
        'Compression forte des stocks tampons',
      ],
    },
  },
  {
    id: 63,
    cat: 'achats',
    pt: {
      title: 'Compras Estratégicas vs Aprovisionamento',
      definition:
        'Separação clara entre Compras (seleção de fornecedores, negociação de contratos, preço, SLA e risco) e Aprovisionamento (gestão diária de encomendas, prazos e receções).',
      functioning: [
        'Compras: análise de mercado, qualificação técnica, contratos-quadro, TCO e redução de risco.',
        'Aprovisionamento: conversão de necessidades MRP, seguimento de confirmações e relances.',
        'Evitar que o comprador passe o dia a «apagar fogos» de encomendas em atraso.',
        'Estabelecer KPIs distintos: poupança TCO/inovação para Compras vs OTIF/nível stock para Aprovisionamento.',
      ],
      example:
        'Ao transferir o seguimento operacional diário de 1.800 encomendas para o Aprovisionamento, os Compradores negociaram -7,5% em contratos estratégicos.',
      benefits: [
        'Foco real em negociação e redução de TCO',
        'Melhor controlo de entregas diárias em fábrica',
        'Segregação clara de controlo interno (Compliance)',
        'Parcerias de médio prazo com fornecedores-chave',
      ],
    },
    fr: {
      title: 'Achats Stratégiques vs Approvisionnements',
      definition:
        'Distinction claire entre fonction Achats (sourcing, négociation, contrats, risques, TCO) et Approvisionnement (passation de commandes, suivi délais, niveau de stock).',
      functioning: [
        'Achats : panel fournisseurs, appels d’offres, accords-cadres, qualité amont et TCO.',
        'Approvisionnement : calcul des besoins, commandes fermes, relances et gestion des manquants.',
        'Libérer les acheteurs des urgences quotidiennes pour renégocier les contrats.',
        'Séparer les KPI : gains TCO/risque (Achats) vs OTIF réception/BFR (Appro).',
      ],
      example:
        'En dissociant suivi opérationnel et négociation stratégique, l’équipe Achats a capté -7,5 % de baisse TCO dès les 6 premiers mois.',
      benefits: [
        'Capacité réelle de renégociation',
        'Sécurisation des livraisons quotidiennes',
        'Séparation conforme audit (contrôle interne)',
        'Meilleure maîtrise du panel fournisseurs',
      ],
    },
  },
  {
    id: 64,
    cat: 'achats',
    pt: {
      title: 'Compras Diretas vs Compras Indiretas',
      definition:
        'Gestão diferenciada entre Compras Diretas (integradas no produto final / BOM) e Indiretas (manutenção, energia, transportes, TI, serviços gerais).',
      functioning: [
        'Diretas: impacto direto na margem bruta e qualidade produto — foco em especificações, TCO e dupla fonte.',
        'Indiretas: muitas vezes dispersas por vários departamentos sem controlo — foco em consolidação e catálogos.',
        'Centralizar a visibilidade de gastos indiretos frequentemente esquecidos (MRO, embalagens secundárias).',
        'Aplicar matriz de Kraljic em ambas as categorias.',
      ],
      example:
        'Auditoria de Compras Indiretas (energia, consumíveis, resíduos e fretes) revelou 16% de poupança rápida (210 k€/ano) sem alterar o produto final.',
      benefits: [
        'Ganhos rápidos de margem nas indiretas sem risco produto',
        'Eliminação de compras selvagens (Maverick Spend)',
        'Contratos consolidados com melhores condições',
        'Proteção técnica das matérias-primas críticas',
      ],
    },
    fr: {
      title: 'Achats Directs vs Achats Indirects',
      definition:
        'Pilotage différencié entre Achats Directs (matières et composants entrant dans le produit) et Achats Indirects (MRO, énergie, transport, prestations, IT).',
      functioning: [
        'Directs : impact marge brute et qualité produit — double sourçage et cahier des charges.',
        'Indirects : dépenses souvent diffuses hors ERP — consolidation et rationalisation.',
        'Cartographier 100 % des factures indirectes pour supprimer les achats sauvages.',
        'Piloter chaque famille selon son poids et son risque (matrice de Kraljic).',
      ],
      example:
        'Audit des achats indirects (emballages, MRO, déchets, transport) : 210 k€/an d’économies nettes (-16 %) sans toucher au produit fini.',
      benefits: [
        'Économies rapides sans risque client',
        'Réduction des achats hors contrat',
        'Consolidation de volumes par fournisseur',
        'Sécurisation des composants directs critiques',
      ],
    },
  },
  {
    id: 65,
    cat: 'achats',
    pt: {
      title: 'Processo Estruturado de Sourcing (7 Etapas)',
      definition:
        'Ciclo disciplinado de consulta ao mercado e seleção de fornecedores baseado em especificações claras, concorrência real e auditoria técnica.',
      functioning: [
        '1-2: Definir necessidade técnica real (análise funcional sem sobreespecificação) e mapear mercado.',
        '3-4: Emitir caderno de encargos claro e consultar painel alargado.',
        '5-6: Avaliar propostas em TCO, visitar fábrica crítica e negociar em rondas estruturadas.',
        '7: Contratualizar com SLA, penalizações justas e plano de transição seguro.',
      ],
      example:
        'Revisão de especificações demasiado restritivas numa embalagem industrial abriu concorrência a 4 novos fornecedores, reduzindo custo em 19%.',
      benefits: [
        'Fim da dependência de fornecedor único histórico',
        'Redução objetiva de preços sem perda de qualidade',
        'Contratos claros em prazos, qualidade e revisões',
        'Transparência total em decisões de adjudicação',
      ],
    },
    fr: {
      title: 'Processus de Sourcing Stratégique (7 Étapes)',
      definition:
        'Démarche structurée de mise en concurrence et sélection fournisseur fondée sur le juste besoin technique, le TCO et la maîtrise des risques.',
      functioning: [
        '1-2 : Challenger le besoin technique (supprimer la sur-spécification) et sonder le marché.',
        '3-4 : Lancer un appel d’offres complet et documenté.',
        '5-6 : Comparer en Coût Global (TCO), auditer les sites et négocier factuellement.',
        '7 : Contractualiser SLA, révisions tarifaires et bascule sécurisée.',
      ],
      example:
        'Révision d’un cahier des charges sur-spécifié en emballage : ouverture à 4 nouveaux fabricants et baisse de 19 % du coût annuel.',
      benefits: [
        'Sortie des situations de monopole subi',
        'Gains durables sur les familles clés',
        'Sécurité juridique et technique renforcée',
        'Traçabilité objective des choix fournisseurs',
      ],
    },
  },
  {
    id: 66,
    cat: 'achats',
    pt: {
      title: 'RFI, RFP & RFQ — Ferramentas de Consulta',
      definition:
        'Utilização sequencial do Pedido de Informação (RFI), Pedido de Proposta Técnica (RFP) e Pedido de Cotação de Preço (RFQ) conforme a maturidade da compra.',
      functioning: [
        'RFI (Information): pré-qualificar capacidades técnicas, certificações e saúde financeira no mercado.',
        'RFP (Proposal): solicitar solução técnica, engenharia e modelo de serviço quando há várias formas de resolver.',
        'RFQ (Quotation): obter comparação preço/prazo estrita sobre especificações fechadas e idênticas.',
        'Nunca enviar RFQ com especificações vagas (gera propostas incomparáveis).',
      ],
      example:
        'Uso de RFI prévio para automação de fim de linha filtrou 12 integradores para 4 finalistas sólidos antes do RFP detalhado.',
      benefits: [
        'Propostas comparáveis maçã-com-maçã',
        'Poupança de tempo técnico na avaliação',
        'Melhor poder negocial na fase RFQ final',
        'Deteção de soluções inovadoras de mercado',
      ],
    },
    fr: {
      title: 'RFI, RFP & RFQ — Outils d’Appel d’Offres',
      definition:
        'Usage séquencé de la demande d’information (RFI), de proposition technique (RFP) et de cotation prix (RFQ) selon le degré de définition du besoin.',
      functioning: [
        'RFI : qualifier capacités industrielles, certifications et solidité financière.',
        'RFP : solliciter une solution globale sur cahier des charges fonctionnel.',
        'RFQ : comparer les prix unitaires sur spécification fermée et identique.',
        'Ne jamais lancer de RFQ sans définition technique figée.',
      ],
      example:
        'RFI amont sur un projet de palettisation automatisée : sélection de 4 intégrateurs crédibles sur 12 avant lancement du RFP.',
      benefits: [
        'Comparaison rigoureuse à périmètre constant',
        'Gain de temps pour les équipes ingénierie',
        'Meilleur levier de négociation finale',
        'Accès aux innovations du panel marché',
      ],
    },
  },
  {
    id: 67,
    cat: 'achats',
    pt: {
      title: 'Custo Global de Aquisição (TCO — Total Cost of Ownership)',
      definition:
        'Avaliação económica integral que soma ao preço de fatura todos os custos ocultos ao longo da cadeia: transporte, alfândega, qualidade, stock imobilizado, manutenção e fim de vida.',
      functioning: [
        'Preço Base + Fretes, Embalagens e Direitos Aduaneiros (Landed Cost).',
        '+ Custo Financeiro do Stock em trânsito e lotes mínimos impostos.',
        '+ Custos de Não-Qualidade esperada (refugos, triagens, devoluções) e risco de atraso.',
        '+ Consumo energético, manutenção e peças durante toda a vida útil (para equipamentos).',
      ],
      example:
        'Fornecedor distante 12% mais barato em preço unitário revelou-se +9% mais caro em TCO devido a 8 semanas de trânsito marítimo, fretes aéreos de urgência e 3% de refugo.',
      benefits: [
        'Evita armadilhas do preço unitário aparente mais baixo',
        'Favorece fornecedores locais ágeis e fiáveis',
        'Alinha Compras, Qualidade, Logística e Finanças',
        'Maximiza o lucro líquido real da empresa',
      ],
    },
    fr: {
      title: 'Coût Global d’Acquisition (TCO — Total Cost of Ownership)',
      definition:
        'Calcul économique complet intégrant au prix facial l’ensemble des coûts cachés : transport, douane, stock induit, non-qualité, maintenance et fin de vie.',
      functioning: [
        'Prix facial + Transport, emballage, assurance et douane (Landed Cost).',
        '+ Coût de possession du stock en transit et des MOQ imposés.',
        '+ Coût statistique de non-qualité, tris, retards et transports express.',
        '+ Consommation énergétique et maintenance sur la durée de vie (Capex).',
      ],
      example:
        'Un fournisseur lointain affiché 12 % moins cher s’est révélé +9 % plus coûteux en TCO réel après intégration de 8 semaines de stock transit et 3 % de rebuts.',
      benefits: [
        'Évite le piège du moins-disant facial trompeur',
        'Valorise la réactivité et la proximité fiable',
        'Langage financier unifié Achats / Finance / Usine',
        'Protection réelle de la marge nette',
      ],
    },
  },
  {
    id: 68,
    cat: 'achats',
    pt: {
      title: 'Ciclo Procure-to-Pay (P2P)',
      definition:
        'Automatização e controlo ponta-a-ponta desde a requisição interna de compra até ao pagamento final da fatura, aplicando o princípio do Three-Way Match.',
      functioning: [
        'Requisição aprovada por orçamento → Emissão de Encomenda (PO) automática.',
        'Receção física confirmada no armazém → Guia de Receção registada.',
        'Three-Way Match automático: Encomenda = Guia de Receção = Fatura do Fornecedor.',
        'Pagamento atempado apenas das faturas validadas, captando descontos financeiros.',
      ],
      example:
        'Implantação rigorosa do Three-Way Match eliminou 100% das faturas pagas sem encomenda prévia e reduziu tempo administrativo contabilístico em 45%.',
      benefits: [
        'Eliminação de pagamentos duplicados ou sem aprovação',
        'Redução drástica do trabalho administrativo',
        'Melhores relações com fornecedores por pagamento certo',
        'Controlo estrito de conformidade e auditoria',
      ],
    },
    fr: {
      title: 'Processus Procure-to-Pay (P2P)',
      definition:
        'Maîtrise complète de la chaîne d’achat depuis la demande interne jusqu’au règlement fournisseur via le rapprochement à 3 voies (Three-Way Match).',
      functioning: [
        'Demande validée budgétairement → Commande (PO) approuvée.',
        'Réception physique enregistrée en quantité et qualité.',
        'Rapprochement automatique : Commande = Réception = Facture.',
        'Mise en paiement rapide des factures conformes et blocage immédiat des écarts.',
      ],
      example:
        'Déploiement strict du rapprochement à 3 voies : suppression totale des factures sans commande préalable et -45 % de charge comptable litiges.',
      benefits: [
        'Élimination des doublons et dérives budgétaires',
        'Gain de productivité administrative fort',
        'Qualité de relation fournisseur sécurisée',
        'Conformité audit et contrôle interne',
      ],
    },
  },
  {
    id: 69,
    cat: 'achats',
    pt: {
      title: 'As 6 Alavancas do Comprador de Alto Desempenho',
      definition:
        'Caixa de ferramentas avançada além da negociação simples de desconto: consolidação, engenharia de valor, revisão de especificações, concorrência global, redução de TCO e prazos de pagamento.',
      functioning: [
        'Alavancas Comerciais: consolidação de volumes, concursos competitivos, condições de pagamento.',
        'Alavancas Técnicas (frequentemente as maiores): Análise de Valor, normalização de componentes, eliminação de sobre-qualidade.',
        'Alavancas Logísticas: redução de MOQ, entregas em consignação (VMI), otimização de incoterms.',
        'Combinar alavanca técnica + comercial em cada família prioritária.',
      ],
      example:
        'Normalização de 14 formatos de caixas de cartão em apenas 4 formatos padrão somada a concurso anual gerou -22% de poupança recorrente.',
      benefits: [
        'Poupanças sustentáveis de 8% a 20% sem estrangular fornecedores',
        'Simplificação simultânea de logística e armazém',
        'Diálogo técnico construtivo com Engenharia e Produção',
        'Impacto direto na última linha do P&L',
      ],
    },
    fr: {
      title: 'Les 6 Leviers de l’Acheteur Performant',
      definition:
        'Palette complète dépassant la simple pression tarifaire : consolidation, mise en concurrence, analyse de la valeur, standardisation, logistique et collaboration.',
      functioning: [
        'Leviers commerciaux : massification, appels d’offres, conditions de règlement.',
        'Leviers techniques : analyse de la valeur (VAVE), standardisation, baisse de sur-spécification.',
        'Leviers logistiques : baisse des MOQ, stocks consignés, optimisation Incoterms.',
        'Associer systématiquement un levier technique à la négociation commerciale.',
      ],
      example:
        'Standardisation de 14 formats de cartons vers 4 formats + appel d’offres : -22 % de coût annuel et division par 3 de l’espace stockage.',
      benefits: [
        'Gains pérennes de 8 % à 20 % sans dégrader la qualité',
        'Simplification parallèle de la supply chain',
        'Collaboration forte Achats / Bureau d’Études',
        'Contribution directe à l’EBITDA',
      ],
    },
  },
  {
    id: 70,
    cat: 'strat',
    pt: {
      title: 'S&OP / PIC — Planeamento Integrado de Vendas e Operações',
      definition:
        'Processo executivo mensal em 5 etapas que alinha em volume e valor a Procura Comercial, Capacidade Industrial, Stocks e Orçamento Financeiro num horizonte de 3 a 18 meses.',
      functioning: [
        'Etapa 1-2: Revisão estatística + comercial da procura em famílias agregadas.',
        'Etapa 3: Validação de capacidade fabril, aprovisionamentos críticos e plano de turno/turnos extra.',
        'Etapa 4: Pré-S&OP para resolver desequilíbrios com cenário de custo e margem.',
        'Etapa 5: Reunião Executiva S&OP (Direção Geral) com plano único assinado e compromisso P&L.',
      ],
      example:
        'Implantação do ciclo S&OP mensal permitiu antecipar pico de verão 4 meses antes, evitando subcontratação cara e aumentando a margem operacional em +2,8 pontos.',
      benefits: [
        'Um único plano operacional para toda a empresa',
        'Fim das surpresas de capacidade ou tesouraria',
        'Ligação direta entre volumes operacionais e P&L',
        'Decisões executivas antecipadas com meses de margem',
      ],
      resources: [
        {
          book: 'Sales & Operations Planning',
          author: 'Thomas F. Wallace & Robert A. Stahl',
          note: 'Guia prático de referência mundial para implementar ciclos mensais S&OP.',
        },
      ],
    },
    fr: {
      title: 'S&OP / PIC — Plan Industriel et Commercial',
      definition:
        'Processus mensuel de direction générale en 5 étapes alignant à horizon 3-18 mois prévisions commerciales, capacités usine, stocks et budget financier.',
      functioning: [
        'Étapes 1-2 : Revue statistique puis consensus de la demande par familles.',
        'Étape 3 : Planification capacitaire, goulots, sous-traitance et ressources humaines.',
        'Étape 4 : Pré-S&OP chiffrant les scénarios d’arbitrage (coût, marge, BFR).',
        'Étape 5 : Décision en Comité de Direction sur un plan unique engagé.',
      ],
      example:
        'Mise en œuvre du S&OP mensuel : anticipation de la pointe saisonnière 4 mois plus tôt, supprimant les urgences sous-traitance (+2,8 pts d’EBITDA).',
      benefits: [
        'Plan unique partagé Commerce / Usine / Finance',
        'Anticipation des goulots et besoins de trésorerie',
        'Traduction immédiate des volumes en P&L',
        'Arbitrages sereins avant la crise',
      ],
      resources: [
        {
          book: 'Sales & Operations Planning',
          author: 'Thomas F. Wallace & Robert A. Stahl',
          note: 'Ouvrage de référence pour structurer le rituel mensuel S&OP.',
        },
      ],
    },
  },
  {
    id: 71,
    cat: 'strat',
    pt: {
      title: 'Leitura Operacional do P&L & Balanço (BFR / Cash)',
      definition:
        'Tradução concreta dos indicadores físicos de chão de fábrica (OEE, refugo, SMED, stock, horas extras) em linhas financeiras reais: Margem Bruta, EBITDA, BFR e Cash-Flow Livre.',
      functioning: [
        'Margem Bruta: impactada por eficiência mão de obra, perdas de matéria-prima e custo compras.',
        'EBITDA: impactado por horas extras, manutenção reativa, fretes urgentes e custos de não-qualidade.',
        'BFR (Necessidade Fundo Maneio): Stock + Clientes - Fornecedores.',
        'Quantificar sempre cada projeto Lean em €/ano de EBITDA e € de Cash libertado.',
      ],
      example:
        'Tradução de +8 pontos de OEE + redução de 15 dias de stock numa ponte financeira de +380 k€ de EBITDA e +540 k€ de tesouraria líquida.',
      benefits: [
        'Diretores industriais e CFO falam exatamente a mesma língua',
        'Priorização dos projetos pelo retorno financeiro real',
        'Justificação imediata de investimentos rentáveis',
        'Cultura de geração de caixa em toda a equipa',
      ],
    },
    fr: {
      title: 'Analyse Financière Opérationnelle (P&L & BFR)',
      definition:
        'Traduction directe des leviers physiques d’atelier (TRS, rebuts, temps de changement, stocks) en impact réel sur la Marge Brute, l’EBITDA et le Cash-Flow.',
      functioning: [
        'Marge Brute : pilotée par rendement matière, productivité directe et coût achats.',
        'EBITDA : impacté par heures supplémentaires, pannes, frets express et non-qualité.',
        'BFR : Stocks + Créances Clients - Dettes Fournisseurs.',
        'Chiffrer chaque chantier Lean avec le contrôle de gestion en €/an et trésorerie nette.',
      ],
      example:
        'Modélisation claire de +8 pts de TRS et -15 jours de stock traduits en +380 k€ d’EBITDA et +540 k€ de cash disponible.',
      benefits: [
        'Langage commun Usine / Direction Financière',
        'Priorisation par création de valeur réelle',
        'Validation rapide des investissements à fort ROI',
        'Sensibilisation des managers à l’impact cash',
      ],
    },
  },
  {
    id: 72,
    cat: 'strat',
    pt: {
      title: 'Carta de Projeto (Project Charter)',
      definition:
        'Contrato fundador conciso (1 página) que autoriza um projeto de transformação definindo objetivo chiffré, perímetro exato (In/Out), equipa, patrocínio e marcos.',
      functioning: [
        'Clarificar o problema atual e a meta financeira/operacional pretendida.',
        'Delimitar rigorosamente o que está DENTRO e FORA do perímetro para evitar desvios.',
        'Nomear Patrocinador Executivo, Líder de Projeto e alocação horária real da equipa.',
        'Definir datas de revisão em etapas (Tollgates) a 30, 60 e 90 dias.',
      ],
      example:
        'Assinatura de Project Charter claro antes do arranque evitou alargamentos sucessivos de escopo e entregou -28% de Lead Time na data exata dos 90 dias.',
      benefits: [
        'Eliminação de ambiguidades entre patrocinador e equipa',
        'Proteção contra desvio de escopo (Scope Creep)',
        'Disponibilidade garantida dos recursos internos',
        'Foco claro na entrega do resultado contratual',
      ],
    },
    fr: {
      title: 'Charte Projet (Project Charter)',
      definition:
        'Document fondateur synthétique (1 page) cadrant tout projet de transformation : enjeu chiffré, périmètre exact (In/Out), équipe, sponsor et jalons.',
      functioning: [
        'Énoncer le constat chiffré de départ et la cible mesurable à atteindre.',
        'Délimiter explicitement le périmètre inclus et exclu (éviter le dérapage).',
        'Affecter le Sponsor Direction, le Chef de Projet et le temps réel alloué.',
        'Fixer les jalons de validation à J+30, J+60 et J+90.',
      ],
      example:
        'Cadrage par charte signée dès le jour 1 : aucune dérive de périmètre et livraison de -28 % de délai à la date exacte des 90 jours.',
      benefits: [
        'Alignement clair dès le lancement',
        'Verrouillage contre l’extension incontrôlée du projet',
        'Engagement réel du temps des contributeurs',
        'Pilotage net vers la cible finale',
      ],
    },
  },
  {
    id: 73,
    cat: 'strat',
    pt: {
      title: 'Mapa das Partes Interessadas (Stakeholder Map)',
      definition:
        'Análise visual dos atores-chave internos e externos (Direção, Chefias, Sindicatos, Operadores, Clientes) segundo o seu Poder de influência e Apoio ao projeto.',
      functioning: [
        'Listar todos os grupos e decisores impactados pela mudança.',
        'Posicionar na matriz Poder × Interesse / Adesão atual.',
        'Definir estratégia de comunicação específica para cada quadrante (Envolver, Consultar, Informar).',
        'Atualizar o mapa mensalmente à medida que o projeto avança.',
      ],
      example:
        'Envolvimento precoce do responsável de manutenção e representantes de turno transformou opositores iniciais em co-autores da nova célula.',
      benefits: [
        'Antecipação de bloqueios políticos ou organizacionais',
        'Comunicação direcionada e eficaz sem ruído',
        'Construção de alianças sólidas antes de implementar',
        'Aumento drástico da taxa de sucesso dos projetos',
      ],
    },
    fr: {
      title: 'Carte des Parties Prenantes (Stakeholder Map)',
      definition:
        'Cartographie stratégique des acteurs clés (Direction, Encadrement, Équipes, CSE, Clients) selon leur niveau d’influence et leur posture face au changement.',
      functioning: [
        'Recenser l’ensemble des acteurs impactés ou influents.',
        'Positionner chacun sur la matrice Pouvoir d’influence × Adhésion actuelle.',
        'Bâtir un plan d’engagement ciblé par profil (associer, consulter, informer).',
        'Réévaluer la carte aux étapes clés du déploiement.',
      ],
      example:
        'Association anticipée du responsable maintenance et des chefs d’équipe postés : transformation des freins initiaux en moteurs du chantier.',
      benefits: [
        'Anticipation des résistances organisationnelles',
        'Communication sobre, ciblée et crédible',
        'Construction de relais solides dans l’atelier',
        'Sécurisation du succès opérationnel durable',
      ],
    },
  },
];

export const fichesByLang: Record<Language, FicheTerrain[]> = {
  pt: RAW_FICHES.map((entry) => ({
    id: entry.id,
    cat: entry.cat,
    catName: CAT_NAMES.pt[entry.cat],
    ...entry.pt,
  })),
  fr: RAW_FICHES.map((entry) => ({
    id: entry.id,
    cat: entry.cat,
    catName: CAT_NAMES.fr[entry.cat],
    ...entry.fr,
  })),
};
