import { useEffect, useState } from 'react'
import { Moon, Sun, MonitorSmartphone, LogOut, Smartphone, RefreshCw } from 'lucide-react'
import { getTheme, setTheme, type Theme } from './theme'
import { listSessions, logoutOthers, type SessionInfo } from './supabase'

export function ThemePicker() {
  const [t, setT] = useState<Theme>(getTheme())
  const opts: { id: Theme; label: string; Icon: typeof Sun }[] = [
    { id: 'light', label: 'فاتح', Icon: Sun },
    { id: 'dark', label: 'غامق', Icon: Moon },
    { id: 'auto', label: 'تلقائي', Icon: MonitorSmartphone },
  ]
  return (
    <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-2xl">
      {opts.map(({ id, label, Icon }) => (
        <button key={id} onClick={() => { setT(id); setTheme(id) }}
          className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[13px] font-black transition-colors ${t === id ? 'bg-white text-navy shadow-sm' : 'text-slate-400'}`}>
          <Icon className="w-4 h-4" /> {label}
        </button>
      ))}
    </div>
  )
}

export function SessionsCard() {
  const [list, setList] = useState<SessionInfo[] | null>(null)
  const [msg, setMsg] = useState('')
  const load = () => listSessions().then(setList).catch(() => setList([]))
  useEffect(() => { load() }, [])

  const fmt = (s: string) => new Date(s).toLocaleString('ar-EG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
  const device = (ua: string | null) => {
    if (!ua) return 'جهاز غير معروف'
    if (/iPhone/.test(ua)) return 'آيفون'
    if (/Android/.test(ua)) return 'أندرويد'
    if (/Windows/.test(ua)) return 'ويندوز'
    if (/Mac/.test(ua)) return 'ماك'
    return 'متصفح'
  }
  const dropOthers = async () => {
    await logoutOthers().catch(() => {})
    setMsg('اتسجل الخروج من كل الأجهزة التانية ✓')
    setTimeout(() => setMsg(''), 2200)
    load()
  }

  return (
    <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
      <h3 className="font-black text-navy mb-3 flex items-center gap-2 text-sm">
        <Smartphone className="w-4 h-4 text-gold-deep" /> الأجهزة المسجلة
        <span className="text-[10px] font-bold text-slate-400">تقدر تدخل من أكتر من موبايل في نفس الوقت</span>
      </h3>
      {!list && <div className="flex items-center gap-2 text-slate-400 py-2"><RefreshCw className="w-3.5 h-3.5 animate-spin" /><span className="text-xs font-bold">بيحمل...</span></div>}
      <div className="space-y-1.5">
        {(list || []).map(s => (
          <div key={s.token} className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2">
            <span className={`w-2 h-2 rounded-full shrink-0 ${s.current ? 'bg-emerald-500' : 'bg-slate-300'}`} />
            <span className="flex-1 text-[12px] font-bold text-navy">{device(s.user_agent)}{s.current ? ' (الجهاز ده)' : ''}</span>
            <span className="text-[10px] font-bold text-slate-400">آخر نشاط {fmt(s.last_seen_at)}</span>
          </div>
        ))}
      </div>
      {list && list.length > 1 && (
        <button onClick={dropOthers} className="mt-3 flex items-center gap-1.5 font-black text-xs bg-red-50 text-red-500 rounded-xl px-3.5 py-2.5">
          <LogOut className="w-3.5 h-3.5" /> تسجيل الخروج من باقي الأجهزة
        </button>
      )}
      {msg && <p className="text-[12px] font-bold text-emerald-600 mt-2">{msg}</p>}
    </div>
  )
}
