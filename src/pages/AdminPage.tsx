import { useEffect, useMemo, useRef, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Download, FileUp, Pencil, Plus, RefreshCw, ShieldCheck, Trash2, Users, ClipboardList, BarChart3 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useFetch } from '@/hooks/useFetch';
import { listAllResults, adminUpsertResult, adminDeleteResult } from '@/api/results';
import { fetchSpecialities } from '@/api/specialities';
import type { TestResult } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Loader } from '@/components/ui/Loader';
import { EmptyState } from '@/components/ui/EmptyState';
import { supabase } from '@/api/supabase';

type Profile = { id: string; email: string | null; full_name: string | null };
const dateLabel = (v: string) => new Date(v).toLocaleString('ru-RU');
const csvCell = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
function downloadCsv(rows: TestResult[]) {
  const head = ['id','user_id','recommended_speciality_id','score','answers','created_at'];
  const body = rows.map(r => [r.id,r.user_id,r.recommended_speciality_id,r.score,JSON.stringify(r.answers),r.created_at].map(csvCell).join(';'));
  const blob = new Blob(['\ufeff' + [head.join(';'), ...body].join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'kai-test-results.csv'; a.click(); URL.revokeObjectURL(url);
}
function parseCsv(text: string): TestResult[] {
  const lines = text.replace(/^\ufeff/, '').split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) throw new Error('В CSV нет строк с результатами.');
  const parseLine = (line: string) => {
    const out: string[] = []; let cell = ''; let quoted = false;
    for (let i=0;i<line.length;i++) { const c=line[i]; if (c === '"' && quoted && line[i+1] === '"') { cell+='"'; i++; } else if (c === '"') quoted=!quoted; else if (c === ';' && !quoted) { out.push(cell); cell=''; } else cell+=c; }
    out.push(cell); return out;
  };
  const headers = parseLine(lines[0]).map(x=>x.trim());
  const index = (name:string) => headers.indexOf(name);
  return lines.slice(1).map((line,i) => {
    const cells=parseLine(line); const get=(name:string)=>cells[index(name)] ?? '';
    const score=Number(get('score')); let answers: Record<string,string> = {};
    try { answers=JSON.parse(get('answers') || '{}'); } catch { throw new Error(`Строка ${i+2}: поле answers должно содержать JSON.`); }
    const speciality=get('recommended_speciality_id');
    if (!speciality || !Number.isInteger(score) || score<0 || score>100) throw new Error(`Строка ${i+2}: проверьте специальность и балл от 0 до 100.`);
    return { id:get('id') || crypto.randomUUID(), user_id:get('user_id') || null, recommended_speciality_id:speciality, score, answers, created_at:get('created_at') || new Date().toISOString() };
  });
}
export default function AdminPage() {
  const { user, loading } = useAuth();
  const results = useFetch(listAllResults);
  const specs = useFetch(fetchSpecialities);
  const [profiles,setProfiles]=useState<Profile[]>([]);
  const [profilesLoaded,setProfilesLoaded]=useState(false);
  const [editing,setEditing]=useState<TestResult|null>(null);
  const [answersText,setAnswersText]=useState('{}');
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  const fileRef=useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!supabase || user?.role !== 'admin' || profilesLoaded) return;
    setProfilesLoaded(true);
    void supabase.from('profiles').select('id,email,full_name').then(({data})=>setProfiles((data??[]) as Profile[]));
  }, [user,profilesLoaded]);

  const rows=results.data??[];
  const byUser=(id:string|null)=>{
    if (!id) return 'Гость';
    const profile=profiles.find(p=>p.id===id);
    if (profile) return profile.full_name || profile.email || id.slice(0,8);
    try {
      const localUsers=JSON.parse(localStorage.getItem('kai_users') ?? '{}') as Record<string,{id:string;full_name:string|null}>;
      const entry=Object.entries(localUsers).find(([,v])=>v.id===id);
      if (entry) return entry[1].full_name || entry[0];
    } catch { /* локальные профили не найдены */ }
    return id.slice(0,8);
  };
  const stats=useMemo(()=>({total:rows.length,unique:new Set(rows.map(r=>r.user_id).filter(Boolean)).size,avg:rows.length?Math.round(rows.reduce((a,r)=>a+r.score,0)/rows.length):0}),[rows]);
  if (loading) return <Loader />;
  if (!user || user.role !== 'admin') return <Navigate to="/" replace />;
  const refresh=()=>{ results.refetch(); setMessage('Данные обновлены.'); };
  const save=async()=>{
    if(!editing) return;
    setBusy(true); setMessage('');
    try {
      const answers=JSON.parse(answersText) as Record<string,string>;
      await adminUpsertResult({...editing,answers});
      setEditing(null); results.refetch(); setMessage('Результат сохранён.');
    } catch(e){setMessage(e instanceof Error?e.message:'Проверьте JSON ответов.');}
    finally{setBusy(false);}
  };
  const importFile=async(file:File)=>{
    setBusy(true);setMessage('');
    try {
      const imported=parseCsv(await file.text());
      for(const row of imported) await adminUpsertResult(row);
      results.refetch();setMessage(`Импортировано записей: ${imported.length}.`);
    } catch(e){setMessage(e instanceof Error?e.message:'Ошибка импорта');}
    finally{setBusy(false);if(fileRef.current)fileRef.current.value='';}
  };
  const specTitle=(id:string)=>specs.data?.find(s=>s.id===id)?.title ?? id;
  return <div className="space-y-7">
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div><p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand"><ShieldCheck className="h-4 w-4"/> Панель управления</p><h1 className="mt-1 text-3xl md:text-4xl">Администратор</h1><p className="mt-1 text-muted">Управление результатами профориентационного теста</p></div>
      <Button variant="secondary" onClick={refresh}><RefreshCw className="h-4 w-4"/> Обновить</Button>
    </header>
    <div className="grid gap-3 sm:grid-cols-3">
      {[{label:'Всего прохождений',value:stats.total,icon:ClipboardList},{label:'Уникальных пользователей',value:stats.unique,icon:Users},{label:'Средний балл совпадения',value:`${stats.avg}%`,icon:BarChart3}].map(x=><Card key={x.label} className="p-5"><x.icon className="h-5 w-5 text-brand"/><p className="mt-3 text-3xl font-extrabold">{x.value}</p><p className="text-sm text-muted">{x.label}</p></Card>)}
    </div>
    <Card className="flex flex-wrap items-center gap-3 p-4">
      <Button onClick={()=>{const fresh:TestResult={id:crypto.randomUUID(),user_id:null,recommended_speciality_id:specs.data?.[0]?.id??'',score:0,answers:{},created_at:new Date().toISOString()};setEditing(fresh);setAnswersText('{}');}}><Plus className="h-4 w-4"/> Добавить результат</Button>
      <Button variant="secondary" onClick={()=>downloadCsv(rows)}><Download className="h-4 w-4"/> Экспорт сводки CSV</Button>
      <Button variant="secondary" onClick={()=>fileRef.current?.click()} loading={busy}><FileUp className="h-4 w-4"/> Импорт CSV</Button>
      <input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden" onChange={e=>e.target.files?.[0]&&void importFile(e.target.files[0])}/>
      <p className="basis-full text-xs text-muted">Импортируйте CSV, ранее выгруженный из этой панели. Столбцы: id, user_id, recommended_speciality_id, score, answers, created_at.</p>
      {message&&<p role="status" className="basis-full text-sm text-brand">{message}</p>}
    </Card>
    {editing&&<Card className="space-y-4 p-5">
      <h2 className="text-xl font-bold">{rows.some(r=>r.id===editing.id)?'Редактирование результата':'Новый результат'}</h2>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="text-sm font-semibold">ID пользователя (пусто — гость)<Input value={editing.user_id??''} onChange={e=>setEditing({...editing,user_id:e.target.value||null})}/></label>
        <label className="text-sm font-semibold">ID специальности<select className="mt-1 h-11 w-full rounded-control border bg-surface px-3" value={editing.recommended_speciality_id} onChange={e=>setEditing({...editing,recommended_speciality_id:e.target.value})}>{(specs.data??[]).map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label>
        <label className="text-sm font-semibold">Совпадение, %<Input type="number" min="0" max="100" value={editing.score} onChange={e=>setEditing({...editing,score:Number(e.target.value)})}/></label>
        <label className="text-sm font-semibold">Дата и время<Input type="datetime-local" value={new Date(editing.created_at).toISOString().slice(0,16)} onChange={e=>setEditing({...editing,created_at:new Date(e.target.value).toISOString()})}/></label>
        <label className="text-sm font-semibold md:col-span-2">Ответы (JSON)<textarea className="mt-1 min-h-24 w-full rounded-control border bg-surface p-3 font-mono text-sm" value={answersText} onChange={e=>setAnswersText(e.target.value)}/></label>
      </div>
      <div className="flex gap-2"><Button onClick={()=>void save()} loading={busy}>Сохранить</Button><Button variant="ghost" onClick={()=>setEditing(null)}>Отмена</Button></div>
    </Card>}
    <section><div className="mb-3 flex items-center justify-between"><h2 className="text-2xl">Недавние результаты</h2><span className="text-sm text-muted">{rows.length} записей</span></div>
      {results.status==='loading'?<Loader/>:results.status==='error'?<p className="text-danger">{results.error}</p>:!rows.length?<EmptyState title="Результатов пока нет" text="Когда пользователи пройдут тест, их результаты появятся здесь."/>:
      <div className="overflow-x-auto rounded-2xl border bg-surface"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-surface-2/70 text-muted"><tr><th className="p-3">Дата</th><th className="p-3">Пользователь</th><th className="p-3">Рекомендация</th><th className="p-3">Совпадение</th><th className="p-3">Ответов</th><th className="p-3">Действия</th></tr></thead><tbody>{rows.map(r=><tr key={r.id} className="border-t"><td className="whitespace-nowrap p-3">{dateLabel(r.created_at)}</td><td className="p-3">{byUser(r.user_id)}</td><td className="p-3">{specTitle(r.recommended_speciality_id)}</td><td className="p-3 font-bold">{r.score}%</td><td className="p-3">{Object.keys(r.answers??{}).length}</td><td className="p-3"><div className="flex gap-1"><Button size="sm" variant="ghost" onClick={()=>{setEditing(r);setAnswersText(JSON.stringify(r.answers??{},null,2));}} aria-label="Редактировать"><Pencil className="h-4 w-4"/></Button><Button size="sm" variant="ghost" onClick={async()=>{if(confirm('Удалить результат?')){await adminDeleteResult(r.id);results.refetch();}}} aria-label="Удалить"><Trash2 className="h-4 w-4 text-danger"/></Button></div></td></tr>)}</tbody></table></div>}
    </section>
  </div>;
}
