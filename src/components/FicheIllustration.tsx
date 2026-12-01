import { memo } from 'react';
import { FicheCategory } from '../data/fiches73';

interface FicheIllustrationProps {
  ficheId: number;
  category: FicheCategory;
  title: string;
  size?: 'card' | 'modal';
  className?: string;
}

/**
 * Pixar-inspired 3D clay/matte-plastic shaded illustration in OpEx Lean tones
 * (warm orange #D75700 / #F97300 / #FFB076 and soft light gray #F4F4F5 / #EAEAEA / #CBD5E1).
 * Uses unique per-SVG defs IDs via prefix so multiple instances never collide in DOM.
 */
export const FicheIllustration = memo(function FicheIllustration({
  ficheId,
  category,
  title,
  size = 'card',
  className = '',
}: FicheIllustrationProps) {
  const uid = `px-${size}-${ficheId}`;

  return (
    <div
      className={`relative overflow-hidden select-none bg-gradient-to-br from-opex-bg via-opex-bg to-opex-gray-stage-end ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 240 144"
        className="w-full h-full block"
        role="img"
        aria-label={title}
      >
        <defs>
          {/* Studio backdrop spotlight */}
          <radialGradient id={`${uid}-bg`} cx="50%" cy="38%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="60%" stopColor="var(--opex-bg)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--opex-gray-stage)" stopOpacity="1" />
          </radialGradient>

          {/* Pixar 3D Glossy Orange Clay Gradient */}
          <linearGradient id={`${uid}-orange`} x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="var(--opex-orange-tint-warm)" />
            <stop offset="38%" stopColor="var(--opex-orange-bright)" />
            <stop offset="82%" stopColor="var(--opex-orange)" />
            <stop offset="100%" stopColor="var(--opex-orange-deep)" />
          </linearGradient>

          {/* Soft Pastel Orange Highlight Gradient */}
          <linearGradient id={`${uid}-orange-soft`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--opex-orange-soft)" />
            <stop offset="65%" stopColor="var(--opex-orange-tint-light)" />
            <stop offset="100%" stopColor="var(--opex-orange-tint-peach)" />
          </linearGradient>

          {/* Pixar 3D Light Gray Matte Clay Gradient */}
          <linearGradient id={`${uid}-gray`} x1="15%" y1="8%" x2="85%" y2="92%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="var(--opex-gray-light)" />
            <stop offset="88%" stopColor="var(--opex-gray-3d)" />
            <stop offset="100%" stopColor="var(--opex-gray-3d-deep)" />
          </linearGradient>

          {/* Medium Cool Gray for 3D depth planes */}
          <linearGradient id={`${uid}-gray-mid`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--opex-gray-mid)" />
            <stop offset="55%" stopColor="var(--opex-gray-3d-mid)" />
            <stop offset="100%" stopColor="var(--opex-gray-3d-dark)" />
          </linearGradient>

          {/* Subtle Charcoal Anchor Gradient (tiny mechanical details only) */}
          <linearGradient id={`${uid}-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--opex-slate)" />
            <stop offset="100%" stopColor="var(--opex-dark)" />
          </linearGradient>

          {/* Soft 3D Sphere Gradient Orange */}
          <radialGradient id={`${uid}-orb-orange`} cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor="var(--opex-orange-tint-mid)" />
            <stop offset="32%" stopColor="var(--opex-orange-bright)" />
            <stop offset="80%" stopColor="var(--opex-orange)" />
            <stop offset="100%" stopColor="var(--opex-orange-dark)" />
          </radialGradient>

          {/* Soft 3D Sphere Gradient Light Gray */}
          <radialGradient id={`${uid}-orb-gray`} cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="52%" stopColor="var(--opex-gray-light)" />
            <stop offset="88%" stopColor="var(--opex-gray-3d-edge)" />
            <stop offset="100%" stopColor="var(--opex-gray-3d-orb)" />
          </radialGradient>

          {/* Ambient contact shadow */}
          <radialGradient id={`${uid}-floor`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--opex-dark)" stopOpacity="0.22" />
            <stop offset="65%" stopColor="var(--opex-dark)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--opex-dark)" stopOpacity="0" />
          </radialGradient>

          <filter id={`${uid}-shadow`} x="-15%" y="-15%" width="135%" height="140%">
            <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="var(--opex-dark)" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Clean studio stage background */}
        <rect width="240" height="144" fill={`url(#${uid}-bg)`} />

        {/* Subtle geometric studio rings */}
        <circle cx="204" cy="24" r="34" fill="#FFFFFF" fillOpacity="0.48" />
        <circle cx="34" cy="124" r="24" fill="var(--opex-orange-tint-light)" fillOpacity="0.22" />

        {/* Soft Pixar stage floor shadow */}
        <ellipse cx="120" cy="124" rx="76" ry="11" fill={`url(#${uid}-floor)`} />

        {/* Render unique Pixar 3D diorama scene per ficheId 1..73 */}
        <g filter={`url(#${uid}-shadow)`}>
          {renderFicheScene(ficheId, category, uid)}
        </g>
      </svg>
    </div>
  );
});

function renderFicheScene(id: number, _category: FicheCategory, uid: string) {
  const O = `url(#${uid}-orange)`;
  const OS = `url(#${uid}-orange-soft)`;
  const G = `url(#${uid}-gray)`;
  const GM = `url(#${uid}-gray-mid)`;
  const D = `url(#${uid}-dark)`;
  const OO = `url(#${uid}-orb-orange)`;
  const OG = `url(#${uid}-orb-gray)`;

  switch (id) {
    // 1. Kaizen — 3D rising steps + smooth upward curve & glowing orb
    case 1:
      return (
        <g>
          <rect x="48" y="92" width="32" height="26" rx="8" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="86" y="74" width="32" height="44" rx="8" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="124" y="54" width="32" height="64" rx="8" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="162" y="34" width="32" height="84" rx="8" fill={O} />
          <path d="M56 76 C84 62, 114 48, 152 26" fill="none" stroke={O} strokeWidth="7" strokeLinecap="round" />
          <path d="M142 22 L158 23 L152 38" fill="none" stroke={O} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="178" cy="24" r="7" fill={OS} />
          <ellipse cx="176" cy="40" rx="10" ry="2.5" fill="#FFFFFF" fillOpacity="0.45" />
        </g>
      );

    // 2. 5S — Shadow board with 5 rounded 3D slot docks & clean orange wrench
    case 2:
      return (
        <g>
          <rect x="46" y="24" width="148" height="94" rx="16" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="58" y="36" width="34" height="70" rx="10" fill={GM} fillOpacity="0.45" />
          <rect x="65" y="46" width="20" height="48" rx="10" fill={O} />
          <circle cx="75" cy="46" r="11" fill={O} />
          <circle cx="75" cy="46" r="4.5" fill="#FFFFFF" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={102 + i * 21} y="42" width="16" height="58" rx="8" fill={i === 2 ? O : OS} />
              <circle cx={110 + i * 21} cy="52" r="4" fill={i === 2 ? '#FFFFFF' : O} />
            </g>
          ))}
          <rect x="54" y="29" width="60" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.7" />
        </g>
      );

    // 3. VSM & Temps de Traversée — Connected 3D value blocks & orange flow ribbon
    case 3:
      return (
        <g>
          <rect x="34" y="40" width="42" height="36" rx="10" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="99" y="40" width="42" height="36" rx="10" fill={O} />
          <rect x="164" y="40" width="42" height="36" rx="10" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M76 58 L97 58 M141 58 L162 58" stroke={O} strokeWidth="5" strokeLinecap="round" />
          {/* Castellation timeline bar underneath */}
          <path d="M36 96 L82 96 L82 108 L112 108 L112 96 L154 96 L154 108 L204 108" fill="none" stroke={GM} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="108" y="90" width="24" height="10" rx="5" fill={O} />
        </g>
      );

    // 4. SMED — Quick-stop orange wheel + twin internal/external speed blocks
    case 4:
      return (
        <g>
          <circle cx="102" cy="74" r="42" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M102 32 A42 42 0 0 1 144 74 L102 74 Z" fill={O} />
          <circle cx="102" cy="74" r="14" fill={OG} />
          <rect x="95" y="20" width="14" height="10" rx="4" fill={D} />
          {/* Externalized setup cube sliding fast */}
          <rect x="156" y="44" width="44" height="24" rx="8" fill={O} />
          <rect x="156" y="76" width="38" height="24" rx="8" fill={OS} />
          <path d="M148 56 L154 56" stroke={O} strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    // 5. DMAIC (Six Sigma) — Smooth light-gray bell curve + 5 orange milestone beads
    case 5:
      return (
        <g>
          <path d="M36 106 C62 106, 82 32, 120 32 C158 32, 178 106, 204 106 Z" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M84 106 C96 76, 105 32, 120 32 C135 32, 144 76, 156 106 Z" fill={O} fillOpacity="0.88" />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={60 + i * 30} cy="112" r="8" fill={i === 2 ? O : OG} stroke="#FFFFFF" strokeWidth="1.5" />
          ))}
        </g>
      );

    // 6. Takt Time — Pixar 3D metronome with tilted orange pendulum
    case 6:
      return (
        <g>
          <path d="M84 114 L98 28 C100 22, 140 22, 142 28 L156 114 C157 118, 83 118, 84 114 Z" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M100 94 L108 42 L132 42 L140 94 Z" fill={OS} />
          <line x1="120" y1="100" x2="150" y2="34" stroke={O} strokeWidth="7" strokeLinecap="round" />
          <circle cx="144" cy="48" r="9" fill={OO} />
          <circle cx="120" cy="100" r="6" fill={D} />
        </g>
      );

    // 7. TRS / OEE — 3D speedometer gauge + 3 Availability/Perf/Quality bars
    case 7:
      return (
        <g>
          <path d="M54 98 A56 56 0 0 1 166 98" fill="none" stroke={GM} strokeWidth="18" strokeLinecap="round" />
          <path d="M54 98 A56 56 0 0 1 152 58" fill="none" stroke={O} strokeWidth="18" strokeLinecap="round" />
          <circle cx="110" cy="98" r="13" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <line x1="110" y1="98" x2="146" y2="62" stroke={D} strokeWidth="5" strokeLinecap="round" />
          <rect x="174" y="48" width="26" height="14" rx="5" fill={O} />
          <rect x="174" y="68" width="20" height="14" rx="5" fill={G} />
          <rect x="174" y="88" width="24" height="14" rx="5" fill={OS} />
        </g>
      );

    // 8. Poka-Yoke — Interlocking gray socket + glossy orange notched key plug
    case 8:
      return (
        <g>
          <path d="M48 40 H112 V58 H96 V86 H112 V106 H48 A10 10 0 0 1 38 96 V50 A10 10 0 0 1 48 40 Z" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M100 60 H126 V40 H182 A10 10 0 0 1 192 50 V96 A10 10 0 0 1 182 106 H126 V84 H100 Z" fill={O} />
          <circle cx="158" cy="73" r="10" fill="#FFFFFF" fillOpacity="0.35" />
        </g>
      );

    // 9. Kanban — 3D rack holding 3 pulled bins & glossy orange pull card
    case 9:
      return (
        <g>
          <rect x="44" y="28" width="152" height="90" rx="14" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="58" y="42" width="54" height="28" rx="7" fill={OS} />
          <rect x="122" y="42" width="54" height="28" rx="7" fill={O} />
          <rect x="58" y="78" width="54" height="28" rx="7" fill={GM} />
          <rect x="122" y="78" width="54" height="28" rx="7" fill={O} fillOpacity="0.82" />
          <rect x="150" y="22" width="28" height="32" rx="6" fill={O} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="164" cy="33" r="3.5" fill="#FFFFFF" />
        </g>
      );

    // 10. PDCA (Roue de Deming) — Thick 4-segment wheel rolling up an orange wedge
    case 10:
      return (
        <g>
          <polygon points="40,116 202,116 202,74" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="118" cy="64" r="34" fill={O} />
          <circle cx="118" cy="64" r="15" fill="var(--opex-bg)" />
          <path d="M118 30 L118 49 M152 64 L133 64 M118 98 L118 79 M84 64 L103 64" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="64" y="102" width="24" height="14" rx="5" fill={O} />
        </g>
      );

    // 11. Ishikawa (Diagramme 5M) — 3D rounded spine & 5 smooth angled branches
    case 11:
      return (
        <g>
          <line x1="44" y1="72" x2="164" y2="72" stroke={G} strokeWidth="9" strokeLinecap="round" />
          <circle cx="176" cy="72" r="20" fill={O} />
          <line x1="68" y1="34" x2="88" y2="72" stroke={O} strokeWidth="6" strokeLinecap="round" />
          <line x1="106" y1="34" x2="126" y2="72" stroke={O} strokeWidth="6" strokeLinecap="round" />
          <line x1="142" y1="34" x2="156" y2="72" stroke={GM} strokeWidth="6" strokeLinecap="round" />
          <line x1="78" y1="110" x2="96" y2="72" stroke={GM} strokeWidth="6" strokeLinecap="round" />
          <line x1="120" y1="110" x2="138" y2="72" stroke={O} strokeWidth="6" strokeLinecap="round" />
          <circle cx="172" cy="67" r="4" fill="#FFFFFF" />
        </g>
      );

    // 12. Les 5 Pourquoi — 5 concentric stepped lenses narrowing to orange root bead
    case 12:
      return (
        <g>
          <circle cx="96" cy="70" r="44" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="106" cy="70" r="33" fill={GM} fillOpacity="0.4" />
          <circle cx="116" cy="70" r="23" fill={OS} />
          <circle cx="126" cy="70" r="14" fill={O} />
          <circle cx="130" cy="70" r="6" fill="#FFFFFF" />
          <rect x="148" y="88" width="42" height="12" rx="6" transform="rotate(35 148 88)" fill={D} />
        </g>
      );

    // 13. 5W2H / QQOQCCP — Rounded 3D compass frame with 6 organized rounded tiles + core
    case 13:
      return (
        <g>
          <rect x="52" y="24" width="136" height="96" rx="18" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          {[0, 1, 2].map((c) => (
            <rect key={`t${c}`} x={66 + c * 38} y="38" width="32" height="24" rx="7" fill={c === 0 ? O : OS} />
          ))}
          {[0, 1, 2].map((c) => (
            <rect key={`b${c}`} x={66 + c * 38} y="70" width="32" height="24" rx="7" fill={c === 2 ? O : GM} fillOpacity={c === 2 ? 1 : 0.65} />
          ))}
          <circle cx="120" cy="108" r="6" fill={O} />
        </g>
      );

    // 14. Méthode 8D — 8 smooth orbiting spheres around central shield
    case 14:
      return (
        <g>
          <circle cx="120" cy="72" r="42" fill="none" stroke={GM} strokeWidth="4" strokeDasharray="6 6" />
          <path d="M120 44 L144 54 V74 C144 88 120 98 120 98 C120 98 96 88 96 74 V54 Z" fill={O} />
          {Array.from({ length: 8 }).map((_, i) => {
            const ang = (i * Math.PI) / 4 - Math.PI / 2;
            const cx = 120 + Math.cos(ang) * 44;
            const cy = 72 + Math.sin(ang) * 44;
            return <circle key={i} cx={cx} cy={cy} r="8" fill={i % 2 === 0 ? OO : OG} stroke="#FFFFFF" strokeWidth="1.5" />;
          })}
        </g>
      );

    // 15. Rapport A3 — Crisp wide landscape sheet with structured mini blocks
    case 15:
      return (
        <g>
          <rect x="38" y="26" width="164" height="92" rx="12" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <line x1="120" y1="34" x2="120" y2="110" stroke={GM} strokeWidth="2" strokeDasharray="4 4" />
          <rect x="48" y="38" width="60" height="16" rx="5" fill={O} />
          <rect x="48" y="62" width="60" height="42" rx="7" fill={OS} />
          <rect x="132" y="38" width="58" height="32" rx="7" fill={GM} fillOpacity="0.45" />
          <rect x="132" y="78" width="58" height="26" rx="7" fill={O} />
        </g>
      );

    // 16. Lean Six Sigma — Interlocked glossy orange flow gear + gray variance dome
    case 16:
      return (
        <g>
          <circle cx="92" cy="70" r="32" fill={O} />
          <circle cx="92" cy="70" r="12" fill="var(--opex-bg)" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <rect key={deg} x="86" y="30" width="12" height="12" rx="4" fill={O} transform={`rotate(${deg} 92 70)`} />
          ))}
          <path d="M114 106 C132 106, 138 44, 158 44 C178 44, 184 106, 202 106 Z" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="158" cy="44" r="6" fill={OO} />
        </g>
      );

    // 17. Les 3 Maux (Muda, Mura, Muri) — Uneven gray vs balanced smooth orange bar
    case 17:
      return (
        <g>
          <rect x="44" y="88" width="152" height="14" rx="7" fill={GM} />
          <polygon points="108,118 132,118 120,102" fill={D} />
          <rect x="52" y="62" width="24" height="26" rx="6" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="82" y="42" width="24" height="46" rx="6" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="128" y="64" width="24" height="24" rx="6" fill={O} />
          <rect x="158" y="64" width="24" height="24" rx="6" fill={O} />
        </g>
      );

    // 18. Management Visuel & AIC — Standing SQCDP whiteboard with orange metrics
    case 18:
      return (
        <g>
          <line x1="74" y1="98" x2="64" y2="118" stroke={D} strokeWidth="5" strokeLinecap="round" />
          <line x1="166" y1="98" x2="176" y2="118" stroke={D} strokeWidth="5" strokeLinecap="round" />
          <rect x="48" y="24" width="144" height="80" rx="14" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="60" y="36" width="54" height="24" rx="6" fill={O} />
          <rect x="122" y="36" width="56" height="24" rx="6" fill={OS} />
          <rect x="60" y="68" width="118" height="22" rx="6" fill={GM} fillOpacity="0.5" />
          <circle cx="164" cy="79" r="6" fill={OO} />
        </g>
      );

    // 19. Standard de Travail (SOP) — Pixar clipboard with 3 crisp sequenced tiles & checkmark
    case 19:
      return (
        <g>
          <rect x="64" y="26" width="112" height="94" rx="14" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="96" y="18" width="48" height="16" rx="6" fill={O} />
          <rect x="78" y="46" width="84" height="16" rx="6" fill={OS} />
          <rect x="78" y="68" width="84" height="16" rx="6" fill={GM} fillOpacity="0.45" />
          <rect x="78" y="90" width="54" height="16" rx="6" fill={GM} fillOpacity="0.45" />
          <circle cx="158" cy="96" r="14" fill={O} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M152 96 L156 100 L165 91" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    // 20. Matrice ILUO — 4x3 grid of circular skill quadrant pies
    case 20:
      return (
        <g>
          <rect x="46" y="24" width="148" height="96" rx="14" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          {[0, 1, 2, 3].map((col) =>
            [0, 1, 2].map((row) => {
              const cx = 72 + col * 32;
              const cy = 46 + row * 26;
              const filled = (col + row) % 2 === 0;
              return (
                <g key={`${col}-${row}`}>
                  <circle cx={cx} cy={cy} r="9" fill={filled ? O : OS} />
                  {!filled && <path d={`M${cx} ${cy - 9} A9 9 0 0 1 ${cx + 9} ${cy} L${cx} ${cy} Z`} fill={O} />}
                </g>
              );
            })
          )}
        </g>
      );

    // 21. Gemba Walk — 3D rounded safety helmet & orange footsteps on factory floor
    case 21:
      return (
        <g>
          <path d="M62 78 C62 42, 92 28, 120 28 C148 28, 178 42, 178 78 Z" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="108" y="24" width="24" height="48" rx="10" fill={O} />
          <rect x="52" y="76" width="136" height="14" rx="7" fill={O} />
          {/* Gemba footsteps */}
          <ellipse cx="86" cy="108" rx="12" ry="6" fill={GM} />
          <ellipse cx="122" cy="108" rx="12" ry="6" fill={O} />
          <ellipse cx="158" cy="108" rx="12" ry="6" fill={GM} />
        </g>
      );

    // 22. Maturité Managériale — 4 ascending curved layers crowned by glowing beacon
    case 22:
      return (
        <g>
          <rect x="44" y="96" width="152" height="18" rx="9" fill={GM} />
          <rect x="62" y="74" width="116" height="18" rx="9" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="80" y="52" width="80" height="18" rx="9" fill={OS} />
          <rect x="98" y="30" width="44" height="18" rx="9" fill={O} />
          <circle cx="120" cy="20" r="8" fill={OO} />
        </g>
      );

    // 23. Supervision Active — 3D rounded binoculars observing a bright orange cell
    case 23:
      return (
        <g>
          <rect x="58" y="42" width="46" height="60" rx="22" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="136" y="42" width="46" height="60" rx="22" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="96" y="60" width="48" height="16" rx="8" fill={O} />
          <circle cx="81" cy="76" r="16" fill={O} />
          <circle cx="159" cy="76" r="16" fill={O} />
          <circle cx="77" cy="71" r="5" fill="#FFFFFF" fillOpacity="0.65" />
          <circle cx="155" cy="71" r="5" fill="#FFFFFF" fillOpacity="0.65" />
        </g>
      );

    // 24. Feedback Technique — Twin smooth 3D dialogue bubbles connected cleanly
    case 24:
      return (
        <g>
          <rect x="44" y="30" width="96" height="54" rx="18" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="64" cy="90" r="9" fill={G} />
          <rect x="102" y="56" width="94" height="50" rx="18" fill={O} />
          <circle cx="176" cy="112" r="8" fill={O} />
          <rect x="118" y="72" width="60" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="118" y="85" width="40" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.55" />
        </g>
      );

    // 25. SMART & OKR — 3D rounded bullseye target with glowing orange center
    case 25:
      return (
        <g>
          <circle cx="120" cy="72" r="46" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="120" cy="72" r="31" fill={OS} />
          <circle cx="120" cy="72" r="16" fill={O} />
          <circle cx="120" cy="72" r="6" fill="#FFFFFF" />
          <line x1="168" y1="30" x2="124" y2="68" stroke={D} strokeWidth="4.5" strokeLinecap="round" />
          <polygon points="168,30 156,28 164,42" fill={O} />
        </g>
      );

    // 26. Leadership Situationnel — 4-position rounded dial & 4 team posture pawns
    case 26:
      return (
        <g>
          <circle cx="120" cy="76" r="40" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M120 36 A40 40 0 0 1 160 76" fill="none" stroke={O} strokeWidth="10" strokeLinecap="round" />
          {[48, 80, 160, 192].map((x, idx) => (
            <g key={x}>
              <circle cx={x} cy={idx === 2 ? 42 : 98} r="9" fill={idx === 2 ? OO : OG} />
              <rect x={x - 9} y={idx === 2 ? 53 : 108} width="18" height="12" rx="6" fill={idx === 2 ? O : GM} />
            </g>
          ))}
        </g>
      );

    // 27. Courbe du Changement — Sculpted smooth S-curve ribbon + orange sphere climbing crest
    case 27:
      return (
        <g>
          <path d="M34 86 C64 86, 76 112, 106 108 C136 104, 152 38, 202 38" fill="none" stroke={G} strokeWidth="16" strokeLinecap="round" />
          <path d="M120 98 C144 82, 158 38, 202 38" fill="none" stroke={O} strokeWidth="10" strokeLinecap="round" />
          <circle cx="182" cy="40" r="13" fill={OO} stroke="#FFFFFF" strokeWidth="2" />
        </g>
      );

    // 28. Réunion Efficace — Top-down round table with 15-min timer arc & 4 team nodes
    case 28:
      return (
        <g>
          <circle cx="120" cy="72" r="32" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M120 72 L120 46 A26 26 0 0 1 146 72 Z" fill={O} />
          {[0, 90, 180, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return <circle key={deg} cx={120 + Math.cos(rad) * 46} cy={72 + Math.sin(rad) * 44} r="10" fill={deg === 0 ? OO : OG} stroke="#FFFFFF" strokeWidth="1.5" />;
          })}
        </g>
      );

    // 29. RETEX / Lessons Learned — Open smooth 3D book with orange idea orb
    case 29:
      return (
        <g>
          <rect x="44" y="42" width="74" height="72" rx="10" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="122" y="42" width="74" height="72" rx="10" fill={OS} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="115" y="42" width="10" height="72" rx="4" fill={GM} />
          <circle cx="158" cy="36" r="16" fill={OO} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="58" y="58" width="46" height="7" rx="3.5" fill={GM} />
          <rect x="58" y="72" width="38" height="7" rx="3.5" fill={GM} />
        </g>
      );

    // 30. Plan d'Action — 3D progress board with orange action pills & check dot
    case 30:
      return (
        <g>
          <rect x="46" y="24" width="148" height="94" rx="16" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="64" y="40" width="74" height="14" rx="7" fill={O} />
          <circle cx="164" cy="47" r="8" fill={OO} />
          <rect x="64" y="64" width="96" height="14" rx="7" fill={OS} />
          <rect x="64" y="64" width="54" height="14" rx="7" fill={O} />
          <rect x="64" y="88" width="84" height="14" rx="7" fill={GM} fillOpacity="0.55" />
        </g>
      );

    // 31. Matrice Gain / Effort — 2x2 platform with large orange Quick-Win bubble top-left
    case 31:
      return (
        <g>
          <rect x="48" y="24" width="144" height="94" rx="16" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="58" y="34" width="60" height="36" rx="9" fill={OS} />
          <line x1="120" y1="32" x2="120" y2="110" stroke={GM} strokeWidth="2.5" />
          <line x1="56" y1="72" x2="184" y2="72" stroke={GM} strokeWidth="2.5" />
          <circle cx="88" cy="52" r="14" fill={OO} />
          <circle cx="152" cy="52" r="9" fill={OG} />
          <circle cx="152" cy="90" r="8" fill={GM} />
        </g>
      );

    // 32. Matrice d'Eisenhower — 2x2 tray isolating urgent glowing orange block
    case 32:
      return (
        <g>
          <rect x="50" y="26" width="66" height="42" rx="10" fill={O} />
          <rect x="124" y="26" width="66" height="42" rx="10" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="50" y="74" width="66" height="42" rx="10" fill={OS} />
          <rect x="124" y="74" width="66" height="42" rx="10" fill={GM} fillOpacity="0.6" />
          <circle cx="83" cy="47" r="9" fill="#FFFFFF" fillOpacity="0.88" />
        </g>
      );

    // 33. Les Temps d'État (TRS) & 6 Pertes — Layered tall pillar showing net good time
    case 33:
      return (
        <g>
          <rect x="64" y="26" width="112" height="22" rx="7" fill={GM} />
          <rect x="64" y="52" width="112" height="22" rx="7" fill={OS} />
          <rect x="64" y="78" width="112" height="40" rx="10" fill={O} />
          <rect x="74" y="88" width="92" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.45" />
          <circle cx="48" cy="98" r="10" fill={OG} />
        </g>
      );

    // 34. Théorie des Contraintes (TOC) — Funnel pipe with bright orange bottleneck ring
    case 34:
      return (
        <g>
          <path d="M36 38 L98 56 L142 56 L204 38 V106 L142 88 L98 88 L36 106 Z" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="102" y="48" width="36" height="48" rx="12" fill={O} />
          <circle cx="72" cy="72" r="9" fill={OG} />
          <circle cx="120" cy="72" r="9" fill="#FFFFFF" fillOpacity="0.8" />
          <circle cx="168" cy="72" r="9" fill={OO} />
        </g>
      );

    // 35. KPIs de Production (SQCDP) — 5 crisp rounded letter pillars S-Q-C-D-P
    case 35:
      return (
        <g>
          {['S', 'Q', 'C', 'D', 'P'].map((ch, idx) => (
            <g key={ch}>
              <rect x={34 + idx * 35} y={idx % 2 === 0 ? 34 : 44} width="29" height="68" rx="10" fill={idx === 1 || idx === 3 ? O : G} stroke="#FFFFFF" strokeWidth="1.5" />
              <text
                x={48.5 + idx * 35}
                y={idx % 2 === 0 ? 74 : 84}
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="14"
                fill={idx === 1 || idx === 3 ? '#FFFFFF' : 'var(--opex-dark)'}
              >
                {ch}
              </text>
            </g>
          ))}
        </g>
      );

    // 36. Make or Buy — 3D balanced scale comparing internal factory gear vs external box
    case 36:
      return (
        <g>
          <rect x="114" y="40" width="12" height="76" rx="6" fill={G} />
          <rect x="54" y="46" width="132" height="10" rx="5" fill={D} />
          <rect x="46" y="68" width="42" height="32" rx="9" fill={O} />
          <circle cx="173" cy="84" r="18" fill={OG} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="92" y="108" width="56" height="12" rx="6" fill={GM} />
        </g>
      );

    // 37. Stratégies (MTS, ATO, MTO, ETO) — Pipeline divided by orange decoupling gate
    case 37:
      return (
        <g>
          <rect x="34" y="56" width="172" height="30" rx="15" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="34" y="56" width="84" height="30" rx="15" fill={GM} fillOpacity="0.55" />
          <rect x="112" y="34" width="16" height="74" rx="8" fill={O} />
          <circle cx="176" cy="71" r="10" fill={OO} />
        </g>
      );

    // 38. Le Juste à Temps (JAT) — Sleek track delivering one synchronized glowing cube
    case 38:
      return (
        <g>
          <rect x="36" y="84" width="168" height="22" rx="11" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          {[58, 98, 138, 178].map((x) => (
            <circle key={x} cx={x} cy="95" r="5" fill={GM} />
          ))}
          <rect x="98" y="40" width="44" height="40" rx="12" fill={O} />
          <circle cx="176" cy="48" r="16" fill={OS} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M176 40 V48 L182 52" fill="none" stroke={O} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    // 39. AMDEC (FMEA) — 3D Rubik-like risk block highlighting top-right critical cube
    case 39:
      return (
        <g>
          <rect x="64" y="34" width="48" height="38" rx="9" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="118" y="34" width="48" height="38" rx="9" fill={O} />
          <rect x="64" y="78" width="48" height="38" rx="9" fill={GM} />
          <rect x="118" y="78" width="48" height="38" rx="9" fill={OS} />
          <text x="142" y="58" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="14" fill="#FFFFFF">!</text>
        </g>
      );

    // 40. Maintenance MBF / RCM — Shielded precision gear with orange pulse heartline
    case 40:
      return (
        <g>
          <path d="M120 24 L172 44 V78 C172 104 120 120 120 120 C120 120 68 104 68 78 V44 Z" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="120" cy="70" r="22" fill={O} />
          <path d="M98 70 H110 L116 58 L124 82 L130 70 H142" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    // 41. MTBF, MTTR, MTTF — Uptime timeline bar with tall clean gray runs & thin orange pit-stop
    case 41:
      return (
        <g>
          <rect x="34" y="46" width="70" height="44" rx="10" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="110" y="70" width="22" height="20" rx="6" fill={O} />
          <rect x="138" y="46" width="68" height="44" rx="10" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <line x1="36" y1="106" x2="204" y2="106" stroke={GM} strokeWidth="5" strokeLinecap="round" />
          <circle cx="121" cy="48" r="8" fill={OO} />
        </g>
      );

    // 42. TPM — Clean glowing orange gear encircled by 8 crisp maintenance spheres
    case 42:
      return (
        <g>
          <circle cx="120" cy="72" r="24" fill={O} />
          <circle cx="120" cy="72" r="9" fill="#FFFFFF" />
          {Array.from({ length: 8 }).map((_, i) => {
            const ang = (i * Math.PI) / 4;
            return (
              <circle
                key={i}
                cx={120 + Math.cos(ang) * 42}
                cy={72 + Math.sin(ang) * 42}
                r="9"
                fill={G}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            );
          })}
        </g>
      );

    // 43. Arbre des Causes — Root nodes converging smoothly into single top sphere
    case 43:
      return (
        <g>
          <path d="M62 104 L92 70 L120 36 M116 104 L92 70 M178 104 L148 70 L120 36" fill="none" stroke={GM} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="120" cy="36" r="14" fill={OO} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="62" cy="104" r="10" fill={OG} />
          <circle cx="116" cy="104" r="10" fill={OG} />
          <circle cx="178" cy="104" r="10" fill={OO} />
        </g>
      );

    // 44. Qu'est-ce que la Supply Chain ? — 3 interlocking hubs linked by sweeping orange flow arc
    case 44:
      return (
        <g>
          <path d="M46 72 C76 30, 164 30, 194 72" fill="none" stroke={O} strokeWidth="7" strokeLinecap="round" />
          <rect x="34" y="64" width="38" height="38" rx="12" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="101" y="54" width="38" height="48" rx="12" fill={O} />
          <rect x="168" y="64" width="38" height="38" rx="12" fill={G} stroke="#FFFFFF" strokeWidth="2" />
        </g>
      );

    // 45. FIFO - LIFO - FEFO — Gravity flow rack with front cube cleanly advancing out
    case 45:
      return (
        <g>
          <line x1="42" y1="84" x2="174" y2="100" stroke={D} strokeWidth="7" strokeLinecap="round" />
          <rect x="46" y="48" width="32" height="30" rx="8" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="84" y="52" width="32" height="30" rx="8" fill={OS} />
          <rect x="122" y="56" width="32" height="30" rx="8" fill={O} />
          <rect x="164" y="64" width="34" height="32" rx="9" fill={OO} stroke="#FFFFFF" strokeWidth="2" />
        </g>
      );

    // 46. Les 6 Fonctions du Stock — Hexagonal warehouse vault with 6 outer storage pods
    case 46:
      return (
        <g>
          <polygon points="120,44 146,59 146,89 120,104 94,89 94,59" fill={O} />
          {Array.from({ length: 6 }).map((_, i) => {
            const ang = (i * Math.PI) / 3 - Math.PI / 6;
            return (
              <rect
                key={i}
                x={120 + Math.cos(ang) * 44 - 10}
                y={74 + Math.sin(ang) * 40 - 10}
                width="20"
                height="20"
                rx="6"
                fill={G}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            );
          })}
        </g>
      );

    // 47. Coût du Stock — Tall gray crate stack compressing an orange cost dial
    case 47:
      return (
        <g>
          <rect x="52" y="72" width="60" height="40" rx="10" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="64" y="34" width="44" height="34" rx="9" fill={OS} />
          <circle cx="156" cy="76" r="34" fill={O} />
          <text x="156" y="84" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="24" fill="#FFFFFF">€</text>
        </g>
      );

    // 48. Unités de Marchandises & Transport — Nested carton on Euro pallet
    case 48:
      return (
        <g>
          <rect x="44" y="96" width="152" height="18" rx="6" fill={O} />
          <rect x="58" y="54" width="54" height="38" rx="9" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="118" y="42" width="64" height="50" rx="10" fill={OS} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="74" y="30" width="38" height="20" rx="6" fill={O} />
        </g>
      );

    // 49. Taux de Service Logistique (OTIF) — Crisp package sealed with glowing checkmark
    case 49:
      return (
        <g>
          <rect x="56" y="34" width="96" height="82" rx="16" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="90" y="34" width="28" height="22" rx="4" fill={OS} />
          <circle cx="156" cy="78" r="28" fill={O} stroke="#FFFFFF" strokeWidth="3" />
          <path d="M144 78 L152 86 L168 68" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    // 50. Analyse ABC (Pareto) — Tall orange A bar + medium/short gray bars + smooth arc
    case 50:
      return (
        <g>
          <rect x="48" y="34" width="38" height="84" rx="10" fill={O} />
          <rect x="100" y="64" width="38" height="54" rx="10" fill={OS} />
          <rect x="152" y="90" width="38" height="28" rx="10" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M48 92 C84 52, 132 32, 190 28" fill="none" stroke={D} strokeWidth="5" strokeLinecap="round" />
          <circle cx="67" cy="64" r="6" fill="#FFFFFF" />
        </g>
      );

    // 51. Classification ABC-XYZ — 3x3 isometric-style square matrix with glowing AX corner
    case 51:
      return (
        <g>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={62 + c * 40}
                y={26 + r * 32}
                width="34"
                height="26"
                rx="7"
                fill={r === 0 && c === 0 ? O : r + c <= 1 ? OS : G}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            ))
          )}
        </g>
      );

    // 52. Flux Poussés vs Flux Tirés — Top heavy piled push blocks vs clean spaced orange pull flow
    case 52:
      return (
        <g>
          <rect x="44" y="32" width="152" height="32" rx="10" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="52" y="38" width="24" height="20" rx="5" fill={GM} />
          <rect x="80" y="38" width="24" height="20" rx="5" fill={GM} />
          <rect x="108" y="38" width="24" height="20" rx="5" fill={GM} />
          <rect x="44" y="78" width="152" height="34" rx="10" fill={OS} />
          <rect x="64" y="85" width="24" height="20" rx="6" fill={O} />
          <rect x="136" y="85" width="24" height="20" rx="6" fill={O} />
        </g>
      );

    // 53. Processus de Gestion d'Entrepôt — 4 rounded warehouse stage tiles connected in sequence
    case 53:
      return (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={34 + i * 44}
              y={i % 2 === 0 ? 44 : 62}
              width="38"
              height="44"
              rx="10"
              fill={i === 1 || i === 3 ? O : G}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          ))}
        </g>
      );

    // 54. L'Entrepôt Idéal & Zonage — Floor zone plate with glowing fast-pick orange front strip
    case 54:
      return (
        <g>
          <rect x="42" y="28" width="156" height="88" rx="16" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="56" y="42" width="128" height="22" rx="7" fill={GM} fillOpacity="0.45" />
          <rect x="56" y="70" width="84" height="32" rx="8" fill={O} />
          <rect x="148" y="70" width="36" height="32" rx="8" fill={OS} />
        </g>
      );

    // 55. Configurations d'Entrepôt (Traversant vs U) — Sleek 3D U-turn curved ribbon
    case 55:
      return (
        <g>
          <rect x="46" y="26" width="148" height="92" rx="16" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M78 106 V58 C78 44, 162 44, 162 58 V106" fill="none" stroke={O} strokeWidth="14" strokeLinecap="round" />
          <polygon points="150,96 174,96 162,114" fill={O} />
        </g>
      );

    // 56. KPIs d'Entrepôt — Dashboard card with 4 crisp orange miniature bar/ring readouts
    case 56:
      return (
        <g>
          <rect x="46" y="24" width="148" height="96" rx="16" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="84" cy="56" r="16" fill="none" stroke={O} strokeWidth="8" strokeDasharray="72 28" />
          <rect x="120" y="42" width="56" height="12" rx="6" fill={O} />
          <rect x="120" y="60" width="40" height="12" rx="6" fill={OS} />
          <rect x="64" y="84" width="112" height="18" rx="8" fill={GM} fillOpacity="0.5" />
        </g>
      );

    // 57. Modes de Préparation de Commandes — Pick cart holding 3 sorted colored totes
    case 57:
      return (
        <g>
          <rect x="54" y="76" width="118" height="18" rx="8" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M172 86 L186 44" stroke={D} strokeWidth="6" strokeLinecap="round" />
          <rect x="64" y="44" width="28" height="30" rx="7" fill={O} />
          <rect x="98" y="44" width="28" height="30" rx="7" fill={OS} />
          <rect x="132" y="44" width="28" height="30" rx="7" fill={O} />
          <circle cx="76" cy="106" r="10" fill={D} />
          <circle cx="152" cy="106" r="10" fill={D} />
        </g>
      );

    // 58. Cross Docking — Direct express bridge sweeping inbound dock to outbound dock
    case 58:
      return (
        <g>
          <rect x="38" y="44" width="46" height="56" rx="12" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="156" y="44" width="46" height="56" rx="12" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <path d="M74 72 H166" stroke={O} strokeWidth="14" strokeLinecap="round" />
          <rect x="104" y="54" width="32" height="36" rx="9" fill={OO} stroke="#FFFFFF" strokeWidth="2" />
        </g>
      );

    // 59. Leviers de Réduction des Stocks — Tall gray inventory bar shrinking down to slim orange box
    case 59:
      return (
        <g>
          <rect x="54" y="30" width="44" height="84" rx="10" fill={GM} />
          <rect x="142" y="76" width="44" height="38" rx="10" fill={O} />
          <path d="M108 56 C126 56, 134 62, 138 72" fill="none" stroke={O} strokeWidth="6" strokeLinecap="round" />
          <polygon points="128,70 144,76 142,60" fill={O} />
        </g>
      );

    // 60. Calcul du Stock de Sécurité — Container holding calm gray inventory above orange safety cushion
    case 60:
      return (
        <g>
          <rect x="66" y="28" width="108" height="90" rx="16" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="78" y="84" width="84" height="24" rx="8" fill={O} />
          <path d="M78 58 Q99 46, 120 58 T162 58" fill="none" stroke={GM} strokeWidth="6" strokeLinecap="round" />
        </g>
      );

    // 61. Réalisation des Inventaires — Clean shelf bins + glowing orange scan beam
    case 61:
      return (
        <g>
          <rect x="52" y="32" width="136" height="84" rx="14" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="68" y="46" width="34" height="24" rx="6" fill={OS} />
          <rect x="108" y="46" width="34" height="24" rx="6" fill={GM} />
          <rect x="68" y="78" width="74" height="24" rx="6" fill={GM} fillOpacity="0.45" />
          <line x1="154" y1="38" x2="154" y2="108" stroke={O} strokeWidth="6" strokeLinecap="round" />
          <circle cx="172" cy="72" r="10" fill={OO} />
        </g>
      );

    // 62. Heijunka — Leveling box slots with alternating orange & gray cards
    case 62:
      return (
        <g>
          <rect x="40" y="54" width="160" height="58" rx="12" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={52 + i * 28}
              y={i % 2 === 0 ? 32 : 40}
              width="20"
              height="48"
              rx="6"
              fill={i % 2 === 0 ? O : OS}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          ))}
        </g>
      );

    // 63. Achats vs Approvisionnements — Strategic contract badge paired with replenishment cube
    case 63:
      return (
        <g>
          <rect x="44" y="30" width="70" height="84" rx="14" fill={O} />
          <rect x="58" y="46" width="42" height="8" rx="4" fill="#FFFFFF" />
          <rect x="58" y="62" width="30" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.65" />
          <circle cx="158" cy="74" r="34" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="144" y="60" width="28" height="28" rx="7" fill={OS} />
        </g>
      );

    // 64. Achats Directs vs Indirects — Primary core cylinder vs satellite service capsule
    case 64:
      return (
        <g>
          <rect x="44" y="36" width="72" height="72" rx="16" fill={O} />
          <circle cx="80" cy="72" r="16" fill="#FFFFFF" fillOpacity="0.3" />
          <rect x="128" y="48" width="68" height="48" rx="14" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="162" cy="72" r="12" fill={OS} />
        </g>
      );

    // 65. Processus d'Achat (Sourcing) — Sleek 3D funnel selecting single golden/orange cube
    case 65:
      return (
        <g>
          <polygon points="50,32 190,32 140,80 100,80" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="104" y="76" width="32" height="24" rx="8" fill={G} />
          <circle cx="86" cy="44" r="9" fill={OG} />
          <circle cx="120" cy="44" r="9" fill={OO} />
          <circle cx="154" cy="44" r="9" fill={OG} />
          <rect x="102" y="96" width="36" height="24" rx="8" fill={O} />
        </g>
      );

    // 66. RFI - RFP - RFQ — 3 narrowing stacked proposal cards ending on crisp orange RFQ
    case 66:
      return (
        <g>
          <rect x="44" y="28" width="152" height="30" rx="10" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="60" y="56" width="120" height="30" rx="10" fill={OS} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="78" y="84" width="84" height="32" rx="10" fill={O} />
        </g>
      );

    // 67. Coût Global (TCO) — Iceberg: small gray purchase tip above large submerged orange lifecycle mass
    case 67:
      return (
        <g>
          <polygon points="120,22 146,56 94,56" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <line x1="40" y1="60" x2="200" y2="60" stroke={D} strokeWidth="3.5" strokeDasharray="6 5" />
          <polygon points="84,66 156,66 176,102 120,122 64,102" fill={O} />
        </g>
      );

    // 68. Procure-to-Pay (P2P) — Continuous 4-node rounded orange & gray circular track
    case 68:
      return (
        <g>
          <rect x="58" y="36" width="124" height="72" rx="36" fill="none" stroke={G} strokeWidth="16" />
          <path d="M94 36 H146 A36 36 0 0 1 182 72" fill="none" stroke={O} strokeWidth="16" strokeLinecap="round" />
          <circle cx="62" cy="72" r="12" fill={OG} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="178" cy="72" r="12" fill={OO} stroke="#FFFFFF" strokeWidth="2" />
        </g>
      );

    // 69. Les 6 Leviers de l'Acheteur — 6 radial capsules converging on central savings coin
    case 69:
      return (
        <g>
          {Array.from({ length: 6 }).map((_, i) => {
            const ang = (i * Math.PI) / 3;
            return (
              <line
                key={i}
                x1="120"
                y1="72"
                x2={120 + Math.cos(ang) * 44}
                y2={72 + Math.sin(ang) * 40}
                stroke={i % 2 === 0 ? O : GM}
                strokeWidth="7"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="120" cy="72" r="22" fill={O} stroke="#FFFFFF" strokeWidth="2" />
          <text x="120" y="79" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="18" fill="#FFFFFF">-€</text>
        </g>
      );

    // 70. S&OP / PIC — Bridge linking wavy Demand (left) to steady Capacity cubes (right)
    case 70:
      return (
        <g>
          <path d="M40 94 C54 54, 72 54, 88 94" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="148" y="54" width="52" height="50" rx="10" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="78" y="74" width="84" height="16" rx="8" fill={O} />
          <circle cx="120" cy="48" r="13" fill={OO} />
        </g>
      );

    // 71. Analyse Financière (P&L & Bilan) — Stepped waterfall financial blocks to EBITDA
    case 71:
      return (
        <g>
          <rect x="44" y="30" width="32" height="86" rx="8" fill={G} stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="84" y="50" width="32" height="36" rx="8" fill={OS} />
          <rect x="124" y="68" width="32" height="24" rx="8" fill={GM} />
          <rect x="164" y="54" width="32" height="62" rx="8" fill={O} />
        </g>
      );

    // 72. Charte Projet — Framed landscape charter badge with orange seal ribbon
    case 72:
      return (
        <g>
          <rect x="50" y="26" width="140" height="92" rx="16" fill={G} stroke="#FFFFFF" strokeWidth="2" />
          <rect x="66" y="42" width="108" height="14" rx="6" fill={O} />
          <rect x="66" y="66" width="66" height="10" rx="5" fill={GM} />
          <rect x="66" y="84" width="52" height="10" rx="5" fill={GM} />
          <circle cx="160" cy="86" r="16" fill={OO} stroke="#FFFFFF" strokeWidth="2" />
        </g>
      );

    // 73. Carte des Parties Prenantes — Constellation orbiting glossy central orange stakeholder hub
    case 73:
    default:
      return (
        <g>
          <circle cx="120" cy="72" r="42" fill="none" stroke={GM} strokeWidth="2.5" strokeDasharray="5 5" />
          <line x1="120" y1="72" x2="72" y2="44" stroke={GM} strokeWidth="4" />
          <line x1="120" y1="72" x2="170" y2="48" stroke={O} strokeWidth="4" />
          <line x1="120" y1="72" x2="162" y2="104" stroke={GM} strokeWidth="4" />
          <circle cx="120" cy="72" r="20" fill={OO} stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="72" cy="44" r="10" fill={OG} />
          <circle cx="170" cy="48" r="12" fill={OO} />
          <circle cx="162" cy="104" r="10" fill={OG} />
        </g>
      );
  }
}
