import type { ChromosomeInfo } from '../../lib/karyotype';

/** Cromosoma metafásico en SVG (dos cromátidas), altura proporcional a la longitud en Mb. */
export function ChromosomeGlyph({ info, scale = 0.55, x = 0, y = 0, color = '#7cb8ff', selected = false, rotate = 0 }: { info: ChromosomeInfo; scale?: number; x?: number; y?: number; color?: string; selected?: boolean; rotate?: number }) {
  const h = 14 + info.lengthMb * scale;
  const w = 7;
  const cy = 4 + (info.centromereMb / info.lengthMb) * (h - 8);
  const chromatid = (dx: number) => (
    <path
      d={`M${dx} 3 Q${dx} 0 ${dx + w / 2} 0 Q${dx + w} 0 ${dx + w} 3 L${dx + w} ${cy - 3} Q${dx + w} ${cy} ${dx + w - 1.5} ${cy} Q${dx + w} ${cy} ${dx + w} ${cy + 3} L${dx + w} ${h - 3} Q${dx + w} ${h} ${dx + w / 2} ${h} Q${dx} ${h} ${dx} ${h - 3} L${dx} ${cy + 3} Q${dx} ${cy} ${dx + 1.5} ${cy} Q${dx} ${cy} ${dx} ${cy - 3} Z`}
      fill={color}
      stroke={selected ? '#ffc857' : 'rgba(10,20,40,0.6)'}
      strokeWidth={selected ? 2 : 0.8}
    />
  );
  return (
    <g transform={`translate(${x},${y}) rotate(${rotate},${w},${h / 2})`}>
      {info.acrocentric && (
        <>
          <line x1={w / 2 + 0.5} y1={-5} x2={w / 2 + 0.5} y2={0} stroke={color} strokeWidth={1} />
          <line x1={w * 1.5 + 1.5} y1={-5} x2={w * 1.5 + 1.5} y2={0} stroke={color} strokeWidth={1} />
          <circle cx={w / 2 + 0.5} cy={-6} r={1.8} fill={color} />
          <circle cx={w * 1.5 + 1.5} cy={-6} r={1.8} fill={color} />
        </>
      )}
      {chromatid(0)}
      {chromatid(w + 1)}
    </g>
  );
}

export function glyphHeight(info: ChromosomeInfo, scale = 0.55) {
  return 14 + info.lengthMb * scale;
}
