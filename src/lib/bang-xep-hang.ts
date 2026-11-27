import 'server-only';

export const firstRankingMonth = '2026-11';

export type RankedRow = { rank: number; name: string; team: string; teamSessions: number; departmentSessions: number; points: number };
export type TeamStanding = { team: string; members: number; points: number; sessions: number };

type ApiRow = { member: { fullName: string; group: string }; group: number; department: number; points: number };

export function currentRankingMonth() {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' }).slice(0, 7);
}

export async function loadRanking(month: string): Promise<{ rows: RankedRow[]; failed: boolean }> {
  let data: ApiRow[];
  try {
    const response = await fetch('https://dtntnqnu.vercel.app/api/public/member-report?month=' + month, { next: { revalidate: 600 }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error();
    data = (await response.json()).rows ?? [];
  } catch {
    return { rows: [], failed: true };
  }
  const rows: RankedRow[] = [];
  data.forEach((row, index) => {
    const rank = index > 0 && row.points === data[index - 1].points ? rows[index - 1].rank : index + 1;
    rows.push({ rank, name: row.member.fullName, team: row.member.group, teamSessions: row.group, departmentSessions: row.department, points: row.points });
  });
  return { rows, failed: false };
}

export function teamStandings(rows: RankedRow[]): TeamStanding[] {
  const teams = new Map<string, TeamStanding>();
  for (const row of rows) {
    if (!row.team) continue;
    const entry = teams.get(row.team) ?? { team: row.team, members: 0, points: 0, sessions: 0 };
    entry.members++;
    entry.points += row.points;
    entry.sessions += row.teamSessions + row.departmentSessions;
    teams.set(row.team, entry);
  }
  return [...teams.values()].sort((a, b) => b.points - a.points || b.members - a.members);
}

export function nameInitial(name: string) {
  return name.trim().split(/\s+/).pop()?.charAt(0).toUpperCase() ?? '?';
}
