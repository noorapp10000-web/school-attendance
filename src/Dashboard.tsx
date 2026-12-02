import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { UserCheck, UserX, DoorOpen, ShieldQuestion, Users, RefreshCw } from 'lucide-react'
import { dateStr } from './data'
import { adminHome, SessionExpired } from './supabase'

const card = 'bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100'

function Stat({ label, value, color, delay, Icon }: { label: string; value: number; color: string; delay: number; Icon: typeof Users }) {
  const dark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  const c = dark && color === '#16305e' ? '#9db8e8' : color
  return (
    <motion.div
      initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay, type: 'spring', stiffness: 160, damping: 16 }}
      className={`${card} p-3.5 text-center border-b-4`} style={{ borderBottomColor: c }}
    >
      <Icon className="w-5 h-5 mx-auto mb-1 opacity-60" style={{ color: c }} />
      <div className="text-[26px] leading-8 font-black" style={{ color: c }}>{value}</div>
      <div className="text-[11px] font-bold text-slate-500 mt-0.5">{label}</div>
    </motion.div>
  )
}

export default function Dashboard({ onExpired }: { onExpired: () => void }) {
  const [stats, setStats] = useState<{ total_students: number; present: number; absent: number; excused: number; skipping: number } | null>(null)
  const [err, setErr] = useState('')
  const [spin, setSpin] = useState(false)
  const today = dateStr()

  const load = useCallback(async () => {
    setSpin(true); setErr('')
    try { setStats(await adminHome(today)) }
    catch (e) {
      if (e instanceof SessionExpired) { onExpired(); return }
      setErr('مشكلة في التحميل: ' + (e as Error).message)
    }
    setSpin(false)
  }, [today, onExpired])

  useEffect(() => { load() }, [load])

  return (
    <div className="space-y-5">
      {err && <div className="bg-red-50 border border-red-200 text-red-600 text-sm font-bold rounded-xl p-4">{err}</div>}
      {!stats && !err && (
        <div className="flex items-center justify-center gap-2 py-16 text-slate-400"><RefreshCw className="w-4 h-4 animate-spin" /> <span className="text-sm font-bold">بيحمل...</span></div>
      )}
      {stats && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
            <Stat label="إجمالي الطلاب" value={stats.total_students} color="#16305e" delay={0} Icon={Users} />
            <Stat label="حاضر اليوم" value={stats.present} color="#1e9e5a" delay={0.05} Icon={UserCheck} />
            <Stat label="غائب اليوم" value={stats.absent} color="#d64040" delay={0.1} Icon={UserX} />
            <Stat label="بإذن" value={stats.excused} color="#e08a00" delay={0.15} Icon={DoorOpen} />
            <Stat label="تزويغ" value={stats.skipping} color="#7c3aed" delay={0.2} Icon={ShieldQuestion} />
          </div>
          <button onClick={load} className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400">
            <RefreshCw className={`w-3.5 h-3.5 ${spin ? 'animate-spin' : ''}`} />
            الأرقام مباشرة من قاعدة البيانات — تفصيل كل فصل في صفحة الفصول والتقارير
          </button>
        </>
      )}
    </div>
  )
}
