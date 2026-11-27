import { Link } from 'react-router-dom';
import { Trophy, Medal, ThumbsUp, AlertTriangle, ArrowUpRight, Users, Sparkles } from 'lucide-react';
import { useCivic } from '@/components/CivicProvider';
import { PageTitle, ReportCard } from '@/components/CivicUI';
import { communeLabel } from '@/lib/civic-data';

export default function Community() {
 const { state, t, lang, points } = useCivic();
 const dangerous = state.reports.filter(r => r.urgency === 'dangerous' && r.status !== 'fixed');
 const areas = Object.values(dangerous.reduce<Record<string, { commune: string; count: number; confirmations: number; id: string }>>((all, r) => {
  const key = `${r.wilaya}-${r.commune}`;
  if (!all[key]) all[key] = { commune: r.commune, count: 0, confirmations: 0, id: r.id };
  all[key].count++;
  all[key].confirmations += r.baseConfirmations + r.confirmations.length;
  return all;
 }, {})).sort((a, b) => b.confirmations - a.confirmations);
 const confirmed = [...state.reports].sort((a, b) => (b.baseConfirmations + b.confirmations.length) - (a.baseConfirmations + a.confirmations.length)).slice(0, 6);
 const contributors = new Map<string, { id: string; name: string; reports: number }>();
 state.users.filter(u => u.role !== 'municipality').forEach(u => contributors.set(u.id, { id: u.id, name: u.name, reports: 0 }));
 state.reports.forEach(r => {
  if (state.users.find(u => u.id === r.authorId)?.role === 'municipality') return;
  const citizen = contributors.get(r.authorId) || { id: r.authorId, name: r.author, reports: 0 };
  citizen.reports++;
  contributors.set(r.authorId, citizen);
 });
 const citizens = [...contributors.values()].sort((a, b) => points(b.id) - points(a.id));
 const metrics = [
  { icon: Users, value: citizens.length, label: t('مواطن مساهم', 'contributing citizens'), color: 'blue' },
  { icon: ThumbsUp, value: state.reports.reduce((s, r) => s + r.baseConfirmations + r.confirmations.length, 0), label: t('تأكيد من المجتمع', 'community confirmations'), color: 'purple' },
  { icon: Sparkles, value: state.reports.filter(r => r.status === 'fixed').length, label: t('مشكل تم إصلاحه', 'issues resolved'), color: 'green' },
 ];
 return <>
  <PageTitle eyebrow={t('قوة الحي في ناسه', 'THE STRENGTH OF A CITY IS ITS PEOPLE')} title={t('مجتمع يرى، ويغيّر', 'A community that sees—and changes')} description={t('مواطنون يتعاونون لأحياء أفضل. كل بلاغ وكل تأكيد يحدث فرقاً.', 'Citizens working together for better neighborhoods. Every report and confirmation counts.')} />
  <div className="mb-7 grid gap-4 sm:grid-cols-3">{metrics.map(m => <div key={m.label} className="flex items-center gap-4 rounded-2xl border bg-white p-5"><span className={`metric-icon metric-${m.color}`}><m.icon size={22} /></span><div><strong className="text-2xl">{m.value}</strong><p className="mt-1 text-xs text-muted-foreground">{m.label}</p></div></div>)}</div>
  <div className="grid gap-6 lg:grid-cols-2">
   <section className="rounded-2xl border border-orange-200 bg-[#fff9f3] p-6">
    <h2 className="flex items-center gap-2 text-lg font-bold text-orange-900"><AlertTriangle size={20} />{t('أكثر المناطق خطورة', 'Top dangerous areas')}</h2>
    <p className="mt-2 text-xs leading-6 text-orange-900/70">{t('مرتبة حسب تأكيدات البلاغات الخطيرة غير المحلولة. انتبه أثناء التنقل.', 'Ranked by confirmations of unresolved dangerous reports. Take care when passing through.')}</p>
    <div className="mt-5 space-y-3">{areas.length ? areas.map((a, i) => <Link key={a.id} to={`/reports/${a.id}`} className="flex items-center gap-3 rounded-xl border border-orange-100 bg-white p-4"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-xs font-bold text-orange-800">{i + 1}</span><div className="flex-1"><h3 className="text-sm font-bold">{communeLabel(a.commune, lang)}</h3><p className="mt-1 text-[10px] text-muted-foreground">{a.count} {t('بلاغ خطير', 'dangerous reports')} · {a.confirmations} {t('تأكيد', 'confirmations')}</p></div><ArrowUpRight size={17} className="text-orange-700" /></Link>) : <p className="text-sm text-green-800">{t('لا توجد بلاغات خطيرة مفتوحة.', 'No dangerous reports are currently open.')}</p>}</div>
   </section>
   <section className="rounded-2xl border bg-white p-6">
    <h2 className="flex items-center gap-2 text-lg font-bold"><Trophy size={21} className="text-orange-500" />{t('أبطال الحي', 'Neighborhood champions')}</h2>
    <p className="mt-2 text-xs leading-6 text-muted-foreground">{t('20 نقطة للبلاغ، 5 للتأكيد، 30 إضافية عند الإصلاح، ومكافأة لتأكيدات الآخرين.', '20 points per report, 5 per confirmation, 30 more when resolved, plus community confirmation bonuses.')}</p>
    <div className="mt-5 space-y-1">{citizens.map((c, i) => <div key={c.id} className="flex items-center gap-3 border-b py-3 last:border-0"><span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${i === 0 ? 'bg-orange-50 text-orange-700' : 'bg-slate-50 text-muted-foreground'}`}>{i === 0 ? <Medal size={17} /> : i + 1}</span><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-xs font-bold text-primary">{c.name[0]}</span><div className="flex-1"><h3 className="text-xs font-bold">{c.name}</h3><p className="mt-1 text-[10px] text-muted-foreground">{c.reports} {t('بلاغ', 'reports')}</p></div><span className="text-xs font-bold text-primary">{points(c.id)} <span className="text-[9px] font-normal">{t('نقطة', 'pts')}</span></span></div>)}</div>
   </section>
  </div>
  <div className="mb-4 mt-8 flex items-center gap-2"><ThumbsUp size={19} className="text-primary" /><h2 className="text-xl font-bold">{t('الأكثر تأكيداً', 'Most confirmed reports')}</h2></div>
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{confirmed.map(r => <ReportCard key={r.id} report={r} />)}</div>
 </>;
}
