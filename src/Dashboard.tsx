import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { UserCheck, UserX, DoorOpen, ShieldQuestion, School, Users, RefreshCw } from 'lucide-react'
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
    const today = new Date().toISOString().slice(0, 10)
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
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
        <Stat label="حاضر اليوم" value={t.p} color="#1e9e5a" delay={0} Icon={UserCheck} />
        <Stat label="غائب اليوم" value={t.a} color="#d64040" delay={0.05} Icon={UserX} />
        <Stat label="بإذن" value={t.e} color="#e08a00" delay={0.1} Icon={DoorOpen} />
        <Stat label="تزويغ" value={t.s} color="#7c3aed" delay={0.15} Icon={ShieldQuestion} />
        <Stat label="فصل" value={rows.length} color="#16305e" delay={0.2} Icon={School} />
        <Stat label="طالب" value={t.n} color="#16305e" delay={0.25} Icon={Users} />
      </div>
      <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={`${card} p-4 md:p-5`}>
        <h2 className="font-black text-navy mb-3 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded bg-gold inline-block" /> ملخص الفصول اليوم
          <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">مباشر من القاعدة</span>
        </h2>
        <ClassTable rows={rows} />
      </motion.div>
    </div>
  )
}

function ClassTable({ rows }: { rows: { name: string; count: number; cp: number; ca: number; ce: number; cs: number; pct: number }[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-100 overscroll-contain" dir="rtl">
      <table className="w-full border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            <th className="sticky right-0 z-10 bg-navy text-white text-[10px] md:text-xs font-bold py-2.5 px-2 text-right min-w-[104px]">الفصل</th>
            {['الطلاب', 'حاضر', 'غائب', 'إذن', 'تزويغ', 'الحضور'].map(h => (
              <th key={h} className="bg-navy text-white text-[10px] md:text-xs font-bold py-2.5 px-1 whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <motion.tr key={r.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 + i * 0.02 }} className="hover:bg-slate-50">
              <td className="sticky right-0 bg-white shadow-[-4px_0_8px_-4px_rgba(22,48,94,.15)] py-2 px-2 font-bold whitespace-nowrap text-[11px] md:text-[13px] border-t border-slate-100">{r.name}</td>
              <td className="text-center border-t border-slate-100 text-[12px] md:text-sm">{r.count}</td>
              <td className="text-center font-black text-emerald-600 border-t border-slate-100 text-[12px] md:text-sm">{r.cp}</td>
              <td className="text-center font-black text-red-500 border-t border-slate-100 text-[12px] md:text-sm">{r.ca}</td>
              <td className="text-center font-black text-amber-600 border-t border-slate-100 text-[12px] md:text-sm">{r.ce}</td>
              <td className="text-center font-black text-violet-600 border-t border-slate-100 text-[12px] md:text-sm">{r.cs}</td>
              <td className="text-center border-t border-slate-100"><span className="text-[10px] md:text-[11px] font-black bg-slate-100 text-navy rounded-full px-2 py-0.5">{r.pct}%</span></td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function DashboardDemo() {
  const db = getDB()
  const rec = db.records[dateStr()] || {}
  let p = 0, a = 0, e = 0, s = 0, students = 0
  const rows = CLASSES.map(c => {
    const names = db.classes[c.id]; students += names.length
    let cp = 0, ca = 0, ce = 0, cs = 0
    ;(rec[c.id] || []).forEach(r => {
      const st = dayStatus(r)
      if (st === 'p') cp++; else if (st === 'a') ca++; else if (st === 'e') ce++; else if (st === 's') cs++
    })
    p += cp; a += ca; e += ce; s += cs
    const done = cp + ca + ce + cs
    return { c, count: names.length, cp, ca, ce, cs, pct: done ? Math.round(100 * cp / done) : 0 }
  })
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
        <Stat label="حاضر اليوم" value={p} color="#1e9e5a" delay={0} Icon={UserCheck} />
        <Stat label="غائب اليوم" value={a} color="#d64040" delay={0.05} Icon={UserX} />
        <Stat label="بإذن" value={e} color="#e08a00" delay={0.1} Icon={DoorOpen} />
        <Stat label="تزويغ" value={s} color="#7c3aed" delay={0.15} Icon={ShieldQuestion} />
        <Stat label="فصل" value={CLASSES.length} color="#16305e" delay={0.2} Icon={School} />
        <Stat label="طالب" value={students} color="#16305e" delay={0.25} Icon={Users} />
      </div>
      <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }} className={`${card} p-4 md:p-5`}>
        <h2 className="font-black text-navy mb-3 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded bg-gold inline-block" /> ملخص الفصول اليوم
        </h2>
        <ClassTable rows={rows.map(r => ({ name: r.c.name, count: r.count, cp: r.cp, ca: r.ca, ce: r.ce, cs: r.cs, pct: r.pct }))} />
      </motion.div>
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
