import DauTrang from './_trang-chu/DauTrang';
import { MucBangXepHang, MucCacBan, MucGioiThieu, MucHoatDong, MucLienHe, MucTraCuu } from './_trang-chu/CacMuc';
import { currentRankingMonth, firstRankingMonth, loadRanking } from '@/lib/bang-xep-hang';

function shiftMonth(month: string, delta: number) {
  const [year, number] = month.split('-').map(Number);
  return new Date(Date.UTC(year, number - 1 + delta, 1)).toISOString().slice(0, 7);
}

export default async function TrangChu({ searchParams }: { searchParams: Promise<{ thang?: string | string[] }> }) {
  const { thang } = await searchParams;
  const current = currentRankingMonth();
  const latest = current < firstRankingMonth ? firstRankingMonth : current;
  const requested = typeof thang === 'string' && /^20\d{2}-(0[1-9]|1[0-2])$/.test(thang) ? thang : latest;
  const month = requested < firstRankingMonth ? firstRankingMonth : requested > latest ? latest : requested;
  const { rows, failed } = await loadRanking(month);

  return (
    <div className="overflow-x-hidden">
      <DauTrang soThanhVien={rows.length} thang={Number(month.slice(5))} />
      <MucGioiThieu />
      <MucCacBan />
      <MucHoatDong />
      <MucBangXepHang rows={rows} failed={failed} month={month}
        previous={month > firstRankingMonth ? shiftMonth(month, -1) : null}
        next={month < latest ? shiftMonth(month, 1) : null} />
      <MucTraCuu />
      <MucLienHe />
    </div>
  );
}
