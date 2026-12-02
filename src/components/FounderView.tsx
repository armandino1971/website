import { useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Check, Mail, ShieldCheck } from 'lucide-react';
import { AppView, Language } from '../types';
import {
  CALENDAR_CONTACT_URL,
  CONTACT_EMAIL,
  homeCopy,
  LINKEDIN_URL,
  WHATSAPP_NUMBER,
} from '../data/homeData';

interface FounderViewProps {
  lang: Language;
  onNavigate: (view: AppView, sectionId?: string) => void;
}

const SECTOR_IMAGES = [
  '/src/assets/images/case_aerospace_ops_1795511927919.jpg',
  '/src/assets/images/case_02_rolling_mill_1795798891030.jpg',
  '/src/assets/images/case_chemical_plant_1795511928045.jpg',
  '/src/assets/images/case_luxury_atelier_1795728321959.jpg',
  '/src/assets/images/case_retail_ops_1795728323199.jpg',
  '/src/assets/images/case_nutra_line_1795728320764.jpg',
  '/src/assets/images/case_kaizen_assembly_1795511928523.jpg',
  '/src/assets/images/case_lean_office_1795728324657.jpg',
  '/src/assets/images/case_hr_training_1795728324674.jpg',
];

export function FounderView({ lang, onNavigate }: FounderViewProps) {
  const [portraitError, setPortraitError] = useState(false);
  const [bannerError, setBannerError] = useState(false);
  const [failedSectorImgs, setFailedSectorImgs] = useState<Record<number, boolean>>({});
  const f = homeCopy[lang].founder;
  const isFr = lang === 'fr';

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    isFr
      ? 'Bonjour Armandino, je souhaite échanger sur l’Excellence Opérationnelle et le Lean dans mon entreprise.'
      : 'Olá Armandino, gostaria de falar sobre Excelência Operacional e Lean na minha empresa.'
  )}`;

  return (
    <div className="bg-opex-bg">
      {/* 1. HERO & EXECUTIVE PROFILE */}
      <section className="bg-opex-dark text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12 pb-14 lg:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-opex-orange-bright transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isFr ? 'Retour à l’accueil' : 'Voltar à página inicial'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('hub')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-opex-orange-bright hover:text-white transition-colors cursor-pointer"
            >
              <span>{isFr ? 'Hub des Outils de Diagnostic' : 'Hub de Ferramentas de Diagnóstico'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start lg:items-center">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-opex-orange-bright">
                  {f.kicker}
                </p>

                <h1 className="font-display font-extrabold text-white tracking-tight leading-[1.1] text-balance text-[clamp(1.85rem,3.3vw,2.9rem)]">
                  {f.headline}
                </h1>

                <p className="text-sm sm:text-base font-medium text-opex-orange-glow">
                  {f.role}
                </p>

                <p className="text-xs font-mono text-slate-400">
                  {f.location}
                </p>

                <div className="space-y-3 text-base text-slate-300 leading-relaxed max-w-2xl">
                  {f.bioParagraphs.map((para, idx) => (
                    <p key={idx} className={idx === 2 ? 'text-white font-bold' : ''}>
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={CALENDAR_CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white font-semibold text-sm transition-colors sm:whitespace-nowrap text-center"
                >
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>{isFr ? 'Agenda Direct Armandino' : 'Calendário Direto Armandino'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold border border-slate-700 transition-colors whitespace-nowrap"
                >
                  {f.linkedinBtn}
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 rounded-lg bg-opex-whatsapp hover:bg-opex-whatsapp-hover text-opex-dark text-sm font-bold transition-colors whitespace-nowrap"
                >
                  WhatsApp
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-medium border border-slate-700 transition-colors sm:whitespace-nowrap break-all sm:break-normal"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#1E2229] border border-[#424B5A]/40 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-5 md:grid md:grid-cols-12 md:items-center md:gap-8">
                <div className="w-28 h-36 sm:w-32 sm:h-40 md:w-full md:h-auto md:col-span-5 lg:col-span-6 md:aspect-[3/4] rounded-lg bg-[#1E2229] shrink-0 flex items-center justify-center">
                  {!portraitError ? (
                    <picture className="block w-full h-full">
                      <source srcSet="/assets/aistudio/armandino_3d0f8cc6.webp" type="image/webp" />
                      <img
                        src="/assets/aistudio/armandino_3d0f8cc6.png"
                        alt="Armandino Seixas — OpEx Lean"
                        width={320}
                        height={426}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitError(true)}
                        className="w-full h-full object-cover object-top rounded-lg border-2 border-[#D75700] shadow-lg"
                      />
                    </picture>
                  ) : (
                    <span className="font-display font-bold text-3xl text-slate-300">AS</span>
                  )}
                </div>
                <div className="md:col-span-7 lg:col-span-6 flex flex-col justify-center space-y-2 md:space-y-3.5">
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#D75700]">
                    {isFr ? 'Devise de Terrain' : 'Princípio de Terreno'}
                  </p>
                  <p className="font-display font-bold text-base sm:text-lg md:text-xl text-white leading-snug">
                    {f.deviseTitle}
                  </p>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                    {f.deviseDesc}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#424B5A]/40">
                {f.stats.map((st) => (
                  <div key={st.label}>
                    <p className="font-mono font-bold text-lg sm:text-xl text-opex-orange-bright tabular-nums">{st.value}</p>
                    <p className="text-xs text-slate-400 mt-1 leading-snug">{st.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MANIFESTE & PHILOSOPHY */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-opex-orange">
                {f.expKicker}
              </p>
              <h2 className="font-display font-extrabold text-3xl text-opex-dark text-balance">
                {f.expTitle}
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">{f.expDesc}</p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{f.manifeste}</p>
            </div>

            <div className="lg:col-span-5">
              <blockquote className="bg-opex-bg border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
                <p className="font-display font-semibold text-lg text-opex-dark leading-relaxed">
                  {f.quote}
                </p>
                <footer className="text-xs font-mono font-bold text-opex-orange">
                  — Armandino Seixas · OPEX Lean
                </footer>
              </blockquote>
            </div>
          </div>

          {/* Executive Plant Visual Immersion */}
          {!bannerError && (
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-opex-dark aspect-[16/9] max-h-[420px] w-full">
              <img
                src="/src/assets/images/founder_executive_ops_1796113015621.jpg"
                alt={
                  isFr
                    ? 'Vue panoramique depuis la passerelle d’un site industriel automatisé de précision'
                    : 'Vista panorâmica sobre unidade industrial moderna de produção e precisão'
                }
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-opex-dark via-opex-dark/35 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-opex-orange-bright">
                    {f.bannerTag}
                  </p>
                  <p className="font-display font-bold text-lg sm:text-xl text-white mt-0.5">
                    {f.bannerText}
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-200">
                  {f.bannerMeta}
                </span>
              </div>
            </div>
          )}

          {/* 3 Pillars */}
          <div className="pt-8 border-t border-slate-200 space-y-6">
            <h2 className="font-display font-extrabold text-2xl text-opex-dark">
              {f.pillarsTitle}
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {f.pillars.map((pillar) => (
                <div
                  key={pillar.num}
                  className="bg-opex-bg rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-3"
                >
                  <span className="font-mono font-bold text-lg text-opex-orange tabular-nums block">
                    {pillar.num}.
                  </span>
                  <h3 className="font-display font-bold text-lg text-opex-dark">{pillar.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Double culture Finance & Lean Terrain */}
          <div className="bg-[#1E2229] text-white rounded-2xl border border-[#424B5A]/40 p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="border-l-4 border-[#D75700] pl-4 sm:pl-5 space-y-2">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {isFr
                  ? 'Double culture Finance & Lean Terrain'
                  : 'Dupla cultura Finanças & Lean no Terreno'}
              </h2>
              <p className="text-sm sm:text-base text-[#EAEAEA] leading-relaxed max-w-3xl">
                {isFr
                  ? "Je relie directement les décisions du CODIR aux réalités de l'atelier : chaque chantier se lit dans le P&L, pas dans un classeur."
                  : 'Ligo diretamente as decisões do CODIR à realidade operacional: cada intervenção mede-se no P&L, não em relatórios.'}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {(isFr
                ? [
                    {
                      num: '01',
                      title: 'Pilotage Économique & P&L',
                      credential:
                        '(Maîtrise de Sciences de Gestion Paris-Saclay, DUT Finance-Comptabilité Université Sorbonne Paris Nord)',
                      desc: 'lecture directe des marges, coûts de structure et arbitrages.',
                    },
                    {
                      num: '02',
                      title: 'Excellence Opérationnelle & Flux',
                      credential:
                        '(MBA Lean Services & Pós-graduação Lean Management CLT Porto)',
                      desc: 'flux, élimination des pertes et routines de performance durables.',
                    },
                    {
                      num: '03',
                      title: 'Leadership & Transmission',
                      credential: '(Certificat de Formateur Professionnel / CCP)',
                      desc: 'alignement des managers de proximité et autonomie au Gemba.',
                    },
                  ]
                : [
                    {
                      num: '01',
                      title: 'Gestão Económica & P&L',
                      credential:
                        '(Maîtrise em Ciências de Gestão Paris-Saclay, DUT Finanças e Contabilidade Université Sorbonne Paris Nord)',
                      desc: 'leitura direta de margens, custos de estrutura e decisões orientadas para resultados.',
                    },
                    {
                      num: '02',
                      title: 'Excelência Operacional & Fluxos',
                      credential:
                        '(MBA Lean Services & Pós-graduação Lean Management CLT Porto)',
                      desc: 'fluxos, eliminação de desperdícios e rotinas sustentáveis de desempenho.',
                    },
                    {
                      num: '03',
                      title: 'Liderança & Transferência',
                      credential: '(Certificado de Formador Profissional / CCP)',
                      desc: 'alinhamento de chefias intermédias e autonomia no Gemba.',
                    },
                  ]
              ).map((item) => (
                <div
                  key={item.num}
                  className="bg-white text-[#1E2229] rounded-xl border border-[#EAEAEA] border-t-4 border-t-[#D75700] p-6 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2.5">
                    <span className="font-mono font-bold text-sm text-[#D75700] tabular-nums block">
                      {item.num}.
                    </span>
                    <h3 className="font-display font-bold text-lg text-[#1E2229] leading-snug">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs font-semibold text-[#D75700] bg-[#EAEAEA]/60 px-2.5 py-1.5 rounded leading-relaxed">
                      {item.credential}
                    </p>
                  </div>
                  <p className="text-sm text-[#1E2229]/85 leading-relaxed pt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CREDENTIALS & ANONYMIZED TRACK RECORD */}
      <section className="py-16 lg:py-20 bg-opex-bg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Credentials */}
          <div className="space-y-6">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-opex-dark">
              {f.credentialsTitle}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {f.credentials.map((cred) => (
                <div
                  key={cred.code}
                  className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2.5"
                >
                  <p className="font-mono text-xs font-bold text-opex-orange uppercase tracking-wider">
                    {cred.code}
                  </p>
                  <h3 className="font-display font-bold text-base text-opex-dark leading-snug">
                    {cred.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{cred.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Proven Track Record */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-opex-dark">
                {f.trackTitle}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('home', 'casos')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-opex-orange hover:underline cursor-pointer"
              >
                <span>{isFr ? 'Voir les études de cas détaillées' : 'Ver estudos de caso detalhados'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {f.trackItems.map((item) => (
                <div
                  key={item.label}
                  className="bg-opex-dark text-white rounded-2xl border border-slate-800 p-6 sm:p-7 space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-3 border-b border-slate-800 pb-3">
                    <span className="font-mono font-bold text-2xl text-opex-orange-bright tabular-nums">
                      {item.metric}
                    </span>
                    <span className="text-xs font-mono text-opex-orange-glow">
                      {isFr ? 'Mission vérifiée' : 'Missão verificada'}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">{item.label}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sectors with Direct Operational Photography */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
            <h3 className="font-display font-bold text-lg text-opex-dark">
              {f.sectorsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {f.sectors.map((sec, idx) => {
                const imgSrc = SECTOR_IMAGES[idx % SECTOR_IMAGES.length];
                const hasFailed = Boolean(failedSectorImgs[idx]);
                return (
                  <div
                    key={sec}
                    className="group relative aspect-[16/10] rounded-xl overflow-hidden bg-opex-dark border border-slate-200"
                  >
                    {!hasFailed && (
                      <img
                        src={imgSrc}
                        alt={sec}
                        width={640}
                        height={400}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedSectorImgs((prev) => ({ ...prev, [idx]: true }))
                        }
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-opex-dark via-opex-dark/50 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 text-white">
                      <Check className="w-3.5 h-3.5 text-opex-orange-bright shrink-0" />
                      <span className="text-xs sm:text-sm font-semibold leading-snug">{sec}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM ACTION STRIP */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-opex-dark text-white rounded-2xl border border-slate-800 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <ShieldCheck className="w-7 h-7 text-opex-orange-bright shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                  {isFr
                    ? 'Prêt à lancer un Diagnostic Flash sur votre site ?'
                    : 'Pronto para iniciar um Diagnóstico Flash na sua unidade?'}
                </h2>
                <p className="text-sm text-slate-300 max-w-2xl">
                  {isFr
                    ? 'Évaluez d’abord votre maturité grâce à nos 6 outils gratuits en ligne ou planifiez directement un échange de 20 minutes.'
                    : 'Avalie primeiro a sua maturidade com as nossas 6 ferramentas gratuitas online ou agende diretamente uma conversa de 20 minutos.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto lg:shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('hub')}
                className="px-5 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-sm font-semibold transition-colors cursor-pointer sm:whitespace-nowrap text-center"
              >
                {isFr ? 'Hub des Outils de Diagnostic' : 'Hub de Diagnósticos'}
              </button>
              <a
                href={CALENDAR_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-opex-orange hover:bg-opex-orange-hover text-white text-sm font-semibold transition-colors sm:whitespace-nowrap text-center"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>{isFr ? 'Contacter sur l’Agenda' : 'Contactar via Calendário'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
