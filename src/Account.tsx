import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, LogOut, UserPlus, Download, Copy, Check, RefreshCw, Palette, KeyRound, Trash2, UserCog, Printer } from 'lucide-react'
import {
  adminClasses, adminListStudents, adminAddStudent, adminIssueCredentials, adminResetStudentPassword,
  adminDeleteStudent, adminCreateAdmin, adminListAdmins, adminDeleteAdmin, adminExport,
  type Session, type DbClass, type ManagedStudent, type AdminRow,
} from './supabase'
import { ClassPicker } from './ClassPicker'
import { ThemePicker, SessionsCard } from './AccountBits'

// عرض بيانات دخول مرة واحدة بعد توليدها — مبتتخزنش في مكان تاني
function RevealCard({ title, rows, onClose }: { title: string; rows: { name: string; code: string; password: string }[]; onClose: () => void }) {
  const [copied, setCopied] = useState<number | null>(null)
  const copy = (r: { code: string; password: string }, i: number) => {
    navigator.clipboard?.writeText(`الكود: ${r.code}\nكلمة السر: ${r.password}`)
    setCopied(i); setTimeout(() => setCopied(null), 1500)
  }
  const download = () => {
    let csv = '﻿الاسم,الكود,كلمة السر\n'
    rows.forEach(r => { csv += `"${r.name}",${r.code},${r.password}\n` })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = 'بيانات-الدخول.csv'
    a.click()
  }
  return (
    <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}
      className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 space-y-3">
      <h4 className="font-black text-amber-900 text-sm flex items-center gap-2">
        <KeyRound className="w-4 h-4" /> {title}
      </h4>
      <p className="text-[12px] font-bold text-amber-800 leading-6">
        دي المرة الوحيدة اللي هتظهر فيها كلمة السر. انسخها أو نزّلها وسلّمها لصاحبها — لو اتقفلت الشاشة دي مش هتقدر تشوفها تاني (هتعمل إعادة تعيين بس).
      </p>
      <div className="bg-white rounded-xl border border-amber-200 divide-y divide-slate-100 max-h-72 overflow-y-auto">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center gap-2 px-3 py-2">
            <span className="flex-1 font-bold text-[13px] text-navy">{r.name}</span>
            <span className="font-black text-[13px] text-navy tracking-widest" dir="ltr">{r.code}</span>
            <span className="font-black text-[13px] text-emerald-700 tracking-widest" dir="ltr">{r.password}</span>
            <button onClick={() => copy(r, i)} className="text-slate-400 hover:text-navy p-1" aria-label="نسخ">
              {copied === i ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        {rows.length > 1 && (
          <button onClick={download} className="flex items-center gap-1.5 font-black text-xs bg-navy text-white rounded-xl px-4 py-2.5">
            <Download className="w-3.5 h-3.5" /> تنزيل CSV
          </button>
        )}
        <button onClick={onClose} className="flex-1 font-black text-xs bg-amber-600 text-white rounded-xl px-4 py-2.5">اتسلمت، إخفاء نهائي</button>
      </div>
    </motion.div>
  )
}

export default function Account({ session, onLogout, onExpired }: { session: Session; onLogout: () => void; onExpired: () => void }) {
  const [classes, setClasses] = useState<DbClass[]>([])
  const [err, setErr] = useState('')

  // add student
  const [addCid, setAddCid] = useState('')
  const [addName, setAddName] = useState('')
  const [reveal, setReveal] = useState<{ title: string; rows: { name: string; code: string; password: string }[] } | null>(null)
  const [busy, setBusy] = useState(false)

  // manage students
  const [mgCid, setMgCid] = useState('')
  const [students, setStudents] = useState<ManagedStudent[] | null>(null)

  // admins
  const [admins, setAdmins] = useState<{ me: string; admins: AdminRow[] } | null>(null)
  const [adminsDenied, setAdminsDenied] = useState(false)
  const [newAdminName, setNewAdminName] = useState('')

  const [msg, setMsg] = useState('')
  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(''), 2500) }
  const guard = (e: unknown) => {
    if ((e as Error).message === 'invalid_session') { onExpired(); return 'x' }
    return (e as Error).message
  }

  useEffect(() => {
    adminClasses().then(cs => {
      setClasses(cs)
      if (cs.length) { setAddCid(cs[0].id); setMgCid(cs[0].id) }
    }).catch(e => { const m = guard(e); if (m !== 'x') setErr(m) })
    adminListAdmins().then(setAdmins).catch(e => { if ((e as Error).message === 'forbidden') setAdminsDenied(true) })
  }, [])

  useEffect(() => {
    if (!mgCid) return
    setStudents(null)
    adminListStudents(mgCid).then(setStudents).catch(e => { const m = guard(e); if (m !== 'x') setErr(m) })
  }, [mgCid])

  const doAdd = async () => {
    if (!addName.trim() || !addCid) { flash('اكتب اسم الطالب واختر الفصل'); return }
    setBusy(true)
    try {
      const r = await adminAddStudent(addCid, addName.trim())
      setReveal({ title: 'بيانات دخول الطالب الجديد', rows: [{ name: addName.trim(), code: r.code, password: r.password }] })
      setAddName('')
      adminListStudents(mgCid).then(setStudents).catch(() => {})
      adminClasses().then(setClasses).catch(() => {})
    } catch (e) { const m = guard(e); if (m !== 'x') flash('حصل خطأ: ' + m) }
    setBusy(false)
  }

  const issueAll = async (regenerate: boolean) => {
    setBusy(true)
    try {
      const rows = await adminIssueCredentials(mgCid, regenerate)
      if (!rows.length) flash('كل الطلاب عندهم بيانات دخول بالفعل')
      else setReveal({ title: `بيانات دخول ${rows.length} طالب — تظهر مرة واحدة بس`, rows: rows.map(r => ({ name: r.name, code: r.code, password: r.password })) })
      adminListStudents(mgCid).then(setStudents).catch(() => {})
    } catch (e) { const m = guard(e); if (m !== 'x') flash('حصل خطأ: ' + m) }
    setBusy(false)
  }

  const resetPw = async (st: ManagedStudent) => {
    setBusy(true)
    try {
      const r = await adminResetStudentPassword(st.id)
      setReveal({ title: `كلمة سر جديدة لـ ${st.name}`, rows: [{ name: st.name, code: r.code, password: r.password }] })
    } catch (e) { const m = guard(e); if (m !== 'x') flash('حصل خطأ: ' + m) }
    setBusy(false)
  }

  const delStudent = async (st: ManagedStudent) => {
    if (!confirm(`حذف ${st.name} نهائيًا؟ ح حضوره كله يتمسح.`)) return
    setBusy(true)
    try {
      await adminDeleteStudent(st.id)
      flash('اتحذف ✓')
      adminListStudents(mgCid).then(setStudents).catch(() => {})
      adminClasses().then(setClasses).catch(() => {})
    } catch (e) { const m = guard(e); if (m !== 'x') flash('حصل خطأ: ' + m) }
    setBusy(false)
  }

  const createAdmin = async () => {
    if (!newAdminName.trim()) { flash('اكتب اسم الأدمن'); return }
    setBusy(true)
    try {
      const r = await adminCreateAdmin(newAdminName.trim())
      setReveal({ title: 'بيانات دخول الأدمن الجديد', rows: [{ name: newAdminName.trim(), code: r.code, password: r.password }] })
      setNewAdminName('')
      adminListAdmins().then(setAdmins).catch(() => {})
    } catch (e) { const m = guard(e); if (m !== 'x') flash('حصل خطأ: ' + m) }
    setBusy(false)
  }

  const delAdmin = async (a: AdminRow) => {
    if (!confirm(`حذف الأدمن "${a.name}"؟`)) return
    try {
      await adminDeleteAdmin(a.id)
      flash('اتحذف ✓')
      adminListAdmins().then(setAdmins).catch(() => {})
    } catch (e) { const m = guard(e); if (m !== 'x') flash('حصل خطأ: ' + m) }
  }

  const doExport = async () => {
    setBusy(true)
    try {
      const json = await adminExport()
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
      a.download = `نسخة-احتياطية-${new Date().toISOString().slice(0, 10)}.json`
      a.click()
      flash('اتصدّرت النسخة الاحتياطية ✓')
    } catch (e) { const m = guard(e); if (m !== 'x') flash('حصل خطأ: ' + m) }
    setBusy(false)
  }

  const card = 'card p-4'
  const h = 'h-sec'

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* account */}
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className={card}>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-12 h-12 rounded-2xl bg-navy/5 text-navy flex items-center justify-center"><ShieldCheck className="w-6 h-6" /></span>
          <div className="flex-1">
            <div className="font-black text-navy">{session.name}</div>
            <div className="text-xs font-bold text-slate-400">أدمن — كود: <span dir="ltr">{session.code}</span></div>
          </div>
          <button onClick={onLogout} className="flex items-center gap-1.5 text-xs font-black text-red-500 bg-red-50 rounded-xl px-3 py-2">
            <LogOut className="w-3.5 h-3.5" /> خروج
          </button>
        </div>
        <h3 className={h}><Palette className="w-4 h-4 text-gold-deep" /> شكل التطبيق</h3>
        <ThemePicker />
      </motion.div>

      {err && <div className="bg-red-50 border border-red-200 text-red-600 text-[13px] font-bold rounded-xl p-3">{err}</div>}
      {msg && <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-[13px] font-bold rounded-xl p-3">{msg}</div>}
      <AnimatePresence>{reveal && <RevealCard title={reveal.title} rows={reveal.rows} onClose={() => setReveal(null)} />}</AnimatePresence>

      {/* add student */}
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 }} className={card}>
        <h3 className={h}><UserPlus className="w-4 h-4 text-gold-deep" /> إضافة طالب</h3>
        <div className="space-y-2.5">
          <ClassPicker classes={classes} value={addCid} onChange={setAddCid} counts={Object.fromEntries(classes.map(c => [c.id, c.student_count]))} />
          <input value={addName} onChange={e => setAddName(e.target.value)} placeholder="اسم الطالب رباعي"
            className="w-full font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy" />
          <button onClick={doAdd} disabled={busy} className="w-full font-black text-sm bg-navy text-white rounded-xl py-2.5 active:scale-95 transition disabled:opacity-50">
            إضافة وتوليد بيانات الدخول
          </button>
          <p className="text-[10px] font-bold text-slate-400">الكود وكلمة السر بيتولدوا في قاعدة البيانات وبيظهروا مرة واحدة بس.</p>
        </div>
      </motion.div>

      {/* manage students + credentials */}
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.08 }} className={card}>
        <h3 className={h}><KeyRound className="w-4 h-4 text-gold-deep" /> طلاب الفصل وبيانات الدخول</h3>
        <ClassPicker classes={classes} value={mgCid} onChange={setMgCid} counts={Object.fromEntries(classes.map(c => [c.id, c.student_count]))} />
        <div className="flex gap-2 my-3">
          <button onClick={() => issueAll(false)} disabled={busy || !mgCid} className="flex-1 flex items-center justify-center gap-1.5 font-black text-xs bg-gold text-navy-deep rounded-xl px-3 py-2.5 disabled:opacity-50">
            <Printer className="w-3.5 h-3.5" /> إصدار بيانات دخول للي لسه معندهمش
          </button>
          <button onClick={() => { if (confirm('إعادة توليد لكل الطلاب؟ كلمات السر القديمة كلها هتبطل.')) issueAll(true) }} disabled={busy || !mgCid} className="font-black text-xs bg-slate-100 text-navy rounded-xl px-3 py-2.5 disabled:opacity-50">
            إعادة توليد للكل
          </button>
        </div>
        {!students && <div className="flex items-center gap-2 text-slate-400 py-3 justify-center"><RefreshCw className="w-3.5 h-3.5 animate-spin" /><span className="text-xs font-bold">بيحمل...</span></div>}
        <div className="rounded-xl border border-slate-100 divide-y divide-slate-50 max-h-80 overflow-y-auto">
          {(students || []).map((st, i) => (
            <div key={st.id} className="flex items-center gap-2 py-1.5 px-2">
              <span className="text-[10px] text-slate-300 font-bold w-5 text-center shrink-0">{i + 1}</span>
              <span className="flex-1 font-bold text-[12px] leading-tight">{st.name}</span>
              <span className="font-black text-[11px] text-navy tracking-widest" dir="ltr">{st.code}</span>
              {st.has_credentials
                ? <span className="text-[9px] font-black text-emerald-700 bg-emerald-50 rounded-full px-2 py-0.5">عنده دخول</span>
                : <span className="text-[9px] font-black text-amber-700 bg-amber-50 rounded-full px-2 py-0.5">لسه</span>}
              <button onClick={() => resetPw(st)} disabled={busy} className="text-[10px] font-black text-navy bg-slate-100 rounded-lg px-2 py-1 disabled:opacity-50">كلمة سر جديدة</button>
              <button onClick={() => delStudent(st)} disabled={busy} className="text-red-400 hover:text-red-600 p-1 disabled:opacity-50" aria-label="حذف"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          ))}
          {students && students.length === 0 && <p className="text-center text-sm font-bold text-slate-400 py-6">الفصل ده فاضي لسه.</p>}
        </div>
      </motion.div>

      {/* admins */}
      {!adminsDenied && (
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.11 }} className={card}>
        <h3 className={h}><UserCog className="w-4 h-4 text-gold-deep" /> الأدمن</h3>
        <div className="space-y-1.5 mb-3">
          {(admins?.admins || []).map(a => (
            <div key={a.id} className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2">
              <span className="flex-1 text-[13px] font-bold text-navy">{a.name}{a.id === admins?.me ? ' (إنت)' : ''}</span>
              <span className="font-black text-[12px] text-navy tracking-widest" dir="ltr">{a.code}</span>
              {a.id !== admins?.me && (
                <button onClick={() => delAdmin(a)} className="text-red-400 hover:text-red-600 p-1" aria-label="حذف"><Trash2 className="w-3.5 h-3.5" /></button>
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input value={newAdminName} onChange={e => setNewAdminName(e.target.value)} placeholder="اسم أدمن جديد"
            className="flex-1 font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy" />
          <button onClick={createAdmin} disabled={busy} className="font-black text-xs bg-navy text-white rounded-xl px-4 disabled:opacity-50">إضافة أدمن</button>
        </div>
      </motion.div>
      )}

      <SessionsCard />

      {/* backup */}
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.14 }} className={card}>
        <h3 className={h}><ShieldCheck className="w-4 h-4 text-gold-deep" /> نسخة احتياطية</h3>
        <p className="text-[12px] font-bold text-slate-400 mb-3">تنزيل كل بيانات الطلاب والحضور في ملف JSON محفوظ عندك.</p>
        <button onClick={doExport} disabled={busy} className="flex items-center gap-2 font-black text-sm bg-emerald-600 text-white rounded-xl px-5 py-2.5 active:scale-95 transition disabled:opacity-50">
          <Download className="w-4 h-4" /> تصدير كل البيانات
        </button>
      </motion.div>
    </div>
  )
}
