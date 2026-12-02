import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCheck, Save, LayoutGrid, ListChecks, CalendarDays } from 'lucide-react'
import { CLASSES, getDB, saveDB, dateStr, PERIODS, applyCycle, MARK_NAME, type Mark } from './data'
import { MarkButton } from './MarkButton'
import { getSession } from './supabase'
import ClassesDb from './ClassesDb'
import { ClassPicker } from './ClassPicker'

const LEGEND: Mark[] = ['p', 'a', 'e', 's', 'x']
const LEGEND_COLOR: Record<Mark, string> = { p: 'bg-emerald-500', a: 'bg-red-500', e: 'bg-amber-500', s: 'bg-violet-500', x: 'bg-slate-300' }

export default function Classes() {
  if (getSession()) return <ClassesDb />
  return <ClassesDemo />
}

function ClassesDemo() {
  const db = getDB()
  const [cid, setCid] = useState(CLASSES[0].id)
  const [ds, setDs] = useState(dateStr())
  const [marks, setMarks] = useState<Record<string, Mark[][]>>({})
  const [toast, setToast] = useState('')
  const [mode, setMode] = useState<'grid' | 'period'>('period')
  const [period, setPeriod] = useState(0)

  const names = db.classes[cid]
  const key = `${ds}:${cid}`
  const rows: Mark[][] = marks[key] || ((db.records[ds] || {})[cid] || names.map(() => Array(7).fill('x') as Mark[])).map(r => r.slice())

  const setCell = (i: number, p: number) => setMarks({ ...marks, [key]: applyCycle(rows, i, p) })
  const allPresent = () => {
    if (mode === 'period') {
      const next = rows.map(r => r.slice())
      next.forEach(r => { r[period] = 'p' })
      setMarks({ ...marks, [key]: next })
      flash(`الكل حاضر في الحصة ${PERIODS[period]}`)
    } else {
      setMarks({ ...marks, [key]: names.map(() => Array(7).fill('p') as Mark[]) })
      flash('تم تحديد الكل حاضر')
    }
  }
  const save = () => {
    db.records[ds] = db.records[ds] || {}
    db.records[ds][cid] = rows.map(r => r.slice())
    saveDB()
    flash('اتحفظ الكشف ✓')
  }
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(''), 2200) }

  const markedToday = rows.reduce((n, r) => n + (r.some(m => m !== 'x') ? 1 : 0), 0)

  return (
    <div className="space-y-4">
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-3 md:p-4">
        {/* controls */}
        <ClassPicker classes={CLASSES} value={cid} onChange={setCid}
          counts={Object.fromEntries(CLASSES.map(c => [c.id, db.classes[c.id].length]))} />
        <div className="flex flex-wrap gap-2 items-center my-3">
          <label className="relative">
            <CalendarDays className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input type="date" value={ds} onChange={ev => setDs(ev.target.value)} aria-label="التاريخ"
              className="font-bold text-sm border-2 border-slate-200 rounded-xl pr-9 pl-3 py-2.5 outline-none focus:border-navy bg-white" />
          </label>
        </div>

        {/* عدد الطلاب + الحاضر في كل حصة */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-1 -mx-1 px-1">
          <span className="shrink-0 text-[11px] font-black bg-navy text-white rounded-full px-3 py-1.5">{names.length} طالب</span>
          {PERIODS.map((p, i) => (
            <span key={p} className="shrink-0 text-[11px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full px-2.5 py-1.5">
              {p}: {rows.reduce((n, r) => n + (r[i] === 'p' ? 1 : 0), 0)} حاضر
            </span>
          ))}
        </div>

        {/* mode switch */}
        <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-2xl mb-3">
          {([['period', 'تسجيل سريع بالحصة', ListChecks], ['grid', 'الكشف الكامل', LayoutGrid]] as const).map(([m, label, Icon]) => (
            <button key={m} onClick={() => setMode(m)}
              className={`relative flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[13px] font-black transition-colors ${mode === m ? 'text-navy' : 'text-slate-400'}`}>
              {mode === m && <motion.span layoutId="mode-pill" className="absolute inset-0 bg-white rounded-xl shadow-sm" />}
              <Icon className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{label}</span>
            </button>
          ))}
        </div>

        {/* legend فوق القايمة عشان متخفيش تحت شريط التنقل */}
        <div className="flex gap-3 mb-3 text-[11px] font-bold text-slate-500 flex-wrap">
          {LEGEND.map(m => (
            <span key={m} className="flex items-center gap-1.5">
              <i className={`w-3 h-3 rounded ${LEGEND_COLOR[m]} inline-block`} /> {MARK_NAME[m]}
            </span>
          ))}
        </div>

        {mode === 'period' && (
          <>
            {/* period chips */}
            <div className="flex gap-1.5 overflow-x-auto pb-2 mb-1 -mx-1 px-1">
              {PERIODS.map((p, i) => (
                <button key={p} onClick={() => setPeriod(i)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-black border-2 transition-colors ${period === i ? 'bg-navy text-white border-navy shadow' : 'bg-white text-slate-500 border-slate-200'}`}>
                  {p}
                </button>
              ))}
            </div>
            {/* fast list */}
            <div className="rounded-xl border border-slate-100 divide-y divide-slate-50 max-h-[52vh] overflow-y-auto overscroll-contain">
              {names.map((n, i) => (
                <motion.div key={n} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: Math.min(i * 0.012, 0.4) }}
                  className="flex items-center gap-2 py-1.5 px-2 hover:bg-slate-50">
                  <span className="text-[10px] text-slate-300 font-bold w-5 text-center shrink-0">{i + 1}</span>
                  <span className="flex-1 font-bold text-[13px] leading-tight">{n}</span>
                  <MarkButton big mark={rows[i][period]} onClick={() => setCell(i, period)} />
                </motion.div>
              ))}
            </div>
          </>
        )}

        {mode === 'grid' && (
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
                {names.map((n, i) => (
                  <tr key={n} className="hover:bg-slate-50">
                    <td className="sticky right-0 z-10 bg-white shadow-[-4px_0_8px_-4px_rgba(22,48,94,.15)] py-1 px-3 font-bold whitespace-nowrap text-[12px] border-t border-slate-100">
                      <span className="text-[9px] text-slate-300 font-bold ml-1">{i + 1}</span> {n}
                    </td>
                    {rows[i].map((m, p) => (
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

        {/* footer controls */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-[11px] font-bold text-slate-400 flex-1">{markedToday} من {names.length} اتسجلوا</span>
          <button onClick={allPresent} className="flex items-center gap-1.5 font-black text-[13px] bg-slate-100 text-navy rounded-xl px-3.5 py-2.5 active:scale-95 transition">
            <CheckCheck className="w-4 h-4" /> الكل حاضر
          </button>
          <button onClick={save} className="flex items-center gap-1.5 font-black text-[13px] bg-emerald-600 text-white rounded-xl px-5 py-2.5 active:scale-95 transition shadow-sm">
            <Save className="w-4 h-4" /> حفظ
          </button>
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
