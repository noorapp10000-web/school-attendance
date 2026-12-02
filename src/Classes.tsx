import { useState } from 'react'
import { motion } from 'framer-motion'
import { CLASSES, getDB, saveDB, dateStr, PERIODS, nextMark, type Mark } from './data'
import { MarkButton } from './MarkButton'

export default function Classes() {
  const db = getDB()
  const [cid, setCid] = useState(CLASSES[0].id)
  const [ds, setDs] = useState(dateStr())
  const [marks, setMarks] = useState<Record<string, Mark[][]>>({})
  const [toast, setToast] = useState('')

  const names = db.classes[cid]
  const rows: Mark[][] = marks[`${ds}:${cid}`] || ((db.records[ds] || {})[cid] || names.map(() => Array(7).fill('x') as Mark[])).map(r => r.slice())

  const setCell = (i: number, p: number) => {
    const next = rows.map(r => r.slice())
    next[i][p] = nextMark(next[i][p])
    setMarks({ ...marks, [`${ds}:${cid}`]: next })
  }
  const allPresent = () => {
    setMarks({ ...marks, [`${ds}:${cid}`]: names.map(() => Array(7).fill('p') as Mark[]) })
    flash('تم تحديد الكل حاضر')
  }
  const save = () => {
    db.records[ds] = db.records[ds] || {}
    db.records[ds][cid] = rows.map(r => r.slice())
    saveDB()
    flash('اتحفظ الكشف ✓')
  }
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(''), 2200) }

  return (
    <div className="space-y-4">
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
        <div className="flex flex-wrap gap-2.5 items-center mb-3">
          <select value={cid} onChange={ev => setCid(ev.target.value)} className="font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy bg-white">
            {CLASSES.map(c => <option key={c.id} value={c.id}>{c.name} ({db.classes[c.id].length} طالب)</option>)}
          </select>
          <input type="date" value={ds} onChange={ev => setDs(ev.target.value)} className="font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-navy bg-white" />
          <button onClick={allPresent} className="font-black text-sm bg-slate-100 text-navy rounded-xl px-4 py-2.5 active:scale-95 transition">الكل حاضر</button>
          <button onClick={save} className="font-black text-sm bg-emerald-600 text-white rounded-xl px-5 py-2.5 active:scale-95 transition shadow-sm">حفظ</button>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-100 max-h-[62vh] overflow-y-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead className="sticky top-0 z-10">
              <tr className="bg-navy text-white text-[11px]">
                <th className="py-2 px-1 w-8 font-bold">م</th>
                <th className="py-2 px-3 text-right font-bold">اسم الطالب</th>
                {PERIODS.map(p => <th key={p} className="py-2 px-1 font-bold">{p}</th>)}
              </tr>
            </thead>
            <tbody>
              {names.map((n, i) => (
                <tr key={i} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="text-center text-[10px] text-slate-400">{i + 1}</td>
                  <td className="py-1.5 px-3 font-bold whitespace-nowrap text-[13px]">{n}</td>
                  {rows[i].map((m, p) => (
                    <td key={p} className="text-center py-1">
                      <MarkButton small mark={m} onClick={() => setCell(i, p)} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex gap-4 mt-3 text-[11px] font-bold text-slate-500 flex-wrap">
          <span className="flex items-center gap-1.5"><i className="w-3 h-3 rounded bg-emerald-500 inline-block" /> حاضر</span>
          <span className="flex items-center gap-1.5"><i className="w-3 h-3 rounded bg-red-500 inline-block" /> غائب</span>
          <span className="flex items-center gap-1.5"><i className="w-3 h-3 rounded bg-amber-500 inline-block" /> إذن</span>
          <span className="flex items-center gap-1.5"><i className="w-3 h-3 rounded bg-slate-300 inline-block" /> لم يُسجَّل</span>
        </div>
      </motion.div>
      {toast && (
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="fixed bottom-20 md:bottom-6 right-1/2 translate-x-1/2 bg-navy-deep text-white font-black text-sm px-6 py-3 rounded-2xl shadow-xl z-50">
          {toast}
        </motion.div>
      )}
    </div>
  )
}
