// Sợi chỉ chạy xuyên trang điểm đến. Trang chia thành các đoạn xếp liền nhau, mỗi đoạn chỉ bắt đầu đúng
// chỗ đoạn trước kết thúc: ngang (trái → phải) · mép phải · ngang (phải → trái) · mép trái.
// Hai đoạn ở mép chỉ hiện trên máy tính, nơi có đủ lề.
const XANH_LA = '#16883f';

const net = { fill: 'none', stroke: XANH_LA, strokeWidth: 3.5, strokeLinecap: 'round' as const, vectorEffect: 'non-scaling-stroke' as const };

export function Cuc({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="-20 -20 40 40" className={`absolute size-9 -translate-x-1/2 -translate-y-1/2 sm:size-11 ${className}`}>
      <circle r="17" fill={XANH_LA} stroke="#1f45b5" strokeWidth="3" />
      <circle r="11" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
      {[[-4, -4], [4, -4], [-4, 4], [4, 4]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="2.4" fill="#1f45b5" />)}
    </svg>
  );
}

// Đoạn ngang, cao cố định. veTrai: chạy từ phải sang trái
export function ChiNgang({ veTrai = false }: { veTrai?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-20 sm:h-28">
      <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <path {...net} d={veTrai
          ? 'M1000 0 C1000 40 960 60 880 60 C720 60 620 15 500 60 C360 110 190 25 70 45 C20 54 0 85 0 120'
          : 'M30 60 C180 130 330 -5 520 50 C700 100 860 -10 950 25 C985 40 1000 80 1000 120'} />
      </svg>
      <Cuc className={veTrai ? 'top-1/2 left-1/2' : 'top-1/2 left-[3%]'} />
    </div>
  );
}

// Đoạn dọc ở mép trái hoặc mép phải của khối chứa nó (khối cần có lớp "relative")
export function ChiDoc({ ben }: { ben: 'trai' | 'phai' }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 hidden w-7 lg:block ${ben === 'phai' ? 'left-full' : 'right-full'}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <path {...net} d={ben === 'phai' ? 'M0 0 C0 20 85 25 85 50 C85 75 0 80 0 100' : 'M100 0 C100 20 15 25 15 50 C15 75 100 80 100 100'} />
      </svg>
      {ben === 'trai' && <Cuc className="top-full left-full" />}
    </span>
  );
}
