import { useState } from 'react'
import { motion } from 'framer-motion'
import { CLASSES, getDB } from './data'

export default function Reports() {
  const db = getDB()
  const [cid, setCid] = useState(CLASSES[0].id)
  const names = db.classes[cid]
  const days = Object.keys(db.records)

  const stats = names.map((n, i) => {
    let absentDays = 0, skipped = 0, excuses = 0, total = 0, present = 0
    days.forEach(ds => {
      const rec = db.records[ds][cid]; if (!rec || !rec[i]) return
      const row = rec[i]
      if (row.some(m => m === 'a')) absentDays++
      row.forEach(m => { total++; if (m === 'p') present++; if (m === 'e') excuses++ })
      skipped += row.filter(m => m === 'a').length
    })
    return { n, absentDays, skipped, excuses, pct: total ? Math.round(100 * present / total) : 0 }
  })

  const exportCSV = () => {
    let csv = '﻿رقم,الاسم,أيام غياب,حصص زوغ,أذونات\n'
    stats.forEach((s, i) => { csv += `${i + 1},"${s.n}",${s.absentDays},${s.skipped},${s.excuses}\n` })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = `تقرير-غياب-${cid}.csv`
    a.click()
  }

  return (
    <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
      <h2 className="font-black text-navy mb-3 flex items-center gap-2">
        <span className="w-1.5 h-5 rounded bg-gold inline-block" /> تقرير الغياب
      </h2>
      <div className="flex flex-wrap gap-2.5 items-center mb-3">
        <select value={cid} onChange={ev => setCid(ev.target.value)} className="font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy bg-white">
          {CLASSES.map(c => <option key={c.id} value={c.id}>{c.name} ({db.classes[c.id].length} طالب)</option>)}
        </select>
        <button onClick={exportCSV} className="font-black text-sm bg-navy text-white rounded-xl px-5 py-2.5 active:scale-95 transition shadow-sm">تصدير CSV</button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-100 max-h-[62vh] overflow-y-auto">
        <table className="w-full min-w-[560px] text-sm">
          <thead className="sticky top-0 z-10">
            <tr className="bg-navy text-white text-[11px]">
              <th className="py-2 px-1 w-8 font-bold">م</th>
              <th className="py-2 px-3 text-right font-bold">اسم الطالب</th>
              <th className="py-2 px-2 font-bold">أيام غياب</th>
              <th className="py-2 px-2 font-bold">حصص زُوغ</th>
              <th className="py-2 px-2 font-bold">أذونات</th>
              <th className="py-2 px-2 font-bold">نسبة المواظبة</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((s, i) => (
              <tr key={i} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="text-center text-[10px] text-slate-400">{i + 1}</td>
                <td className="py-2 px-3 font-bold whitespace-nowrap text-[13px]">{s.n}</td>
                <td className="text-center font-black text-red-500">{s.absentDays}</td>
                <td className="text-center">{s.skipped}</td>
                <td className="text-center font-black text-amber-600">{s.excuses}</td>
                <td className="text-center"><span className="text-[11px] font-black bg-slate-100 text-navy rounded-full px-2.5 py-0.5">{s.pct}%</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
