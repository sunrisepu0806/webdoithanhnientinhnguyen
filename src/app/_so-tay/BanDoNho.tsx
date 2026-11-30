import { chieu, huyen, lanCan } from './ban-do-binh-dinh';

const NAVY = '#1f45b5';

// Bản đồ nhỏ quanh một điểm đến, dùng ranh giới thật như bản đồ lớn.
export default function BanDoNho({ lat, lon, so, chuDay, ban = 150 }: { lat: number; lon: number; so: number; chuDay: string; ban?: number }) {
  const p = chieu(lat, lon);
  const khung = `${p.x - ban} ${p.y - ban} ${ban * 2} ${ban * 2}`;
  const co = ban / 11;
  // Bản đồ phóng gần (Quy Nhơn): tên nằm ngay chỗ ghim thì dời xuống dưới vòng tròn của ghim
  const yTen = (h: (typeof huyen)[number]) => {
    const nuaRong = h.ten.length * co * 0.35;
    const biChe = ban < 100 && Math.abs(h.cx - p.x) < nuaRong + ban / 5 && h.cy > p.y - ban * 0.42 && h.cy - co < p.y + ban / 5;
    return biChe ? p.y + ban / 5 + co * 1.2 : h.cy;
  };
  return (
    <svg viewBox={khung} className="block aspect-square w-full" role="img" aria-label="Vị trí điểm đến trên bản đồ">
      <defs>
        <pattern id={`song-nho-${so}`} width="32" height="14" patternUnits="userSpaceOnUse">
          <path d="M2 7 q7 -5 14 0 t14 0" stroke="#c7d7f5" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </pattern>
      </defs>
      <rect x={p.x - ban} y={p.y - ban} width={ban * 2} height={ban * 2} fill="#a9c4ef" />
      <rect x={p.x - ban} y={p.y - ban} width={ban * 2} height={ban * 2} fill={`url(#song-nho-${so})`} />
      <g fill="#f3f8f3" stroke="#cfe3d3" strokeWidth="1">{lanCan.map(h => <path key={h.ten} d={h.d} />)}</g>
      <g filter="url(#net-tay)">
        {huyen.map(h => <path key={h.ten} d={h.d} fill="#c9d6f5" stroke="#fff" strokeWidth="2" />)}
      </g>
      {huyen.map(h => (
        <text key={h.ten} x={h.cx} y={yTen(h)} textAnchor="middle" fontSize={co} fontWeight="800" fill={NAVY} opacity="0.55" className={chuDay}>{h.ten.toUpperCase()}</text>
      ))}
      <circle cx={p.x} cy={p.y} r={ban / 5} fill="#16883f" opacity="0.18" />
      <g transform={`translate(${p.x} ${p.y}) scale(${ban / 150})`}>
        <path d="M-7 -7 L7 7 M7 -7 L-7 7" stroke="#16883f" strokeWidth="5" strokeLinecap="round" />
        <path d="M0 -5 V-28" stroke={NAVY} strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="0" cy="-44" r="17" fill="#16883f" stroke="#fff" strokeWidth="3.5" />
        <text x="0" y="-38" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff" className={chuDay}>{so}</text>
      </g>
    </svg>
  );
}
