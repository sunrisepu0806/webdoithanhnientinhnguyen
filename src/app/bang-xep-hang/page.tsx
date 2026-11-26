import { redirect } from 'next/navigation';

export default async function MonthlyRanking({ searchParams }: { searchParams: Promise<{ thang?: string | string[] }> }) {
  const { thang } = await searchParams;
  redirect(typeof thang === 'string' ? '/?thang=' + encodeURIComponent(thang) + '#bang-xep-hang' : '/#bang-xep-hang');
}
