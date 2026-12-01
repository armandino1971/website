import { useMemo, useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { Language } from '../types';

export type FicheSimulatorType = 'takt' | 'trs' | 'kanban' | 'safety_stock' | 'tco';

export function getFicheSimulatorType(ficheId: number): FicheSimulatorType | null {
  switch (ficheId) {
    case 6:
      return 'takt';
    case 7:
    case 33:
      return 'trs';
    case 9:
      return 'kanban';
    case 60:
      return 'safety_stock';
    case 67:
      return 'tco';
    default:
      return null;
  }
}

export function hasFicheSimulator(ficheId: number): boolean {
  return getFicheSimulatorType(ficheId) !== null;
}

interface FicheSimulatorProps {
  ficheId: number;
  lang: Language;
}

export function FicheSimulator({ ficheId, lang }: FicheSimulatorProps) {
  const simType = getFicheSimulatorType(ficheId);
  if (!simType) return null;

  const isFr = lang === 'fr';

  return (
    <div className="rounded-2xl border border-opex-orange/30 bg-opex-bg overflow-hidden">
      <div className="bg-opex-dark text-white px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-opex-orange shrink-0" />
          <Calculator className="w-4 h-4 text-opex-orange-glow shrink-0" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
            {isFr ? 'Simulateur Interactif Terrain' : 'Simulador Interativo de Terreno'}
          </span>
        </div>
        <span className="font-mono text-[11px] font-semibold text-opex-orange-glow">
          {simType === 'takt' && (isFr ? 'Cadence Takt Time' : 'Cadência Takt Time')}
          {simType === 'trs' && (isFr ? 'Décomposition D × P × Q' : 'Decomposição D × P × Q')}
          {simType === 'kanban' && (isFr ? 'Dimensionnement Boucle Kanban' : 'Dimensionamento Loop Kanban')}
          {simType === 'safety_stock' && (isFr ? 'Aléas Demande & Délais' : 'Aleatoriedade Procura & Prazos')}
          {simType === 'tco' && (isFr ? 'Blocs Empilables Coût Global' : 'Blocos Empilháveis Custo Global')}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {simType === 'takt' && <TaktTimeSimulator lang={lang} />}
        {simType === 'trs' && <TrsOeeSimulator lang={lang} />}
        {simType === 'kanban' && <KanbanSimulator lang={lang} />}
        {simType === 'safety_stock' && <SafetyStockSimulator lang={lang} />}
        {simType === 'tco' && <TcoSimulator lang={lang} />}
      </div>
    </div>
  );
}

/* 1. TAKT TIME SIMULATOR (#6) */
function TaktTimeSimulator({ lang }: { lang: Language }) {
  const isFr = lang === 'fr';
  const [netMinPerShift, setNetMinPerShift] = useState(430);
  const [shifts, setShifts] = useState(2);
  const [dailyDemand, setDailyDemand] = useState(320);
  const [observedCycleSec, setObservedCycleSec] = useState(145);

  const totalSec = netMinPerShift * shifts * 60;
  const taktSec = dailyDemand > 0 ? totalSec / dailyDemand : 0;
  const taktMin = taktSec / 60;
  const targetPerHour = taktSec > 0 ? 3600 / taktSec : 0;
  const ratioPct = taktSec > 0 ? Math.round((observedCycleSec / taktSec) * 100) : 0;
  const isBottleneck = observedCycleSec > taktSec;

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3.5">
          <div>
            <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1.5">
              <label htmlFor="sim-takt-min">
                {isFr ? 'Temps net disponible / équipe' : 'Tempo útil disponível / turno'}
              </label>
              <span className="font-mono text-opex-orange tabular-nums">{netMinPerShift} min</span>
            </div>
            <input
              id="sim-takt-min"
              type="range"
              min={240}
              max={480}
              step={5}
              value={netMinPerShift}
              onChange={(e) => setNetMinPerShift(Number(e.target.value))}
              className="opex-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1.5">
              <label htmlFor="sim-takt-shifts">{isFr ? 'Équipes / jour' : 'Turnos / dia'}</label>
              <span className="font-mono text-opex-orange tabular-nums">{shifts}×</span>
            </div>
            <input
              id="sim-takt-shifts"
              type="range"
              min={1}
              max={3}
              step={1}
              value={shifts}
              onChange={(e) => setShifts(Number(e.target.value))}
              className="opex-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1.5">
              <label htmlFor="sim-takt-demand">
                {isFr ? 'Demande client journalière' : 'Procura diária do cliente'}
              </label>
              <span className="font-mono text-opex-orange tabular-nums">
                {dailyDemand} {isFr ? 'u/j' : 'un/d'}
              </span>
            </div>
            <input
              id="sim-takt-demand"
              type="range"
              min={40}
              max={1200}
              step={10}
              value={dailyDemand}
              onChange={(e) => setDailyDemand(Number(e.target.value))}
              className="opex-slider"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1.5">
              <label htmlFor="sim-takt-cycle">
                {isFr ? 'Temps de cycle observé (poste)' : 'Tempo de ciclo observado (posto)'}
              </label>
              <span className="font-mono text-opex-dark tabular-nums">{observedCycleSec} s</span>
            </div>
            <input
              id="sim-takt-cycle"
              type="range"
              min={20}
              max={360}
              step={5}
              value={observedCycleSec}
              onChange={(e) => setObservedCycleSec(Number(e.target.value))}
              className="opex-slider"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-opex-dark text-white p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Takt Time</p>
              <p className="font-mono font-bold text-2xl text-opex-orange-glow tabular-nums mt-1">
                {Math.round(taktSec)} s
              </p>
              <p className="font-mono text-[11px] text-slate-300 tabular-nums">
                {taktMin.toFixed(2)} min / {isFr ? 'pièce' : 'peça'}
              </p>
            </div>
            <div className="rounded-xl bg-opex-bg border border-slate-200 p-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                {isFr ? 'Cadence requise' : 'Cadência necessária'}
              </p>
              <p className="font-mono font-bold text-2xl text-opex-dark tabular-nums mt-1">
                {targetPerHour.toFixed(1)}
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                {isFr ? 'unités / heure' : 'unidades / hora'}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-600">
                {isFr ? 'Cycle observé vs Takt' : 'Ciclo observado vs Takt'}
              </span>
              <span className={`font-bold tabular-nums ${isBottleneck ? 'text-opex-orange-deep' : 'text-opex-orange'}`}>
                {ratioPct} %
              </span>
            </div>
            <div className="h-3.5 w-full rounded-full bg-opex-border-subtle overflow-hidden relative">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  isBottleneck ? 'bg-opex-orange-deep' : 'bg-opex-orange'
                }`}
                style={{ width: `${Math.min(100, ratioPct)}%` }}
              />
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isBottleneck
                ? isFr
                  ? `Goulet détecté (+${Math.round(observedCycleSec - taktSec)} s au-dessus du Takt) : rééquilibrez les tâches ou dédoublez le poste.`
                  : `Gargalo detetado (+${Math.round(observedCycleSec - taktSec)} s acima do Takt): rebalanceie tarefas ou desdobre o posto.`
                : isFr
                ? `Poste capable (${Math.round(taktSec - observedCycleSec)} s de marge sous le Takt) : cadence soutenable sans surcharge.`
                : `Posto capaz (${Math.round(taktSec - observedCycleSec)} s de folga face ao Takt): cadência sustentável sem sobrecarga.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. TRS / OEE SIMULATOR (#7 & #33) */
function TrsOeeSimulator({ lang }: { lang: Language }) {
  const isFr = lang === 'fr';
  const [availability, setAvailability] = useState(86);
  const [performance, setPerformance] = useState(88);
  const [quality, setQuality] = useState(96);

  const oee = (availability / 100) * (performance / 100) * (quality / 100) * 100;
  const lossAvail = 100 - availability;
  const lossPerf = (availability / 100) * (100 - performance);
  const lossQual = (availability / 100) * (performance / 100) * (100 - quality);

  const gauges = [
    {
      id: 'sim-trs-a',
      label: isFr ? 'Disponibilité (Pannes / Réglages)' : 'Disponibilidade (Avarias / Setup)',
      val: availability,
      setVal: setAvailability,
      color: 'var(--opex-orange)',
    },
    {
      id: 'sim-trs-p',
      label: isFr ? 'Performance (Micro-arrêts / Vitesse)' : 'Performance (Micro-paragens / Ritmo)',
      val: performance,
      setVal: setPerformance,
      color: 'var(--opex-orange-bright)',
    },
    {
      id: 'sim-trs-q',
      label: isFr ? 'Qualité (Pièces bonnes / 1er coup)' : 'Qualidade (Peças boas à 1.ª)',
      val: quality,
      setVal: setQuality,
      color: 'var(--opex-dark)',
    },
  ];

  return (
    <div className="grid sm:grid-cols-12 gap-4 items-stretch">
      <div className="sm:col-span-7 bg-white rounded-xl border border-slate-200 p-4 space-y-3.5">
        {gauges.map((g) => (
          <div key={g.id}>
            <div className="flex justify-between items-center text-xs font-semibold text-opex-dark mb-1">
              <label htmlFor={g.id}>{g.label}</label>
              <span className="font-mono font-bold text-opex-orange tabular-nums">{g.val} %</span>
            </div>
            <input
              id={g.id}
              type="range"
              min={40}
              max={100}
              step={1}
              value={g.val}
              onChange={(e) => g.setVal(Number(e.target.value))}
              className="opex-slider"
            />
          </div>
        ))}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 font-mono">
          <span>
            {isFr ? 'Pertes arrêts' : 'Perdas paragem'}: <strong>{lossAvail.toFixed(1)}%</strong>
          </span>
          <span>
            {isFr ? 'Sous-cadence' : 'Sub-ritmo'}: <strong>{lossPerf.toFixed(1)}%</strong>
          </span>
          <span>
            {isFr ? 'Rebuts' : 'Refugo'}: <strong>{lossQual.toFixed(1)}%</strong>
          </span>
        </div>
      </div>

      <div className="sm:col-span-5 bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center justify-center space-y-3">
        {/* Light-grey & Orange Ring Gauge */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="40" fill="none" stroke="var(--opex-border-subtle)" strokeWidth="12" />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="var(--opex-orange)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${(oee / 100) * 251.3} 251.3`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono font-bold text-xl text-opex-dark tabular-nums">
              {oee.toFixed(1)}%
            </span>
            <span className="font-mono text-[10px] font-bold uppercase text-opex-orange">
              {isFr ? 'TRS / OEE' : 'OEE / TRS'}
            </span>
          </div>
        </div>

        {/* 3 Mini Light-gray & Orange Factor Bars */}
        <div className="w-full grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-opex-bg p-2">
            <p className="font-mono text-[10px] text-slate-500">D</p>
            <p className="font-mono font-bold text-xs text-opex-dark tabular-nums">{availability}%</p>
          </div>
          <div className="rounded-lg bg-opex-bg p-2">
            <p className="font-mono text-[10px] text-slate-500">P</p>
            <p className="font-mono font-bold text-xs text-opex-dark tabular-nums">{performance}%</p>
          </div>
          <div className="rounded-lg bg-opex-bg p-2">
            <p className="font-mono text-[10px] text-slate-500">Q</p>
            <p className="font-mono font-bold text-xs text-opex-dark tabular-nums">{quality}%</p>
          </div>
        </div>

        <p className="text-[11px] text-center text-slate-600">
          {oee >= 85
            ? isFr
              ? 'Classe mondiale (≥ 85 %)'
              : 'Classe mundial (≥ 85 %)'
            : oee >= 65
            ? isFr
              ? 'Standard industriel — ciblez +10 pts sans CAPEX'
              : 'Padrão industrial — ganhe +10 pts sem CAPEX'
            : isFr
            ? 'Réserve critique de capacité (> 35 % pertes)'
            : 'Reserva crítica de capacidade (> 35 % perdas)'}
        </p>
      </div>
    </div>
  );
}

/* 3. KANBAN LOOP SIZING SIMULATOR (#9) */
function KanbanSimulator({ lang }: { lang: Language }) {
  const isFr = lang === 'fr';
  const [dailyUse, setDailyUse] = useState(180);
  const [leadDays, setLeadDays] = useState(2);
  const [safetyPct, setSafetyPct] = useState(20);
  const [containerQty, setContainerQty] = useState(50);

  const rawCards = (dailyUse * leadDays * (1 + safetyPct / 100)) / containerQty;
  const totalCards = Math.max(2, Math.ceil(rawCards));
  const maxWipUnits = totalCards * containerQty;
  const previewCards = Math.min(totalCards, 12);

  return (
    <div className="grid sm:grid-cols-12 gap-4 items-stretch">
      <div className="sm:col-span-6 bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        <div>
          <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1">
            <label htmlFor="sim-kb-d">{isFr ? 'Consommation moyenne (D)' : 'Consumo médio (D)'}</label>
            <span className="font-mono text-opex-orange tabular-nums">
              {dailyUse} {isFr ? 'u/j' : 'un/d'}
            </span>
          </div>
          <input
            id="sim-kb-d"
            type="range"
            min={20}
            max={600}
            step={10}
            value={dailyUse}
            onChange={(e) => setDailyUse(Number(e.target.value))}
            className="opex-slider"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1">
            <label htmlFor="sim-kb-l">
              {isFr ? 'Délai de réapprovisionnement (L)' : 'Lead Time reposição (L)'}
            </label>
            <span className="font-mono text-opex-orange tabular-nums">
              {leadDays} {isFr ? 'jours' : 'dias'}
            </span>
          </div>
          <input
            id="sim-kb-l"
            type="range"
            min={0.5}
            max={7}
            step={0.5}
            value={leadDays}
            onChange={(e) => setLeadDays(Number(e.target.value))}
            className="opex-slider"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1">
            <label htmlFor="sim-kb-ss">{isFr ? 'Marge sécurité boucle (α)' : 'Margem segurança (α)'}</label>
            <span className="font-mono text-opex-orange tabular-nums">{safetyPct} %</span>
          </div>
          <input
            id="sim-kb-ss"
            type="range"
            min={0}
            max={50}
            step={5}
            value={safetyPct}
            onChange={(e) => setSafetyPct(Number(e.target.value))}
            className="opex-slider"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1">
            <label htmlFor="sim-kb-c">{isFr ? 'Quantité par bac / conteneur (C)' : 'Qtd. por contentor (C)'}</label>
            <span className="font-mono text-opex-dark tabular-nums">{containerQty} u</span>
          </div>
          <input
            id="sim-kb-c"
            type="range"
            min={10}
            max={200}
            step={10}
            value={containerQty}
            onChange={(e) => setContainerQty(Number(e.target.value))}
            className="opex-slider"
          />
        </div>
      </div>

      <div className="sm:col-span-6 bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-opex-dark text-white p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              {isFr ? 'Cartes Kanban (N)' : 'Cartões Kanban (N)'}
            </p>
            <p className="font-mono font-bold text-2xl text-opex-orange-glow tabular-nums mt-1">
              {totalCards}
            </p>
            <p className="font-mono text-[11px] text-slate-300">
              {isFr ? 'bacs dans la boucle' : 'contentores no loop'}
            </p>
          </div>
          <div className="rounded-xl bg-opex-bg border border-slate-200 p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              {isFr ? 'Plafond Encours (WIP)' : 'Teto Máximo WIP'}
            </p>
            <p className="font-mono font-bold text-2xl text-opex-dark tabular-nums mt-1">
              {maxWipUnits}
            </p>
            <p className="font-mono text-[11px] text-slate-500">
              {isFr ? 'unités max en boucle' : 'unidades máx. no loop'}
            </p>
          </div>
        </div>

        {/* Visual Interactive 3D-feel Kanban Cards */}
        <div className="space-y-2">
          <p className="font-mono text-[11px] font-semibold text-slate-500 uppercase">
            {isFr ? 'Boucle visuelle active' : 'Loop visual ativo'}
          </p>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: previewCards }).map((_, i) => {
              const isTriggerZone = i >= Math.ceil(previewCards * 0.7);
              return (
                <div
                  key={i}
                  className={`rounded-lg border p-2 text-center shadow-xs ${
                    isTriggerZone
                      ? 'bg-opex-orange border-opex-orange-hover text-white'
                      : 'bg-opex-bg border-slate-300 text-opex-dark'
                  }`}
                >
                  <p className="font-mono text-[10px] font-bold">K-{String(i + 1).padStart(2, '0')}</p>
                  <p className={`font-mono text-[10px] tabular-nums ${isTriggerZone ? 'text-opex-orange-soft' : 'text-slate-500'}`}>
                    {containerQty} u
                  </p>
                </div>
              );
            })}
          </div>
          {totalCards > 12 && (
            <p className="font-mono text-[11px] text-slate-500">
              + {totalCards - 12} {isFr ? 'cartes supplémentaires dans la boucle' : 'cartões adicionais no loop'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* 4. SAFETY STOCK SIMULATOR (#60) */
function SafetyStockSimulator({ lang }: { lang: Language }) {
  const isFr = lang === 'fr';
  const [avgDemand, setAvgDemand] = useState(60);
  const [demandStd, setDemandStd] = useState(14);
  const [leadTime, setLeadTime] = useState(8);
  const [leadStd, setLeadStd] = useState(2);
  const [serviceZ, setServiceZ] = useState(1.65);

  const safetyStock = Math.round(
    serviceZ * Math.sqrt(leadTime * demandStd * demandStd + avgDemand * avgDemand * leadStd * leadStd)
  );
  const cycleStock = avgDemand * leadTime;
  const reorderPoint = cycleStock + safetyStock;

  const serviceOptions = [
    { label: '90% (Z=1.28)', z: 1.28 },
    { label: '95% (Z=1.65)', z: 1.65 },
    { label: '98% (Z=2.05)', z: 2.05 },
    { label: '99% (Z=2.33)', z: 2.33 },
  ];

  // Build SVG sawtooth curve scaled cleanly
  const maxY = Math.max(reorderPoint + 120, cycleStock + safetyStock + 80);
  const yScale = (val: number) => 108 - Math.min(96, (val / maxY) * 92);
  const ssY = yScale(safetyStock);
  const ropY = yScale(reorderPoint);
  const topY = yScale(cycleStock + safetyStock);

  return (
    <div className="grid sm:grid-cols-12 gap-4 items-stretch">
      <div className="sm:col-span-6 bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        <div>
          <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1">
            <label htmlFor="sim-ss-d">{isFr ? 'Demande moyenne (D)' : 'Procura média (D)'}</label>
            <span className="font-mono text-opex-orange tabular-nums">{avgDemand} u/j</span>
          </div>
          <input
            id="sim-ss-d"
            type="range"
            min={10}
            max={200}
            step={5}
            value={avgDemand}
            onChange={(e) => setAvgDemand(Number(e.target.value))}
            className="opex-slider"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1">
            <label htmlFor="sim-ss-sd">{isFr ? 'Variabilité demande (σd)' : 'Desvio procura (σd)'}</label>
            <span className="font-mono text-opex-orange tabular-nums">{demandStd} u/j</span>
          </div>
          <input
            id="sim-ss-sd"
            type="range"
            min={2}
            max={60}
            step={2}
            value={demandStd}
            onChange={(e) => setDemandStd(Number(e.target.value))}
            className="opex-slider"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1">
              <label htmlFor="sim-ss-l">{isFr ? 'Délai (L)' : 'Prazo (L)'}</label>
              <span className="font-mono text-opex-orange tabular-nums">{leadTime} j</span>
            </div>
            <input
              id="sim-ss-l"
              type="range"
              min={2}
              max={30}
              step={1}
              value={leadTime}
              onChange={(e) => setLeadTime(Number(e.target.value))}
              className="opex-slider"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-semibold text-opex-dark mb-1">
              <label htmlFor="sim-ss-sl">{isFr ? 'Aléa délai (σL)' : 'Desvio prazo (σL)'}</label>
              <span className="font-mono text-opex-dark tabular-nums">{leadStd} j</span>
            </div>
            <input
              id="sim-ss-sl"
              type="range"
              min={0}
              max={8}
              step={0.5}
              value={leadStd}
              onChange={(e) => setLeadStd(Number(e.target.value))}
              className="opex-slider"
            />
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-opex-dark mb-1.5">
            {isFr ? 'Taux de service cible' : 'Nível de serviço alvo'}
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {serviceOptions.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setServiceZ(opt.z)}
                className={`px-2 py-1.5 rounded-md font-mono text-[11px] font-semibold cursor-pointer transition-colors ${
                  serviceZ === opt.z
                    ? 'bg-opex-orange text-white'
                    : 'bg-opex-bg text-opex-dark hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {opt.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="sm:col-span-6 bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-opex-dark text-white p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              {isFr ? 'Stock de Sécurité' : 'Stock de Segurança'}
            </p>
            <p className="font-mono font-bold text-2xl text-opex-orange-glow tabular-nums mt-1">
              {safetyStock}
            </p>
            <p className="font-mono text-[11px] text-slate-300">{isFr ? 'unités tampon' : 'unidades tampão'}</p>
          </div>
          <div className="rounded-xl bg-opex-bg border border-slate-200 p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              {isFr ? 'Point de Commande' : 'Ponto de Encomenda'}
            </p>
            <p className="font-mono font-bold text-2xl text-opex-dark tabular-nums mt-1">
              {reorderPoint}
            </p>
            <p className="font-mono text-[11px] text-slate-500">ROP = D·L + SS</p>
          </div>
        </div>

        {/* Satin Light-Grey & Orange Level Curve */}
        <div className="rounded-xl bg-opex-bg border border-slate-200 p-3">
          <svg viewBox="0 0 260 120" className="w-full h-28" role="img" aria-label="Courbe niveau de stock">
            {/* Safety cushion zone */}
            <rect x="18" y={ssY} width="228" height={110 - ssY} rx="4" fill="var(--opex-orange)" fillOpacity="0.16" />
            <line x1="18" y1={ssY} x2="246" y2={ssY} stroke="var(--opex-orange)" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Reorder threshold */}
            <line x1="18" y1={ropY} x2="246" y2={ropY} stroke="var(--opex-muted)" strokeWidth="1" strokeDasharray="2 3" />
            {/* Sawtooth cycle curve */}
            <polyline
              points={`22,${topY} 92,${ssY + 4} 92,${topY} 168,${ssY - 4} 168,${topY} 240,${ssY + 6}`}
              fill="none"
              stroke="var(--opex-dark)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="62" cy={ropY} r="4" fill="var(--opex-orange)" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="24" y={Math.max(12, ssY - 4)} fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="var(--opex-orange)" fontWeight="700">
              SS = {safetyStock}
            </text>
            <text x="172" y={Math.max(12, ropY - 4)} fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="var(--opex-dark)" fontWeight="700">
              ROP = {reorderPoint}
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

/* 5. TOTAL COST OF OWNERSHIP (TCO) SIMULATOR (#67) */
function TcoSimulator({ lang }: { lang: Language }) {
  const isFr = lang === 'fr';
  const [acqA, setAcqA] = useState(42000);
  const [opAnnualA, setOpAnnualA] = useState(14000);
  const [maintAnnualA, setMaintAnnualA] = useState(6500);

  const [acqB, setAcqB] = useState(58000);
  const [opAnnualB, setOpAnnualB] = useState(8500);
  const [maintAnnualB, setMaintAnnualB] = useState(3200);

  const years = 5;
  const tcoA = acqA + (opAnnualA + maintAnnualA) * years;
  const tcoB = acqB + (opAnnualB + maintAnnualB) * years;
  const maxTco = Math.max(tcoA, tcoB, 1);
  const diff = tcoA - tcoB;

  const pctA = useMemo(() => Math.round((tcoA / maxTco) * 100), [tcoA, maxTco]);
  const pctB = useMemo(() => Math.round((tcoB / maxTco) * 100), [tcoB, maxTco]);

  const handleReset = () => {
    setAcqA(42000);
    setOpAnnualA(14000);
    setMaintAnnualA(6500);
    setAcqB(58000);
    setOpAnnualB(8500);
    setMaintAnnualB(3200);
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Option A */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase text-slate-700">
              {isFr ? 'Option A · Prix d’achat bas' : 'Opção A · Compra inicial baixa'}
            </span>
            <span className="font-mono text-sm font-bold text-opex-dark tabular-nums">
              {(tcoA / 1000).toFixed(1)} k€
            </span>
          </div>
          <label className="block text-[11px] text-slate-600">
            {isFr ? 'Acquisition' : 'Aquisição'}: <strong>{acqA.toLocaleString()} €</strong>
            <input
              type="range"
              min={20000}
              max={100000}
              step={2000}
              value={acqA}
              onChange={(e) => setAcqA(Number(e.target.value))}
              className="opex-slider mt-1"
            />
          </label>
          <label className="block text-[11px] text-slate-600">
            {isFr ? 'Exploitation / an' : 'Operação / ano'}: <strong>{opAnnualA.toLocaleString()} €</strong>
            <input
              type="range"
              min={2000}
              max={25000}
              step={500}
              value={opAnnualA}
              onChange={(e) => setOpAnnualA(Number(e.target.value))}
              className="opex-slider mt-1"
            />
          </label>
          <label className="block text-[11px] text-slate-600">
            {isFr ? 'Maintenance / an' : 'Manutenção / ano'}: <strong>{maintAnnualA.toLocaleString()} €</strong>
            <input
              type="range"
              min={1000}
              max={15000}
              step={500}
              value={maintAnnualA}
              onChange={(e) => setMaintAnnualA(Number(e.target.value))}
              className="opex-slider mt-1"
            />
          </label>
        </div>

        {/* Option B */}
        <div className="bg-white rounded-xl border border-opex-orange/40 p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase text-opex-orange">
              {isFr ? 'Option B · Solution Optimisée' : 'Opção B · Solução Otimizada'}
            </span>
            <span className="font-mono text-sm font-bold text-opex-orange tabular-nums">
              {(tcoB / 1000).toFixed(1)} k€
            </span>
          </div>
          <label className="block text-[11px] text-slate-600">
            {isFr ? 'Acquisition' : 'Aquisição'}: <strong>{acqB.toLocaleString()} €</strong>
            <input
              type="range"
              min={20000}
              max={100000}
              step={2000}
              value={acqB}
              onChange={(e) => setAcqB(Number(e.target.value))}
              className="opex-slider mt-1"
            />
          </label>
          <label className="block text-[11px] text-slate-600">
            {isFr ? 'Exploitation / an' : 'Operação / ano'}: <strong>{opAnnualB.toLocaleString()} €</strong>
            <input
              type="range"
              min={2000}
              max={25000}
              step={500}
              value={opAnnualB}
              onChange={(e) => setOpAnnualB(Number(e.target.value))}
              className="opex-slider mt-1"
            />
          </label>
          <label className="block text-[11px] text-slate-600">
            {isFr ? 'Maintenance / an' : 'Manutenção / ano'}: <strong>{maintAnnualB.toLocaleString()} €</strong>
            <input
              type="range"
              min={1000}
              max={15000}
              step={500}
              value={maintAnnualB}
              onChange={(e) => setMaintAnnualB(Number(e.target.value))}
              className="opex-slider mt-1"
            />
          </label>
        </div>
      </div>

      {/* Stacked Comparison Blocks */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-opex-dark">
            {diff > 0
              ? isFr
                ? `Option B économise ${diff.toLocaleString()} € sur 5 ans malgré un prix d’achat supérieur.`
                : `A Opção B poupa ${diff.toLocaleString()} € em 5 anos apesar da compra inicial mais alta.`
              : diff < 0
              ? isFr
                ? `Option A reste plus compétitive de ${Math.abs(diff).toLocaleString()} € sur 5 ans.`
                : `A Opção A mantém vantagem de ${Math.abs(diff).toLocaleString()} € em 5 anos.`
              : isFr
              ? 'Équilibre TCO strict entre Option A et Option B sur 5 ans.'
              : 'Equilíbrio exato de TCO entre Opção A e Opção B em 5 anos.'}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-slate-500 hover:text-opex-orange cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{isFr ? 'Réinit.' : 'Repor'}</span>
          </button>
        </div>

        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-[11px] font-mono mb-1">
              <span>Option A (5 ans)</span>
              <span className="font-bold tabular-nums">{tcoA.toLocaleString()} €</span>
            </div>
            <div className="h-5 rounded-md bg-opex-bg overflow-hidden flex" style={{ width: `${pctA}%` }}>
              <div style={{ width: `${(acqA / tcoA) * 100}%` }} className="bg-opex-slate-400 h-full" title="Acquisition" />
              <div
                style={{ width: `${((opAnnualA * years) / tcoA) * 100}%` }}
                className="bg-opex-slate-600 h-full"
                title="Exploitation"
              />
              <div
                style={{ width: `${((maintAnnualA * years) / tcoA) * 100}%` }}
                className="bg-opex-dark h-full"
                title="Maintenance"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] font-mono mb-1">
              <span className="text-opex-orange font-bold">Option B (5 ans)</span>
              <span className="font-bold text-opex-orange tabular-nums">{tcoB.toLocaleString()} €</span>
            </div>
            <div className="h-5 rounded-md bg-opex-bg overflow-hidden flex" style={{ width: `${pctB}%` }}>
              <div style={{ width: `${(acqB / tcoB) * 100}%` }} className="bg-opex-orange-tint-300 h-full" title="Acquisition" />
              <div
                style={{ width: `${((opAnnualB * years) / tcoB) * 100}%` }}
                className="bg-opex-orange-bright h-full"
                title="Exploitation"
              />
              <div
                style={{ width: `${((maintAnnualB * years) / tcoB) * 100}%` }}
                className="bg-opex-orange h-full"
                title="Maintenance"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
