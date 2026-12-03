import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, RefreshCw } from 'lucide-react'
import { adminClasses, adminReports, SessionExpired, type DbClass, type ReportRow } from './supabase'
import { ClassPicker } from './ClassPicker'

export default function Reports({ onExpired }: { onExpired: () => void }) {
  const [classes, setClasses] = useState<DbClass[]>([])
  const [cid, setCid] = useState('')
  const [stats, setStats] = useState<ReportRow[] | null>(null)
  const [err, setErr] = useState('')

  const guard = useCallback((e: unknown) => {
    if (e instanceof SessionExpired) { onExpired(); return true }
    setErr((e as Error).message)
    return false
  }, [onExpired])

  useEffect(() => {
    adminClasses().then(cs => { setClasses(cs); if (cs.length) setCid(cs[0].id) }).catch(guard)
  }, [guard])
  useEffect(() => {
    if (!cid) return
    setStats(null); setErr('')
    adminReports(cid).then(setStats).catch(guard)
  }, [cid, guard])

  const rows = (stats || []).map(r => {
    const total = r.absent_days * 7 + r.excused + r.skipping + r.present // تقريب: أيام الغياب × 7 حصص
    const pct = total ? Math.round(100 * r.present / total) : 0
    return { ...r, pct }
  })

  const exportCSV = () => {
    let csv = '﻿رقم,الاسم,أيام غياب,حصص تزويغ,أذونات,المواظبة\n'
    rows.forEach((s, i) => { csv += `${i + 1},"${s.name}",${s.absent_days},${s.skipping},${s.excused},${s.pct}%\n` })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = `تقرير-غياب-${cid}.csv`
    a.click()
  }

  const totalAbsent = rows.reduce((n, r) => n + r.absent_days, 0)
  const avgPct = rows.length ? Math.round(rows.reduce((n, r) => n + r.pct, 0) / rows.length) : 0

  return (
    <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="card p-3 md:p-4">
      <h2 className="h-sec">
        تقرير الغياب — آخر ٣٠ يوم
        <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">مباشر من القاعدة</span>
      </h2>
      <ClassPicker classes={classes} value={cid} onChange={setCid} counts={Object.fromEntries(classes.map(c => [c.id, c.student_count]))} />
      <div className="flex flex-wrap gap-2 items-center my-3">
        <button onClick={exportCSV} disabled={!stats} className="flex items-center gap-1.5 font-black text-[13px] bg-navy text-white rounded-xl px-4 py-2.5 active:scale-95 transition shadow-sm disabled:opacity-50">
          <Download className="w-4 h-4" /> تصدير CSV
        </button>
      </div>
      {err && <div className="bg-red-50 border border-red-200 text-red-600 text-[13px] font-bold rounded-xl p-3">{err}</div>}
      {!stats && !err && <div className="flex items-center justify-center gap-2 py-10 text-slate-400"><RefreshCw className="w-4 h-4 animate-spin" /> <span className="text-sm font-bold">بيحمل...</span></div>}
      {stats && rows.length > 0 && (
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="stat-tile text-center !p-2.5">
            <div className="text-[20px] font-black text-navy">{rows.length}</div>
            <div className="text-[10px] font-bold text-slate-400">طالب</div>
          </div>
          <div className="stat-tile text-center !p-2.5">
            <div className="text-[20px] font-black text-red-500">{totalAbsent}</div>
            <div className="text-[10px] font-bold text-slate-400">يوم غياب</div>
          </div>
          <div className="stat-tile text-center !p-2.5">
            <div className="text-[20px] font-black text-emerald-600">{avgPct}%</div>
            <div className="text-[10px] font-bold text-slate-400">متوسط المواظبة</div>
          </div>
        </div>
      )}
      {stats && (
        <div className="overflow-auto rounded-xl border border-slate-100 max-h-[58vh] overscroll-contain" dir="rtl">
          <table className="border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                <th className="sticky top-0 right-0 z-20 bg-navy text-white text-[11px] font-bold py-2 px-3 text-right min-w-[150px]">اسم الطالب</th>
                {['أيام غياب', 'حصص تزويغ', 'أذونات', 'المواظبة'].map(hd => (
                  <th key={hd} className="sticky top-0 z-10 bg-navy text-white text-[10px] md:text-[11px] font-bold py-2 px-1 whitespace-nowrap">{hd}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((s, i) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="sticky right-0 z-10 bg-white shadow-[-4px_0_8px_-4px_rgba(22,48,94,.15)] py-2 px-3 font-bold whitespace-nowrap text-[12px] border-t border-slate-100">
                    <span className="text-[9px] text-slate-300 font-bold ml-1">{i + 1}</span> {s.name}
                  </td>
                  <td className="text-center font-black text-red-500 border-t border-slate-100">{s.absent_days}</td>
                  <td className="text-center font-black text-violet-600 border-t border-slate-100">{s.skipping}</td>
                  <td className="text-center font-black text-amber-600 border-t border-slate-100">{s.excused}</td>
                  <td className="text-center border-t border-slate-100"><span className="text-[11px] font-black bg-slate-100 text-navy rounded-full px-2.5 py-0.5">{s.pct}%</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <p className="text-center text-sm font-bold text-slate-400 py-8">مفيش طلاب في الفصل ده لسه.</p>}
        </div>
      )}
    </motion.div>
  )
}
