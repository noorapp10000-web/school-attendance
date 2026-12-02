import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCheck, Save, LayoutGrid, ListChecks, CalendarDays, RefreshCw } from 'lucide-react'
import { PERIODS, applyCycle, MARK_NAME, dateStr, type Mark } from './data'
import { MarkButton } from './MarkButton'
import { getSession, listClasses, listStudents, fetchDay, saveDay, type DbClass, type DbStudent, type StaffSession } from './supabase'
import { ClassPicker } from './ClassPicker'

const LEGEND: Mark[] = ['p', 'a', 'e', 's', 'x']
const LEGEND_COLOR: Record<Mark, string> = { p: 'bg-emerald-500', a: 'bg-red-500', e: 'bg-amber-500', s: 'bg-violet-500', x: 'bg-slate-300' }

export default function ClassesDb() {
  const session = getSession()!
  return <Inner session={session} />
}

function Inner({ session }: { session: StaffSession }) {
  const [classes, setClasses] = useState<DbClass[]>([])
  const [cid, setCid] = useState('')
  const [students, setStudents] = useState<DbStudent[]>([])
  const [ds, setDs] = useState(() => dateStr())
  const [rows, setRows] = useState<Record<string, Mark[]>>({})
  const [dirty, setDirty] = useState(false)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [toast, setToast] = useState('')
  const [mode, setMode] = useState<'grid' | 'period'>('period')
  const [period, setPeriod] = useState(0)

  useEffect(() => {
    listClasses(session).then(cs => {
      setClasses(cs)
      if (cs.length) setCID(cs[0].id)
    }).catch(e => { setErr('مشكلة في تحميل الفصول: ' + e.message); setLoading(false) })
  }, [])
  const setCID = (id: string) => setCid(id)

  useEffect(() => {
    if (!cid) return
    setLoading(true); setErr('')
    Promise.all([listStudents(session, cid), fetchDay(session, cid, ds)])
      .then(([st, day]) => { setStudents(st); setRows(day); setDirty(false); setLoading(false) })
      .catch(e => { setErr('مشكلة في التحميل: ' + e.message); setLoading(false) })
  }, [cid, ds])

  const order = students.map(s => s.id)
  const grid: Mark[][] = order.map(id => rows[id] || Array(7).fill('x'))
  const setCell = (i: number, p: number) => {
    const next = applyCycle(grid, i, p)
    const out: Record<string, Mark[]> = {}
    order.forEach((id, k) => { out[id] = next[k] })
    setRows(out); setDirty(true)
  }
  const allPresent = () => {
    const out: Record<string, Mark[]> = {}
    if (mode === 'period') {
      order.forEach(id => { const r = (rows[id] || Array(7).fill('x')).slice() as Mark[]; r[period] = 'p'; out[id] = r })
      flash(`الكل حاضر في الحصة ${PERIODS[period]}`)
    } else {
      order.forEach(id => { out[id] = Array(7).fill('p') })
      flash('تم تحديد الكل حاضر')
    }
    setRows(out); setDirty(true)
  }
  const save = async () => {
    setLoading(true)
    try {
      await saveDay(session, ds, rows)
      setDirty(false)
      flash('اتحفظ في قاعدة البيانات ✓')
    } catch (e) { setErr('الحفظ فشل: ' + (e as Error).message) }
    setLoading(false)
  }
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(''), 2200) }
  const markedToday = order.filter(id => (rows[id] || []).some(m => m !== 'x')).length

  return (
    <div className="space-y-4">
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-3 md:p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[11px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-1">متصل بقاعدة البيانات</span>
          <span className="text-[11px] font-bold text-slate-400 flex-1">{session.role === 'admin' ? 'أدمن — كل الفصول' : 'مدرس'}</span>
        </div>
        <ClassPicker classes={classes} value={cid} onChange={setCid} counts={{ [cid]: students.length }} />
        <div className="flex flex-wrap gap-2 items-center my-3">
          <label className="relative">
            <CalendarDays className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input type="date" value={ds} onChange={ev => setDs(ev.target.value)} aria-label="التاريخ"
              className="font-bold text-sm border-2 border-slate-200 rounded-xl pr-9 pl-3 py-2.5 outline-none focus:border-navy bg-white" />
          </label>
        </div>

        {!loading && !err && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-1 -mx-1 px-1">
            <span className="shrink-0 text-[11px] font-black bg-navy text-white rounded-full px-3 py-1.5">{students.length} طالب</span>
            {PERIODS.map((p, i) => (
              <span key={p} className="shrink-0 text-[11px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-2.5 py-1.5">
                {p}: {order.reduce((n, id) => n + ((rows[id] || [])[i] === 'p' ? 1 : 0), 0)} حاضر
              </span>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-2xl mb-3">
          {([['period', 'تسجيل سريع بالحصة', ListChecks], ['grid', 'الكشف الكامل', LayoutGrid]] as const).map(([m, label, Icon]) => (
            <button key={m} onClick={() => setMode(m)}
              className={`relative flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[13px] font-black transition-colors ${mode === m ? 'text-navy' : 'text-slate-400'}`}>
              {mode === m && <motion.span layoutId="mode-pill-db" className="absolute inset-0 bg-white rounded-xl shadow-sm" />}
              <Icon className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{label}</span>
            </button>
          ))}
        </div>

        {err && <div className="bg-red-50 border border-red-200 text-red-600 text-[13px] font-bold rounded-xl p-3 mb-3">{err}</div>}
        {loading && (
          <div className="flex items-center justify-center gap-2 py-10 text-slate-400">
            <RefreshCw className="w-4 h-4 animate-spin" /> <span className="text-sm font-bold">بيحمل...</span>
          </div>
        )}

        {!loading && !err && mode === 'period' && (
          <>
            <div className="flex gap-1.5 overflow-x-auto pb-2 mb-1 -mx-1 px-1">
              {PERIODS.map((p, i) => (
                <button key={p} onClick={() => setPeriod(i)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-black border-2 transition-colors ${period === i ? 'bg-navy text-white border-navy shadow' : 'bg-white text-slate-500 border-slate-200'}`}>
                  {p}
                </button>
              ))}
            </div>
            <div className="rounded-xl border border-slate-100 divide-y divide-slate-50 max-h-[52vh] overflow-y-auto overscroll-contain">
              {students.map((st, i) => (
                <div key={st.id} className="flex items-center gap-2 py-1.5 px-2 hover:bg-slate-50">
                  <span className="text-[10px] text-slate-300 font-bold w-5 text-center shrink-0">{i + 1}</span>
                  <span className="flex-1 font-bold text-[13px] leading-tight">{st.full_name}</span>
                  <MarkButton big mark={(rows[st.id] || Array(7).fill('x'))[period]} onClick={() => setCell(i, period)} />
                </div>
              ))}
              {students.length === 0 && <p className="text-center text-sm font-bold text-slate-400 py-8">مفيش طلاب في الفصل ده لسه. ضيفهم من صفحة "حسابي".</p>}
            </div>
          </>
        )}

        {!loading && !err && mode === 'grid' && (
          <div className="overflow-auto rounded-xl border border-slate-100 max-h-[52vh] overscroll-contain" dir="rtl">
            <table className="border-separate border-spacing-0 text-sm">
              <thead>
                <tr>
                  <th className="sticky top-0 right-0 z-20 bg-navy text-white text-[11px] font-bold py-2 px-3 text-right min-w-[150px]">اسم الطالب</th>
                  {PERIODS.map(p => (
                    <th key={p} className="sticky top-0 z-10 bg-navy text-white text-[11px] font-bold py-2 px-1 min-w-[44px]">{p}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((st, i) => (
                  <tr key={st.id} className="hover:bg-slate-50">
                    <td className="sticky right-0 z-10 bg-white shadow-[-4px_0_8px_-4px_rgba(22,48,94,.15)] py-1 px-3 font-bold whitespace-nowrap text-[12px] border-t border-slate-100">
                      <span className="text-[9px] text-slate-300 font-bold ml-1">{i + 1}</span> {st.full_name}
                    </td>
                    {(rows[st.id] || Array(7).fill('x')).map((m, p) => (
                      <td key={p} className="text-center py-1 border-t border-slate-100">
                        <MarkButton small mark={m} onClick={() => setCell(i, p)} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex items-center gap-2 mt-3">
          <span className="text-[11px] font-bold text-slate-400 flex-1">{markedToday} من {students.length} اتسجلوا{dirty ? ' — تغييرات مش محفوظة' : ''}</span>
          <button onClick={allPresent} className="flex items-center gap-1.5 font-black text-[13px] bg-slate-100 text-navy rounded-xl px-3.5 py-2.5 active:scale-95 transition">
            <CheckCheck className="w-4 h-4" /> الكل حاضر
          </button>
          <button onClick={save} disabled={loading} className="flex items-center gap-1.5 font-black text-[13px] bg-emerald-600 text-white rounded-xl px-5 py-2.5 active:scale-95 transition shadow-sm disabled:opacity-50">
            <Save className="w-4 h-4" /> حفظ
          </button>
        </div>

        <div className="flex gap-3 mt-3 text-[11px] font-bold text-slate-500 flex-wrap">
          {LEGEND.map(m => (
            <span key={m} className="flex items-center gap-1.5">
              <i className={`w-3 h-3 rounded ${LEGEND_COLOR[m]} inline-block`} /> {MARK_NAME[m]}
            </span>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed bottom-24 md:bottom-6 right-1/2 translate-x-1/2 bg-navy-deep text-white font-black text-sm px-6 py-3 rounded-2xl shadow-xl z-50">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
