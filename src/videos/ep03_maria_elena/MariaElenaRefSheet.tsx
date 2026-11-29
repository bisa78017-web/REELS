import React from 'react';
import { INK_V4, MaterialDefsV2 } from '../../v4/MaterialsV2';
import { RigV31 } from '../../v4/RigV31';

const W = 1080;
const H = 1920;

/**
 * STILL QA #1 — HOJA DE REFERENCIA DE MARÍA ELENA MOYANO (RIG MAESTRO V3.1)
 * Muestra:
 *  - 3 etapas de edad (12 años 1971 · 25 años FEPOMUVES · 33 años Teniente Alcaldesa)
 *  - 4 vistas reales (Frontal · Tres Cuartos · Perfil · Espaldas)
 *  - Expresiones sobrias documentales + elenco secundario peruano diverso (cero clones!)
 */
export const MariaElenaRefSheet: React.FC = () => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
    <MaterialDefsV2 prefix="ref" />
    {/* Warm documentary archival board background */}
    <rect width={W} height={H} fill="#f2ece0" />
    <rect x={28} y={28} width={W - 56} height={H - 56} rx={20} fill="none" stroke="#8c7a66" strokeWidth={4} />

    {/* Header Banner */}
    <rect x={54} y={52} width={W - 108} height={124} rx={14} fill="#261f1c" />
    <rect x={54} y={52} width={14} height={124} rx={4} fill="#d9a84e" />
    <text x={88} y={108} fontFamily="Georgia, serif" fontWeight={900} fontSize={34} fill="#f7f3eb">
      RIG MAESTRO V3.1 — MARÍA ELENA MOYANO
    </text>
    <text x={88} y={148} fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={600} fontSize={20} fill="#e6be6c">
      Identidad Afroperuana · 3 Etapas de Edad · 4 Vistas · Expresiones Sobrias · Elenco Peruano
    </text>

    {/* SECTION 1: 3 ETAPAS DE EDAD (12, 25, 33 AÑOS) */}
    <text x={68} y={228} fontFamily="Georgia, serif" fontWeight={900} fontSize={28} fill="#4a382c">
      1. EVOLUCIÓN DE EDAD (1971 → 1984 → 1992)
    </text>
    <line x1={68} y1={242} x2={W - 68} y2={242} stroke="#c7b8a3" strokeWidth={3} />

    {[
      { label: '12 AÑOS · 1971', sub: 'Llegada a VES', stage: 'teen' as const, outfit: 'teenVES' as const, emo: 'hope' as const, x: 215 },
      { label: '25 AÑOS · 1984', sub: 'Presidencia FEPOMUVES', stage: 'young' as const, outfit: 'comedor' as const, emo: 'solidarity' as const, x: 540 },
      { label: '33 AÑOS · 1992', sub: 'Teniente Alcaldesa', stage: 'adult' as const, outfit: 'marchStripes' as const, emo: 'determination' as const, x: 865 },
    ].map((c, i) => (
      <g key={i}>
        <rect x={c.x - 144} y={264} width={288} height={476} rx={16} fill="#faf6ee" stroke="#c7b8a3" strokeWidth={4} />
        <RigV31
          role="mariaElena"
          ageStage={c.stage}
          outfit={c.outfit}
          x={c.x}
          y={668}
          scale={0.76}
          view="threeQuarter"
          emotion={c.emo}
          action={i === 2 ? 'holdFlag' : 'stand'}
          idPrefix={`r_age${i}`}
          seed={10 + i}
        />
        <text x={c.x} y={704} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={23} fill={INK_V4}>
          {c.label}
        </text>
        <text x={c.x} y={730} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={600} fontSize={19} fill="#6e5c4d">
          {c.sub}
        </text>
      </g>
    ))}

    {/* SECTION 2: 4 VISTAS OBLIGATORIAS (ROMPER FRONTALIDAD!) */}
    <text x={68} y={796} fontFamily="Georgia, serif" fontWeight={900} fontSize={28} fill="#4a382c">
      2. HOJA DE VISTAS (FRONTAL · 3/4 · PERFIL REAL · ESPALDAS)
    </text>
    <line x1={68} y1={810} x2={W - 68} y2={810} stroke="#c7b8a3" strokeWidth={3} />

    {[
      { label: 'FRONTAL', view: 'front' as const, action: 'stand' as const, emo: 'serenity' as const, x: 185 },
      { label: 'TRES CUARTOS', view: 'threeQuarter' as const, action: 'megaphoneFist' as const, emo: 'firmness' as const, x: 422 },
      { label: 'PERFIL REAL', view: 'profile' as const, action: 'stirPot' as const, emo: 'concentration' as const, x: 660 },
      { label: 'ESPALDAS', view: 'back' as const, action: 'walkSlow' as const, emo: 'serenity' as const, x: 896 },
    ].map((v, i) => (
      <g key={i}>
        <rect x={v.x - 108} y={830} width={216} height={382} rx={14} fill="#faf6ee" stroke="#c7b8a3" strokeWidth={4} />
        <RigV31
          role="mariaElena"
          ageStage="adult"
          outfit={i === 1 ? 'marchStripes' : i === 2 ? 'comedor' : 'municipal'}
          x={v.x}
          y={1145}
          scale={0.62}
          view={v.view}
          emotion={v.emo}
          action={v.action}
          idPrefix={`r_vw${i}`}
          seed={20 + i}
        />
        <text x={v.x} y={1195} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={20} fill={INK_V4}>
          {v.label}
        </text>
      </g>
    ))}

    {/* SECTION 3: ELENCO SECUNDARIO PERUANO DIFERENCIADO (CERO CLONES!) */}
    <text x={68} y={1272} fontFamily="Georgia, serif" fontWeight={900} fontSize={28} fill="#4a382c">
      3. ELENCO PERUANO DIFERENCIADO (CERO CLONES)
    </text>
    <line x1={68} y1={1286} x2={W - 68} y2={1286} stroke="#c7b8a3" strokeWidth={3} />

    {[
      { label: 'Madre Andina', role: 'madreAndina' as const, emo: 'solidarity' as const, x: 162 },
      { label: 'Vecina Tejida', role: 'vecinaTejida' as const, emo: 'concern' as const, x: 350 },
      { label: 'Dirigente Mayor', role: 'dirigenteMayor' as const, emo: 'firmness' as const, x: 540 },
      { label: 'Padre VES', role: 'padreVES' as const, emo: 'hope' as const, x: 730 },
      { label: 'Hijos (Gustavo)', role: 'ninoGustavo' as const, emo: 'maternal' as const, x: 916 },
    ].map((p, i) => (
      <g key={i}>
        <rect x={p.x - 86} y={1308} width={172} height={370} rx={14} fill="#faf6ee" stroke="#c7b8a3" strokeWidth={3.5} />
        <RigV31
          role={p.role}
          x={p.x}
          y={1622}
          scale={0.58}
          view={i % 2 === 0 ? 'threeQuarter' : 'front'}
          emotion={p.emo}
          idPrefix={`r_cast${i}`}
          seed={40 + i}
        />
        <text x={p.x} y={1660} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={19} fill={INK_V4}>
          {p.label}
        </text>
      </g>
    ))}

    {/* Color Swatches Palette Strip */}
    <g transform="translate(68, 1718)">
      <text x={0} y={24} fontFamily="Georgia, serif" fontWeight={900} fontSize={19} fill="#4a382c">
        PALETA DOCUMENTAL V4 (VES 70s · COMEDORES · PARO · MARCHA · PLAYA · DUELO · LEGADO):
      </text>
      {[
        { col: '#6b3f28', name: 'Piel ME' },
        { col: '#c9ae85', name: 'Arenal 70s' },
        { col: '#a85b42', name: 'Ladrillo VES' },
        { col: '#9ba4ad', name: 'Bruma Lima' },
        { col: '#faf8f2', name: 'Bandera Paz' },
        { col: '#4e95cc', name: 'Playa Lima' },
        { col: '#1e283b', name: 'Amenaza' },
        { col: '#d9a84e', name: 'Legado' },
      ].map((sw, i) => (
        <g key={i} transform={`translate(${i * 119}, 44)`}>
          <rect x={0} y={0} width={104} height={54} rx={8} fill={sw.col} stroke={INK_V4} strokeWidth={4} />
          <text x={52} y={76} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={17} fill="#4a382c">
            {sw.name}
          </text>
        </g>
      ))}
    </g>
  </svg>
);
