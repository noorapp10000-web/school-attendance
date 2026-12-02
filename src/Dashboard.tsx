import { motion } from 'framer-motion'
import { CLASSES, getDB, dateStr } from './data'

const card = 'bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100'

function Stat({ label, value, color, delay }: { label: string; value: number; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay, type: 'spring', stiffness: 160, damping: 16 }}
      className={`${card} p-4 text-center border-b-4`} style={{ borderBottomColor: color }}
    >
      <div className="text-3xl font-black" style={{ color }}>{value}</div>
      <div className="text-xs font-bold text-slate-500 mt-1">{label}</div>
    </motion.div>
  )
}

export default function Dashboard() {
  const db = getDB()
  const rec = db.records[dateStr()] || {}
  let p = 0, a = 0, e = 0, students = 0
  const rows = CLASSES.map(c => {
    const names = db.classes[c.id]; students += names.length
    let cp = 0, ca = 0, ce = 0, marked = 0
    ;(rec[c.id] || []).forEach(r => r.forEach(m => {
      if (m === 'p') cp++; else if (m === 'a') ca++; else if (m === 'e') ce++
      if (m !== 'x') marked++
    }))
    p += cp; a += ca; e += ce
    return { c, count: names.length, cp, ca, ce, pct: marked ? Math.round(100 * cp / marked) : 0 }
  })
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <Stat label="حاضر اليوم" value={p} color="#1e9e5a" delay={0} />
        <Stat label="غائب اليوم" value={a} color="#d64040" delay={0.06} />
        <Stat label="بإذن" value={e} color="#e08a00" delay={0.12} />
        <Stat label="فصل" value={CLASSES.length} color="#16305e" delay={0.18} />
        <Stat label="طالب" value={students} color="#16305e" delay={0.24} />
      </div>
      <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }} className={`${card} p-5`}>
        <h2 className="font-black text-navy mb-3 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded bg-gold inline-block" /> ملخص الفصول اليوم
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-100">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="bg-navy text-white text-xs">
                <th className="py-2.5 px-3 text-right font-bold">الفصل</th>
                <th className="py-2.5 px-2 font-bold">عدد الطلاب</th>
                <th className="py-2.5 px-2 font-bold">حاضر</th>
                <th className="py-2.5 px-2 font-bold">غائب</th>
                <th className="py-2.5 px-2 font-bold">بإذن</th>
                <th className="py-2.5 px-2 font-bold">نسبة الحضور</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <motion.tr key={r.c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 + i * 0.05 }} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="py-2.5 px-3 font-bold">{r.c.name}</td>
                  <td className="text-center">{r.count}</td>
                  <td className="text-center font-black text-emerald-600">{r.cp}</td>
                  <td className="text-center font-black text-red-500">{r.ca}</td>
                  <td className="text-center font-black text-amber-600">{r.ce}</td>
                  <td className="text-center"><span className="text-[11px] font-black bg-slate-100 text-navy rounded-full px-2.5 py-0.5">{r.pct}%</span></td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
      <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 }} className={`${card} p-5`}>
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
