// Bộ hoa lá vẽ tay dùng chung (SVG): hoa mai, nụ, lá có gân, cành mai.
// Tất cả vẽ quanh gốc (0,0); đặt chỗ bằng <g transform="translate(x y)">.

const VIEN = '#b07a12'; // viền hoa mai nâu vàng cho mềm hơn viền xanh

// Lá có gân giữa và gân phụ. dai: chiều dài, goc: độ xoay
export function La({ dai = 40, goc = 0, mau = '#7cc68d', vien = '#16883f', x = 0, y = 0 }: { dai?: number; goc?: number; mau?: string; vien?: string; x?: number; y?: number }) {
  const r = dai / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${goc})`}>
      <path d={`M0 0 C${r * 0.5} ${-r * 0.55} ${r * 1.4} ${-r * 0.55} ${dai} 0 C${r * 1.4} ${r * 0.55} ${r * 0.5} ${r * 0.55} 0 0 Z`} fill={mau} stroke={vien} strokeWidth={Math.max(1.5, dai / 22)} strokeLinejoin="round" />
      <path d={`M${dai * 0.04} 0 Q${r} ${-dai * 0.03} ${dai * 0.94} 0`} fill="none" stroke={vien} strokeWidth={Math.max(1, dai / 32)} strokeLinecap="round" />
      {[0.32, 0.52, 0.72].map(t => (
        <g key={t}>
          <path d={`M${dai * t} 0 L${dai * (t + 0.12)} ${-dai * 0.14}`} stroke={vien} strokeWidth={Math.max(0.8, dai / 45)} strokeLinecap="round" opacity="0.7" />
          <path d={`M${dai * t} 0 L${dai * (t + 0.12)} ${dai * 0.14}`} stroke={vien} strokeWidth={Math.max(0.8, dai / 45)} strokeLinecap="round" opacity="0.7" />
        </g>
      ))}
    </g>
  );
}

// Hoa mai 5 cánh tròn, hai lớp màu, nhụy có chấm
export function HoaMai({ r = 16, goc = 0, x = 0, y = 0 }: { r?: number; goc?: number; x?: number; y?: number }) {
  const canh = 'M0 0 C' + `${-r * 0.55} ${-r * 0.35} ${-r * 0.62} ${-r * 1.05} 0 ${-r * 1.1} C${r * 0.62} ${-r * 1.05} ${r * 0.55} ${-r * 0.35} 0 0 Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${goc})`}>
      {[0, 72, 144, 216, 288].map(g => (
        <g key={g} transform={`rotate(${g})`}>
          <path d={canh} fill="#ffd23f" stroke={VIEN} strokeWidth={Math.max(1.2, r / 12)} strokeLinejoin="round" />
          <path d={canh} transform="scale(0.55)" fill="#fff3a6" />
        </g>
      ))}
      {[0, 60, 120, 180, 240, 300].map(g => (
        <g key={g} transform={`rotate(${g})`}>
          <path d={`M0 0 L0 ${-r * 0.55}`} stroke={VIEN} strokeWidth={Math.max(0.8, r / 22)} strokeLinecap="round" />
          <circle cy={-r * 0.6} r={Math.max(1.2, r / 12)} fill="#e07a12" />
        </g>
      ))}
      <circle r={r * 0.2} fill="#e07a12" stroke={VIEN} strokeWidth="1" />
    </g>
  );
}

// Nụ hoa mai
export function Nu({ x = 0, y = 0, goc = 0, r = 6 }: { x?: number; y?: number; goc?: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${goc})`}>
      <path d={`M0 0 L0 ${-r * 0.8}`} stroke="#6b4423" strokeWidth={r / 3} strokeLinecap="round" />
      <ellipse cy={-r * 1.5} rx={r * 0.7} ry={r} fill="#ffd23f" stroke={VIEN} strokeWidth={r / 5} />
      <path d={`M${-r * 0.6} ${-r * 0.9} Q0 ${-r * 0.3} ${r * 0.6} ${-r * 0.9}`} fill="#7cc68d" stroke="#16883f" strokeWidth={r / 6} />
    </g>
  );
}

// Cành mai cong có hoa, nụ và lá non. co: tỉ lệ
export function CanhMai({ co = 1, lat = false }: { co?: number; lat?: boolean }) {
  return (
    <g transform={`scale(${lat ? -co : co} ${co})`}>
      <path d="M0 0 C20 -40 10 -90 40 -130 C60 -158 90 -170 120 -176" fill="none" stroke="#6b4423" strokeWidth="7" strokeLinecap="round" />
      <path d="M22 -64 C40 -76 62 -78 82 -72" fill="none" stroke="#6b4423" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M44 -134 C38 -150 40 -166 52 -180" fill="none" stroke="#6b4423" strokeWidth="4" strokeLinecap="round" />
      <La x={82} y={-72} dai={26} goc={-20} />
      <La x={30} y={-100} dai={22} goc={200} />
      <La x={120} y={-176} dai={22} goc={-30} />
      <HoaMai x={78} y={-70} r={15} goc={10} />
      <HoaMai x={40} y={-128} r={18} goc={-15} />
      <HoaMai x={112} y={-174} r={14} goc={20} />
      <HoaMai x={14} y={-40} r={12} goc={30} />
      <Nu x={52} y={-180} goc={-10} />
      <Nu x={96} y={-164} goc={30} r={5} />
      <Nu x={60} y={-76} goc={60} r={5} />
    </g>
  );
}
