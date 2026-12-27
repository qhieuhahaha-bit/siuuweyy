/** Lá bàng biển đổ bóng lên tường xanh, vẽ bằng SVG. */
const LEAF = "M0 0C-15 -20 -23 -52 -15 -80C-10 -95 10 -95 15 -80C23 -52 15 -20 0 0Z";
const plants = [
  { x: 52, y: 206, s: 1.05, r: 8 },
  { x: 150, y: 222, s: 1.25, r: -18 },
  { x: 238, y: 200, s: 0.95, r: 24 },
];
const shadows = [
  { x: 98, y: 74, s: 0.74, r: 6 },
  { x: 178, y: 112, s: 0.6, r: -22 },
];
const petals = [-118, -76, -38, 0, 40, 78, 120];

export function Leaves() {
  return (
    <svg className="leaves" viewBox="0 0 260 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3fa9bd" />
          <stop offset="1" stopColor="#7cc3cf" />
        </linearGradient>
        <linearGradient id="leaf" x1="0" y1="1" x2="0.6" y2="0">
          <stop offset="0" stopColor="#0c4f47" />
          <stop offset="1" stopColor="#4d9c83" />
        </linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="2.2" /></filter>
      </defs>
      <rect width="260" height="240" fill="url(#wall)" />
      <g className="leaves-shade" fill="#0a5c70" opacity="0.5" filter="url(#soft)">
        {shadows.map((p) => (
          <g key={p.x} transform={`translate(${p.x} ${p.y}) scale(${p.s}) rotate(${p.r})`}>
            <path d="M-2 0L-5 150H5L2 0Z" />
            {[-136, -92, -50, -8, 36, 84, 130].map((a) => <path key={a} d={LEAF} transform={`rotate(${a}) scale(0.62 1)`} />)}
          </g>
        ))}
      </g>
      {plants.map((p) => (
        <g key={p.x} transform={`translate(${p.x} ${p.y}) scale(${p.s}) rotate(${p.r})`}>
          {petals.map((a, i) => (
            <g key={a} transform={`rotate(${a}) scale(${i % 2 ? 0.88 : 1})`}>
              <path d={LEAF} fill="url(#leaf)" stroke="#083e3a" strokeWidth="0.6" />
              <path d="M0 -4V-86" stroke="#bfe0cf" strokeWidth="1.1" opacity="0.75" />
              <path d="M0 -28L-13 -44M0 -28L13 -44M0 -46L-14 -62M0 -46L14 -62M0 -64L-10 -77M0 -64L10 -77" stroke="#bfe0cf" strokeWidth="0.6" opacity="0.5" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
