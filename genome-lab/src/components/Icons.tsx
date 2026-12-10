export function Logo({ size = 38 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4fd1ff" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#0d1528" stroke="url(#lg1)" strokeWidth="2" />
      <path d="M22 10 C 42 22, 22 42, 42 54" stroke="#4fd1ff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M42 10 C 22 22, 42 42, 22 54" stroke="#a78bfa" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {[17, 25, 39, 47].map((y, i) => (
        <line key={y} x1={i % 2 ? 26 : 25} x2={i % 2 ? 38 : 39} y1={y} y2={y} stroke={['#3ddc84', '#ffc857', '#4ea8ff', '#ff5d6c'][i]} strokeWidth="2.6" strokeLinecap="round" />
      ))}
    </svg>
  );
}
