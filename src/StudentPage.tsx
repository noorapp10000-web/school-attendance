import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { UserRound, Percent, LogOut, RefreshCw, Palette } from 'lucide-react'
import { studentPortal, type StudentInfo, type Session } from './supabase'
import { PERIODS, MARK_NAME, type Mark } from './data'
import { ThemePicker, SessionsCard } from './AccountBits'

const MARK_COLOR: Record<Mark, string> = { p: 'text-emerald-600', a: 'text-red-500', e: 'text-amber-600', s: 'text-violet-600', x: 'text-slate-300' }
const MARK_TXT: Record<Mark, string> = { p: '✓', a: 'غ', e: 'إذن', s: 'ز', x: '—' }
const WEEKDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']

function dayWord(row: Mark[]): { txt: string; cls: string } {
  if (row.includes('a')) return { txt: 'غائب', cls: 'text-red-500' }
  if (row.includes('s')) return { txt: 'تزويغ', cls: 'text-violet-600' }
  if (row.includes('e')) return { txt: 'بإذن', cls: 'text-amber-600' }
  if (row.includes('p')) return { txt: 'حاضر', cls: 'text-emerald-600' }
  return { txt: 'لم يُسجَّل', cls: 'text-slate-300' }
}

// صفحة الطالب/ولي الأمر: بيانات الطالب نفسه بس + إعدادات الحساب
export default function StudentPage({ session, onLogout }: { session: Session; onLogout: () => void }) {
  const [info, setInfo] = useState<StudentInfo | null>(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    studentPortal().then(setInfo).catch(e => setErr('مشكلة في التحميل: ' + (e as Error).message))
  }, [])

  const att = info?.attendance || []
  const byDay: Record<string, Mark[]> = {}
  att.forEach(a => {
    byDay[a.day] = byDay[a.day] || Array(7).fill('x')
    byDay[a.day][a.period - 1] = a.status
  })
  const days = Object.keys(byDay).sort().reverse()

  let p = 0, a = 0, e = 0, s = 0
  att.forEach(r => {
    if (r.status === 'p') p++; else if (r.status === 'a') a++; else if (r.status === 'e') e++; else if (r.status === 's') s++
  })
  const marked = p + a + e + s
  const pct = (n: number) => marked ? Math.round(100 * n / marked) : 0
  const stats = [
    { l: 'حضور', n: p, c: 'text-emerald-600' },
    { l: 'غياب', n: a, c: 'text-red-500' },
    { l: 'إذن', n: e, c: 'text-amber-600' },
    { l: 'تزويغ', n: s, c: 'text-violet-600' },
  ] as const

  return (
    <div className="max-w-md mx-auto space-y-4">
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-12 h-12 rounded-2xl bg-navy/5 text-navy flex items-center justify-center"><UserRound className="w-6 h-6" /></span>
          <div className="flex-1">
            <div className="font-black text-navy">{session.name}</div>
            <div className="text-xs font-bold text-slate-400">{session.class_name} — كود: <span dir="ltr">{session.code}</span></div>
          </div>
          <button onClick={onLogout} className="flex items-center gap-1.5 text-xs font-black text-red-500 bg-red-50 rounded-xl px-3 py-2">
            <LogOut className="w-3.5 h-3.5" /> خروج
          </button>
        </div>

        {err && <div className="bg-red-50 border border-red-200 text-red-600 text-[13px] font-bold rounded-xl p-3">{err}</div>}
        {!info && !err && (
          <div className="flex items-center justify-center gap-2 py-10 text-slate-400">
            <RefreshCw className="w-4 h-4 animate-spin" /> <span className="text-sm font-bold">بيحمل...</span>
          </div>
        )}

        {info && (
          <>
            <div className="bg-slate-50 rounded-xl p-3 mb-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-black text-slate-500 flex items-center gap-1"><Percent className="w-3.5 h-3.5" /> نسبة المواظبة</span>
                <span className="text-sm font-black text-navy">{pct(p)}%</span>
              </div>
              <div className="h-2.5 bg-white rounded-full overflow-hidden border border-slate-200">
                <motion.div initial={{ width: 0 }} animate={{ width: `${pct(p)}%` }} transition={{ duration: 0.6 }}
                  className="h-full rounded-full" style={{ background: 'linear-gradient(90deg,#1e9e5a,#d4af37)' }} />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {stats.map(({ l, n, c }) => (
                <div key={l} className="bg-slate-50 rounded-xl p-2.5 text-center">
                  <div className={`text-xl font-black ${c}`}>{n}</div>
                  <div className="text-[10px] font-bold text-slate-400">{l}</div>
                  <div className={`text-[10px] font-black ${c}`}>{pct(n)}%</div>
                </div>
              ))}
            </div>
            <p className="text-[10px] font-bold text-slate-300 mt-2 text-center">النسب من حصص الأيام المسجلة ({marked} حصة) — أيام الغياب الكاملة: {info.summary.absent_days}</p>
          </>
        )}
      </motion.div>

      {info && (
        <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.06 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
          <h3 className="font-black text-navy mb-3 text-sm">الحضور يوم بيوم</h3>
          {days.length === 0 && <p className="text-sm font-bold text-slate-400">مفيش حضور مسجل لسه.</p>}
          <div className="space-y-2">
            {days.map(d => {
              const dt = new Date(d + 'T00:00:00')
              const wd = WEEKDAYS[dt.getDay()]
              const w = dayWord(byDay[d])
              return (
                <div key={d} className="border border-slate-100 rounded-xl px-2.5 py-2">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[12px] font-black text-navy">{wd}</span>
                    <span className="text-[10px] font-bold text-slate-400" dir="ltr">{d}</span>
                    <span className={`text-[11px] font-black mr-auto ${w.cls}`}>{w.txt}</span>
                  </div>
                  <div className="flex gap-1 justify-between">
                    {byDay[d].map((m, i) => (
                      <span key={i} className="flex flex-col items-center gap-0.5 flex-1" title={`${PERIODS[i]}: ${MARK_NAME[m]}`}>
                        <span className="text-[8px] font-bold text-slate-300">{i + 1}</span>
                        <span className={`text-[11px] font-black ${MARK_COLOR[m]}`}>{MARK_TXT[m]}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      )}

      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
        <h3 className="font-black text-navy mb-3 flex items-center gap-2 text-sm">
          <Palette className="w-4 h-4 text-gold-deep" /> شكل التطبيق
        </h3>
        <ThemePicker />
      </motion.div>

      <SessionsCard />
    </div>
  )
}
