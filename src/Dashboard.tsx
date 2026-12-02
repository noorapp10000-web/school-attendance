import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { UserCheck, UserX, DoorOpen, ShieldQuestion, Users, RefreshCw } from 'lucide-react'
import { CLASSES, getDB, dateStr, type Mark } from './data'
import { getSession, listClasses, fetchDay, type StaffSession } from './supabase'

const card = 'bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100'

function Stat({ label, value, color, delay, Icon }: { label: string; value: number; color: string; delay: number; Icon: typeof Users }) {
  return (
    <motion.div
      initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay, type: 'spring', stiffness: 160, damping: 16 }}
      className={`${card} p-3.5 text-center border-b-4`} style={{ borderBottomColor: color }}
    >
      <Icon className="w-5 h-5 mx-auto mb-1 opacity-60" style={{ color }} />
      <div className="text-[26px] leading-8 font-black" style={{ color }}>{value}</div>
      <div className="text-[11px] font-bold text-slate-500 mt-0.5">{label}</div>
    </motion.div>
  )
}

// حالة الطالب لليوم: غائب لو عنده غياب، وإلا تزويغ، وإلا إذن، وإلا حاضر
function dayStatus(row: Mark[]): Mark {
  if (row.includes('a')) return 'a'
  if (row.includes('s')) return 's'
  if (row.includes('e')) return 'e'
  if (row.includes('p')) return 'p'
  return 'x'
}

export default function Dashboard() {
  if (getSession()) return <DashboardDb />
  return <DashboardDemo />
}

function DashboardDb() {
  const session = getSession()!
  return <DashboardDbInner session={session} />
}

function DashboardDbInner({ session }: { session: StaffSession }) {
  const [rows, setRows] = useState<{ name: string; count: number; cp: number; ca: number; ce: number; cs: number; pct: number }[] | null>(null)
  const [err, setErr] = useState('')
  useEffect(() => {
    const today = dateStr()
    ;(async () => {
      try {
        const cs = await listClasses(session)
        const out = []
        for (const c of cs) {
          const day = await fetchDay(session, c.id, today)
          let cp = 0, ca = 0, ce = 0, cs2 = 0
          Object.values(day).forEach(r => {
            const st = dayStatus(r)
            if (st === 'p') cp++; else if (st === 'a') ca++; else if (st === 'e') ce++; else if (st === 's') cs2++
          })
          const done = cp + ca + ce + cs2
          out.push({ name: c.name, count: Object.keys(day).length, cp, ca, ce, cs: cs2, pct: done ? Math.round(100 * cp / done) : 0 })
        }
        setRows(out)
      } catch (e) { setErr('مشكلة في التحميل: ' + (e as Error).message) }
    })()
  }, [session])
  if (err) return <div className="bg-red-50 border border-red-200 text-red-600 text-sm font-bold rounded-xl p-4">{err}</div>
  if (!rows) return <div className="flex items-center justify-center gap-2 py-16 text-slate-400"><RefreshCw className="w-4 h-4 animate-spin" /> <span className="text-sm font-bold">بيحمل من قاعدة البيانات...</span></div>
  const t = rows.reduce((a, r) => ({ p: a.p + r.cp, a: a.a + r.ca, e: a.e + r.ce, s: a.s + r.cs, n: a.n + r.count }), { p: 0, a: 0, e: 0, s: 0, n: 0 })
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
        <Stat label="إجمالي الطلاب" value={t.n} color="#16305e" delay={0} Icon={Users} />
        <Stat label="حاضر اليوم" value={t.p} color="#1e9e5a" delay={0.05} Icon={UserCheck} />
        <Stat label="غائب اليوم" value={t.a} color="#d64040" delay={0.1} Icon={UserX} />
        <Stat label="بإذن" value={t.e} color="#e08a00" delay={0.15} Icon={DoorOpen} />
        <Stat label="تزويغ" value={t.s} color="#7c3aed" delay={0.2} Icon={ShieldQuestion} />
      </div>
      <p className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" /> الأرقام مباشرة من قاعدة البيانات — تفصيل كل فصل في صفحة الفصول والتقارير
      </p>
    </div>
  )
}


function DashboardDemo() {
  const db = getDB()
  const rec = db.records[dateStr()] || {}
  let p = 0, a = 0, e = 0, s = 0, students = 0
  CLASSES.forEach(c => {
    const names = db.classes[c.id]; students += names.length
    ;(rec[c.id] || []).forEach(r => {
      const st = dayStatus(r)
      if (st === 'p') p++; else if (st === 'a') a++; else if (st === 'e') e++; else if (st === 's') s++
    })
  })
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
        <Stat label="إجمالي الطلاب" value={students} color="#16305e" delay={0} Icon={Users} />
        <Stat label="حاضر اليوم" value={p} color="#1e9e5a" delay={0.05} Icon={UserCheck} />
        <Stat label="غائب اليوم" value={a} color="#d64040" delay={0.1} Icon={UserX} />
        <Stat label="بإذن" value={e} color="#e08a00" delay={0.15} Icon={DoorOpen} />
        <Stat label="تزويغ" value={s} color="#7c3aed" delay={0.2} Icon={ShieldQuestion} />
      </div>
      <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 }} className={`${card} p-4 md:p-5`}>
        <h2 className="font-black text-navy mb-2 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded bg-gold inline-block" /> عن المنصة
        </h2>
        <p className="text-sm text-slate-500 font-semibold leading-7">
          المنصة بتسجّل حضور وغياب الطلاب في الحصص السبع، يدويًا من شاشة الفصول أو تلقائيًا بتصوير كشف الغياب الورقي.
          بعد التصوير بتظهر شاشة مراجعة تقدر تعدّل فيها أي خانة قبل الحفظ. البيانات محفوظة على هذا الجهاز (نسخة تجريبية بأسماء عشوائية).
        </p>
      </motion.div>
    </div>
  )
}
