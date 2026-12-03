import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { UserCheck, UserX, DoorOpen, ShieldQuestion, Users, RefreshCw, CalendarDays, Sparkles } from 'lucide-react'
import { dateStr } from './data'
import { adminHome, SessionExpired, type Session } from './supabase'

const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']

function Stat({ label, value, color, bg, delay, Icon, className = '', valueClass = '' }: { label: string; value: number; color: string; bg: string; delay: number; Icon: typeof Users; className?: string; valueClass?: string }) {
  return (
    <motion.div
      initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay, type: 'spring', stiffness: 160, damping: 16 }}
      className={`stat-tile flex items-center gap-3 ${className}`}
    >
      <span className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style={{ background: bg, color }}>
        <Icon className="w-5 h-5" strokeWidth={2.4} />
      </span>
      <span>
        <span className={`block text-[24px] leading-7 font-black ${valueClass}`} style={{ color }}>{value}</span>
        <span className="block text-[11px] font-bold text-slate-500">{label}</span>
      </span>
    </motion.div>
  )
}

export default function Dashboard({ onExpired, session }: { onExpired: () => void; session: Session }) {
  const [stats, setStats] = useState<{ total_students: number; present: number; absent: number; excused: number; skipping: number } | null>(null)
  const [err, setErr] = useState('')
  const [spin, setSpin] = useState(false)
  const today = dateStr()
  const now = new Date()
  const greeting = now.getHours() < 12 ? 'صباح الخير' : 'مساء الخير'
  const dateLine = `${DAYS[now.getDay()]} ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`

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
    <div className="space-y-4">
      {/* هيدر الترحيب */}
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="relative overflow-hidden rounded-3xl p-5 md:p-6 hero-navy shadow-[0_20px_45px_-20px_rgba(15,34,71,.6)]">
        <div className="absolute inset-0 arabesque opacity-60 pointer-events-none" />
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,175,55,.18), transparent 65%)' }} />
        <div className="relative">
          <p className="text-[12px] font-bold text-blue-200/70 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-gold" /> {greeting}، {session.name.split(' ')[0]}
          </p>
          <h2 className="text-[22px] leading-8 font-black text-white mt-1">متابعة الحضور والغياب</h2>
          <p className="text-[12px] font-bold text-blue-200/70 mt-1.5 flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 text-gold" /> {dateLine}
          </p>
        </div>
      </motion.div>

      {err && <div className="bg-red-50 border border-red-200 text-red-600 text-sm font-bold rounded-xl p-4">{err}</div>}
      {!stats && !err && (
        <div className="flex items-center justify-center gap-2 py-16 text-slate-400"><RefreshCw className="w-4 h-4 animate-spin" /> <span className="text-sm font-bold">بيحمل...</span></div>
      )}
      {stats && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5">
            <Stat label="إجمالي الطلاب" value={stats.total_students} color="#16305e" bg="#16305e14" delay={0} Icon={Users} className="col-span-2 lg:col-span-1" valueClass="stat-total-num" />
            <Stat label="حاضر اليوم" value={stats.present} color="#1e9e5a" bg="#1e9e5a14" delay={0.05} Icon={UserCheck} />
            <Stat label="غائب اليوم" value={stats.absent} color="#d64040" bg="#d6404014" delay={0.1} Icon={UserX} />
            <Stat label="بإذن" value={stats.excused} color="#e08a00" bg="#e08a0014" delay={0.15} Icon={DoorOpen} />
            <Stat label="تزويغ" value={stats.skipping} color="#7c3aed" bg="#7c3aed14" delay={0.2} Icon={ShieldQuestion} />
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
