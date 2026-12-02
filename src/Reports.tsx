import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, RefreshCw } from 'lucide-react'
import { CLASSES, getDB, type Mark } from './data'
import { getSession, listClasses, fetchRange, type StaffSession, type DbClass } from './supabase'

export default function Reports() {
  if (getSession()) return <ReportsDb />
  return <ReportsDemo />
}

function ReportsDb() {
  const session = getSession()!
  return <ReportsDbInner session={session} />
}

interface RowStat { n: string; absentDays: number; skipped: number; excuses: number; pct: number }

function ReportsDbInner({ session }: { session: StaffSession }) {
  const [classes, setClasses] = useState<DbClass[]>([])
  const [cid, setCid] = useState('')
  const [stats, setStats] = useState<RowStat[] | null>(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    listClasses(session).then(cs => { setClasses(cs); if (cs.length) setCid(cs[0].id) })
      .catch(e => setErr(e.message))
  }, [session])
  useEffect(() => {
    if (!cid) return
    setStats(null); setErr('')
    fetchRange(session, cid, 30).then(rows => {
      setStats(rows.map(r => {
        let absentDays = 0, skipped = 0, excuses = 0, total = 0, present = 0
        Object.values(r.days).forEach(day => {
          if (day.includes('a')) absentDays++
          day.forEach((m: Mark) => { total++; if (m === 'p') present++; if (m === 'e') excuses++; if (m === 's') skipped++ })
        })
        return { n: r.full_name, absentDays, skipped, excuses, pct: total ? Math.round(100 * present / total) : 0 }
      }))
    }).catch(e => setErr(e.message))
  }, [session, cid])

  const exportCSV = () => {
    if (!stats) return
    let csv = '﻿رقم,الاسم,أيام غياب,حصص تزويغ,أذونات\n'
    stats.forEach((s, i) => { csv += `${i + 1},"${s.n}",${s.absentDays},${s.skipped},${s.excuses}\n` })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = `تقرير-غياب-${cid}.csv`
    a.click()
  }

  return (
    <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-3 md:p-4">
      <h2 className="font-black text-navy mb-3 flex items-center gap-2">
        <span className="w-1.5 h-5 rounded bg-gold inline-block" /> تقرير الغياب — آخر ٣٠ يوم
        <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">مباشر من القاعدة</span>
      </h2>
      <div className="flex flex-wrap gap-2 items-center mb-3">
        <select value={cid} onChange={ev => setCid(ev.target.value)} aria-label="اختر الفصل"
          className="flex-1 min-w-[150px] font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy bg-white">
          {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button onClick={exportCSV} disabled={!stats} className="flex items-center gap-1.5 font-black text-[13px] bg-navy text-white rounded-xl px-4 py-2.5 active:scale-95 transition shadow-sm disabled:opacity-50">
          <Download className="w-4 h-4" /> تصدير CSV
        </button>
      </div>
      {err && <div className="bg-red-50 border border-red-200 text-red-600 text-[13px] font-bold rounded-xl p-3">{err}</div>}
      {!stats && !err && <div className="flex items-center justify-center gap-2 py-10 text-slate-400"><RefreshCw className="w-4 h-4 animate-spin" /> <span className="text-sm font-bold">بيحمل...</span></div>}
      {stats && <StatsTable stats={stats} />}
    </motion.div>
  )
}

function StatsTable({ stats }: { stats: RowStat[] }) {
  return (
    <div className="overflow-auto rounded-xl border border-slate-100 max-h-[58vh] overscroll-contain" dir="rtl">
      <table className="border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            <th className="sticky top-0 right-0 z-20 bg-navy text-white text-[11px] font-bold py-2 px-3 text-right min-w-[150px]">اسم الطالب</th>
            {['أيام غياب', 'حصص تزويغ', 'أذونات', 'المواظبة'].map(h => (
              <th key={h} className="sticky top-0 z-10 bg-navy text-white text-[10px] md:text-[11px] font-bold py-2 px-1 whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {stats.map((s, i) => (
            <tr key={s.n + i} className="hover:bg-slate-50">
              <td className="sticky right-0 z-10 bg-white shadow-[-4px_0_8px_-4px_rgba(22,48,94,.15)] py-2 px-3 font-bold whitespace-nowrap text-[12px] border-t border-slate-100">
                <span className="text-[9px] text-slate-300 font-bold ml-1">{i + 1}</span> {s.n}
              </td>
              <td className="text-center font-black text-red-500 border-t border-slate-100">{s.absentDays}</td>
              <td className="text-center font-black text-violet-600 border-t border-slate-100">{s.skipped}</td>
              <td className="text-center font-black text-amber-600 border-t border-slate-100">{s.excuses}</td>
              <td className="text-center border-t border-slate-100"><span className="text-[11px] font-black bg-slate-100 text-navy rounded-full px-2.5 py-0.5">{s.pct}%</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      {stats.length === 0 && <p className="text-center text-sm font-bold text-slate-400 py-8">مفيش طلاب في الفصل ده لسه.</p>}
    </div>
  )
}

function ReportsDemo() {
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
      row.forEach(m => { total++; if (m === 'p') present++; if (m === 'e') excuses++; if (m === 's') skipped++ })
    })
    return { n, absentDays, skipped, excuses, pct: total ? Math.round(100 * present / total) : 0 }
  })

  const exportCSV = () => {
    let csv = '﻿رقم,الاسم,أيام غياب,حصص تزويغ,أذونات\n'
    stats.forEach((s, i) => { csv += `${i + 1},"${s.n}",${s.absentDays},${s.skipped},${s.excuses}\n` })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = `تقرير-غياب-${cid}.csv`
    a.click()
  }

  return (
    <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-3 md:p-4">
      <h2 className="font-black text-navy mb-3 flex items-center gap-2">
        <span className="w-1.5 h-5 rounded bg-gold inline-block" /> تقرير الغياب
      </h2>
      <div className="flex flex-wrap gap-2 items-center mb-3">
        <select value={cid} onChange={ev => setCid(ev.target.value)} aria-label="اختر الفصل"
          className="flex-1 min-w-[150px] font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy bg-white">
          {CLASSES.map(c => <option key={c.id} value={c.id}>{c.name} ({db.classes[c.id].length} طالب)</option>)}
        </select>
        <button onClick={exportCSV} className="flex items-center gap-1.5 font-black text-[13px] bg-navy text-white rounded-xl px-4 py-2.5 active:scale-95 transition shadow-sm">
          <Download className="w-4 h-4" /> تصدير CSV
        </button>
      </div>
      <StatsTable stats={stats} />
    </motion.div>
  )
}
