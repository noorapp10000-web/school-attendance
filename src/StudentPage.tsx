import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { UserRound, LogOut, RefreshCw, Palette, CalendarCheck2 } from 'lucide-react'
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

function Ring({ pct }: { pct: number }) {
  const R = 52
  const C = 2 * Math.PI * R
  return (
    <div className="relative w-36 h-36">
      <svg viewBox="0 0 128 128" className="w-full h-full -rotate-90">
        <circle cx="64" cy="64" r={R} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="11" />
        <motion.circle cx="64" cy="64" r={R} fill="none" stroke="url(#ringGold)" strokeWidth="11" strokeLinecap="round"
          strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - pct / 100) }}
          transition={{ duration: 1.1, ease: 'easeOut', delay: .3 }} />
        <defs>
          <linearGradient id="ringGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f3d97e" />
            <stop offset="100%" stopColor="#d4af37" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[30px] leading-8 font-black text-white">{pct}%</span>
        <span className="text-[10px] font-bold text-blue-200/70">نسبة المواظبة</span>
      </div>
    </div>
  )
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
      {/* هيدر الطالب */}
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="relative overflow-hidden rounded-3xl hero-navy p-5 shadow-[0_20px_45px_-20px_rgba(15,34,71,.6)]">
        <div className="absolute inset-0 arabesque opacity-60 pointer-events-none" />
        <div className="absolute -bottom-24 -left-20 w-64 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,175,55,.16), transparent 65%)' }} />
        <div className="relative flex items-center gap-3 mb-5">
          <span className="w-12 h-12 rounded-2xl glass text-gold flex items-center justify-center shrink-0"><UserRound className="w-6 h-6" /></span>
          <div className="flex-1 min-w-0">
            <div className="font-black text-white text-[15px] leading-6 truncate">{session.name}</div>
            <div className="text-[11px] font-bold text-blue-200/70">{session.class_name} — كود: <span dir="ltr">{session.code}</span></div>
          </div>
          <button onClick={onLogout} className="flex items-center gap-1.5 text-[11px] font-black text-red-200 bg-red-500/15 border border-red-400/25 rounded-xl px-3 py-2">
            <LogOut className="w-3.5 h-3.5" /> خروج
          </button>
        </div>

        {err && <div className="relative bg-red-500/15 border border-red-400/25 text-red-200 text-[13px] font-bold rounded-xl p-3">{err}</div>}
        {!info && !err && (
          <div className="relative flex items-center justify-center gap-2 py-10 text-blue-200/60">
            <RefreshCw className="w-4 h-4 animate-spin" /> <span className="text-sm font-bold">بيحمل...</span>
          </div>
        )}

        {info && (
          <div className="relative flex items-center gap-5">
            <Ring pct={pct(p)} />
            <div className="grid grid-cols-2 gap-2 flex-1">
              {stats.map(({ l, n, c }) => (
                <div key={l} className="glass rounded-2xl px-3 py-2 text-center">
                  <div className={`text-lg font-black ${c}`} style={{ filter: 'brightness(1.35)' }}>{n}</div>
                  <div className="text-[10px] font-bold text-blue-200/70">{l}</div>
                  <div className={`text-[10px] font-black ${c}`} style={{ filter: 'brightness(1.35)' }}>{pct(n)}%</div>
                </div>
              ))}
            </div>
          </div>
        )}
        {info && (
          <p className="relative text-[10px] font-bold text-blue-200/50 mt-4 text-center">
            النسب من حصص الأيام المسجلة ({marked} حصة) — أيام الغياب الكاملة: {info.summary.absent_days}
          </p>
        )}
      </motion.div>

      {info && (
        <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.06 }} className="card p-4">
          <h3 className="h-sec"><CalendarCheck2 className="w-4 h-4 text-gold-deep" /> الحضور يوم بيوم</h3>
          {days.length === 0 && <p className="text-sm font-bold text-slate-400">مفيش حضور مسجل لسه.</p>}
          <div className="space-y-2">
            {days.map(d => {
              const dt = new Date(d + 'T00:00:00')
              const wd = WEEKDAYS[dt.getDay()]
              const w = dayWord(byDay[d])
              return (
                <div key={d} className="border border-slate-100 rounded-2xl px-3 py-2.5">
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

      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="card p-4">
        <h3 className="h-sec"><Palette className="w-4 h-4 text-gold-deep" /> شكل التطبيق</h3>
        <ThemePicker />
      </motion.div>

      <SessionsCard />
    </div>
  )
}
