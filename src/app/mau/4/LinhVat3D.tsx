// Linh vật Đội dựng bằng SVG kiểu "toon 3D": viền đen mảnh như hình vẽ gốc, đổ bóng chuyển sắc để có khối.
// Logo Đội nằm giữa ngực áo.
const VIEN = '#1e293b';

export default function LinhVat3D({ id = 'lv', className = '' }: { id?: string; className?: string }) {
  const g = (ten: string) => `${id}-${ten}`;
  const url = (ten: string) => `url(#${g(ten)})`;

  // Chùm lông: hẹp ở dây buộc, xòe dần và kết thúc bằng 3 múi tròn
  const chum = 'M-7 0 C-14 -40 -24 -80 -30 -108 C-36 -126 -22 -134 -14 -124 C-12 -140 4 -144 8 -128 C16 -142 34 -134 28 -116 C22 -82 14 -40 7 0 Z';
  const veSang = 'M-2 -8 C-8 -44 -14 -80 -20 -110';

  return (
    <svg viewBox="0 0 400 540" role="img" aria-label="Linh vật Đội Thanh niên Tình nguyện QNU" className={className}>
      <defs>
        <radialGradient id={g('da')} cx="38%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f5f7fb" />
          <stop offset="100%" stopColor="#cbd3e4" />
        </radialGradient>
        <radialGradient id={g('mat')} cx="36%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f1f4fa" />
          <stop offset="100%" stopColor="#bcc6dc" />
        </radialGradient>
        <radialGradient id={g('ngoi')} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#020617" />
        </radialGradient>
        <linearGradient id={g('long')} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="45%" stopColor="#5b9df5" />
          <stop offset="100%" stopColor="#a9cdfb" />
        </linearGradient>
        <linearGradient id={g('ao')} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#6fcf86" />
          <stop offset="50%" stopColor="#3c9a58" />
          <stop offset="100%" stopColor="#24683b" />
        </linearGradient>
        <linearGradient id={g('co')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86dc9c" />
          <stop offset="100%" stopColor="#4aa866" />
        </linearGradient>
        <radialGradient id={g('ma')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f7a1b3" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#f7a1b3" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g('bong-dat')} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#312e81" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#312e81" stopOpacity="0" />
        </radialGradient>
        <filter id={g('bong')} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#1e1b4b" floodOpacity="0.22" />
        </filter>
        <clipPath id={g('logo')}><circle cx="200" cy="418" r="23" /></clipPath>
      </defs>

      <ellipse cx="200" cy="520" rx="86" ry="13" fill={url('bong-dat')} />

      <g filter={url('bong')} strokeLinejoin="round" strokeLinecap="round">
        {/* Chân que và bàn chân */}
        <path d="M184 466 L182 506" stroke={VIEN} strokeWidth="7" />
        <path d="M216 466 L218 506" stroke={VIEN} strokeWidth="7" />
        <ellipse cx="174" cy="508" rx="13" ry="6.5" fill={VIEN} />
        <ellipse cx="226" cy="508" rx="13" ry="6.5" fill={VIEN} />
        <ellipse cx="170" cy="505" rx="5" ry="2" fill="#fff" opacity="0.35" />
        <ellipse cx="222" cy="505" rx="5" ry="2" fill="#fff" opacity="0.35" />

        {/* Tay que chống hông */}
        <path d="M134 392 L114 414 L140 440" stroke={VIEN} strokeWidth="6.5" fill="none" />
        <path d="M266 392 L286 414 L260 440" stroke={VIEN} strokeWidth="6.5" fill="none" />
        <circle cx="141" cy="441" r="6" fill={VIEN} />
        <circle cx="259" cy="441" r="6" fill={VIEN} />

        {/* Áo polo dáng chữ A */}
        <path d="M160 350 Q200 340 240 350 L276 374 L264 400 L253 394 L262 468 Q200 480 138 468 L147 394 L136 400 L124 374 Z"
          fill={url('ao')} stroke={VIEN} strokeWidth="4.5" />
        <path d="M152 400 Q146 432 150 460" stroke="#fff" strokeOpacity="0.22" strokeWidth="9" fill="none" />
        <path d="M222 444 Q236 432 244 444" stroke="#14532d" strokeOpacity="0.35" strokeWidth="3.5" fill="none" />
        <path d="M206 456 Q222 446 234 456" stroke="#14532d" strokeOpacity="0.3" strokeWidth="3" fill="none" />
        {/* Cổ áo bẻ */}
        <path d="M168 346 L200 356 L186 380 Z" fill={url('co')} stroke={VIEN} strokeWidth="3.5" />
        <path d="M232 346 L200 356 L214 380 Z" fill={url('co')} stroke={VIEN} strokeWidth="3.5" />

        {/* Logo Đội giữa ngực */}
        <circle cx="200" cy="418" r="27" fill="#fff" stroke={VIEN} strokeWidth="3" />
        <image href="/logo.png" x="177" y="395" width="46" height="46" clipPath={url('logo')} preserveAspectRatio="xMidYMid slice" />
        <ellipse cx="190" cy="404" rx="9" ry="4.5" fill="#fff" opacity="0.5" />

        {/* Chùm lông xanh, buộc dây trắng */}
        {[{ x: 122, y: 156, r: -30, lat: false }, { x: 278, y: 156, r: 30, lat: true }].map(({ x, y, r, lat }) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${r})${lat ? ' scale(-1 1)' : ''}`}>
            <path d={chum} fill={url('long')} stroke={VIEN} strokeWidth="4.5" />
            <path d={veSang} stroke="#fff" strokeOpacity="0.55" strokeWidth="5" fill="none" />
            <path d="M10 -20 C6 -50 2 -80 0 -104" stroke="#1d4ed8" strokeOpacity="0.35" strokeWidth="3" fill="none" />
            <rect x="-11" y="-6" width="22" height="14" rx="5" fill="#f1f5f9" stroke={VIEN} strokeWidth="3.5" />
          </g>
        ))}

        {/* Đầu hình quả trứng */}
        <ellipse cx="200" cy="272" rx="80" ry="90" fill={url('da')} stroke={VIEN} strokeWidth="4.5" />
        <ellipse cx="172" cy="312" rx="34" ry="20" fill="#fff" opacity="0.6" />

        {/* Mắt to sát nhau, nhìn vào trong */}
        {[{ x: 152, dx: 12 }, { x: 248, dx: -10 }].map(({ x, dx }) => (
          <g key={x}>
            <circle cx={x} cy="198" r="52" fill={url('mat')} stroke={VIEN} strokeWidth="5" />
            <circle cx={x + dx} cy="194" r="16" fill={url('ngoi')} />
            <circle cx={x + dx - 5} cy="188" r="5.5" fill="#fff" />
            <circle cx={x + dx + 6} cy="201" r="2.2" fill="#fff" opacity="0.8" />
            <ellipse cx={x - 20} cy="172" rx="15" ry="8" fill="#fff" opacity="0.95" transform={`rotate(-28 ${x - 20} 172)`} />
          </g>
        ))}

        {/* Má hồng và miệng chữ o */}
        <ellipse cx="160" cy="272" rx="26" ry="11" fill={url('ma')} />
        <ellipse cx="240" cy="272" rx="26" ry="11" fill={url('ma')} />
        <ellipse cx="200" cy="300" rx="8" ry="9" fill="#f7a1b3" stroke="#7f1d1d" strokeOpacity="0.5" strokeWidth="1.5" />
        <ellipse cx="200" cy="301" rx="3.5" ry="4.5" fill="#7f1d1d" opacity="0.75" />
      </g>
    </svg>
  );
}
