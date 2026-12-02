import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { KeyRound, LogIn, LogOut, UserRound, Download, UserPlus, Copy, Check, ShieldCheck } from 'lucide-react'
import { fetchStudentByCode, signIn, signOut, getSession, listClasses, addStudent, exportAll, type StudentInfo, type StaffSession, type DbClass } from './supabase'
import { PERIODS, MARK_NAME, type Mark } from './data'

const MARK_COLOR: Record<Mark, string> = { p: 'text-emerald-600', a: 'text-red-500', e: 'text-amber-600', s: 'text-violet-600', x: 'text-slate-300' }
const MARK_TXT: Record<Mark, string> = { p: '✓', a: 'غ', e: 'إذن', s: 'ز', x: '—' }

function StudentView({ info, onBack }: { info: StudentInfo; onBack: () => void }) {
  const byDay: Record<string, Mark[]> = {}
  info.attendance.forEach(a => {
    byDay[a.day] = byDay[a.day] || Array(7).fill('x')
    byDay[a.day][a.period - 1] = a.status
  })
  const days = Object.keys(byDay).sort().reverse()
  return (
    <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-4">
      <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-12 h-12 rounded-2xl bg-navy/5 text-navy flex items-center justify-center"><UserRound className="w-6 h-6" /></span>
          <div className="flex-1">
            <div className="font-black text-navy">{info.name}</div>
            <div className="text-xs font-bold text-slate-400">{info.class}</div>
          </div>
          <button onClick={onBack} className="text-xs font-black text-slate-400 bg-slate-100 rounded-xl px-3 py-2">رجوع</button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {([['حضور', info.summary.present, 'text-emerald-600'], ['غياب', info.summary.absent_days, 'text-red-500'], ['إذن', info.summary.excused, 'text-amber-600'], ['تزويغ', info.summary.skipping, 'text-violet-600']] as const).map(([l, v, c]) => (
            <div key={l} className="bg-slate-50 rounded-xl p-2.5 text-center">
              <div className={`text-xl font-black ${c}`}>{v}</div>
              <div className="text-[10px] font-bold text-slate-400">{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
        <h3 className="font-black text-navy mb-3 text-sm">آخر الأيام</h3>
        {days.length === 0 && <p className="text-sm font-bold text-slate-400">مفيش حضور مسجل لسه.</p>}
        <div className="space-y-2">
          {days.map(d => (
            <div key={d} className="flex items-center gap-2 border border-slate-100 rounded-xl px-2.5 py-2">
              <span className="text-[11px] font-black text-navy shrink-0 w-[74px]">{d}</span>
              <div className="flex gap-1 flex-1 justify-between">
                {byDay[d].map((m, i) => (
                  <span key={i} className={`text-[11px] font-black ${MARK_COLOR[m]}`} title={`${PERIODS[i]}: ${MARK_NAME[m]}`}>{MARK_TXT[m]}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function AdminPanel({ session }: { session: StaffSession }) {
  const [classes, setClasses] = useState<DbClass[] | null>(null)
  const [cid, setCid] = useState('')
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')
  const [copied, setCopied] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    listClasses(session).then(cs => {
      setClasses(cs)
      if (cs.length) setCid(prev => prev || cs[0].id)
    }).catch(() => setMsg('مشكلة في تحميل الفصول'))
  }, [session])
  const genCode = () => {
    const c = String(Math.floor(100000 + Math.random() * 900000))
    setCode(c)
  }
  const doAdd = async () => {
    if (!name.trim() || !code.trim() || !cid) { setMsg('كمل الاسم والكود والفصل'); return }
    setBusy(true); setMsg('')
    try {
      await addStudent(session, cid, name.trim(), code.trim())
      setMsg(`اتضاف "${name.trim()}" بالكود ${code}`)
      setName(''); setCode('')
    } catch (e) { setMsg('حصل خطأ: ' + (e as Error).message) }
    setBusy(false)
  }
  const doExport = async () => {
    setBusy(true); setMsg('')
    try {
      const json = await exportAll(session)
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
      a.download = `نسخة-احتياطية-${new Date().toISOString().slice(0, 10)}.json`
      a.click()
      setMsg('اتصدّرت النسخة الاحتياطية ✓')
    } catch (e) { setMsg('حصل خطأ: ' + (e as Error).message) }
    setBusy(false)
  }

  return (
    <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-4">
      <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
        <h3 className="font-black text-navy mb-3 flex items-center gap-2 text-sm">
          <UserPlus className="w-4 h-4 text-gold-deep" /> إضافة طالب
        </h3>
        <div className="space-y-2.5">
          <select value={cid} onChange={e => setCid(e.target.value)} className="w-full font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy bg-white">
            {(classes || []).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="اسم الطالب" className="w-full font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy" />
          <div className="flex gap-2">
            <input value={code} onChange={e => setCode(e.target.value)} placeholder="كود الدخول" className="flex-1 font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy tracking-widest" />
            <button onClick={genCode} className="font-black text-xs bg-slate-100 text-navy rounded-xl px-3.5">توليد</button>
          </div>
          <div className="flex gap-2">
            <button onClick={doAdd} disabled={busy} className="flex-1 font-black text-sm bg-navy text-white rounded-xl py-2.5 active:scale-95 transition disabled:opacity-50">إضافة</button>
            {code && (
              <button onClick={() => { navigator.clipboard?.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500) }}
                className="flex items-center gap-1 font-black text-xs bg-slate-100 text-navy rounded-xl px-3.5">
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />} نسخ الكود
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
        <h3 className="font-black text-navy mb-2 flex items-center gap-2 text-sm">
          <ShieldCheck className="w-4 h-4 text-gold-deep" /> نسخة احتياطية
        </h3>
        <p className="text-[12px] font-bold text-slate-400 mb-3">تنزيل كل بيانات الطلاب والحضور في ملف JSON محفوظ عندك.</p>
        <button onClick={doExport} disabled={busy} className="flex items-center gap-2 font-black text-sm bg-emerald-600 text-white rounded-xl px-5 py-2.5 active:scale-95 transition disabled:opacity-50">
          <Download className="w-4 h-4" /> تصدير كل البيانات
        </button>
      </div>
      {msg && <div className="bg-navy/5 border border-navy/10 text-navy text-[13px] font-bold rounded-xl p-3">{msg}</div>}
    </motion.div>
  )
}

export default function Portal() {
  const [session, setSessionSt] = useState<StaffSession | null>(getSession())
  const [code, setCode] = useState('')
  const [student, setStudent] = useState<StudentInfo | null>(null)
  const [studentErr, setStudentErr] = useState('')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [authErr, setAuthErr] = useState('')
  const [busy, setBusy] = useState(false)

  const doCode = async () => {
    if (!code.trim()) return
    setBusy(true); setStudentErr('')
    try {
      const info = await fetchStudentByCode(code)
      if (!info) setStudentErr('الكود ده مش صحيح. اتأكد منه واسأل المدرسة.')
      else setStudent(info)
    } catch { setStudentErr('مشكلة في الاتصال. جرب تاني.') }
    setBusy(false)
  }
  const doLogin = async () => {
    setBusy(true); setAuthErr('')
    try { setSessionSt(await signIn(email.trim(), pw)) }
    catch (e) { setAuthErr((e as Error).message) }
    setBusy(false)
  }

  if (student) return <StudentView info={student} onBack={() => { setStudent(null); setCode('') }} />

  return (
    <div className="space-y-4">
      {/* student / parent */}
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
        <h2 className="font-black text-navy mb-1 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded bg-gold inline-block" /> الطالب / ولي الأمر
        </h2>
        <p className="text-[12px] font-bold text-slate-400 mb-3">اكتب كود الطالب عشان تشوف حضوره وغيابه.</p>
        <div className="flex gap-2">
          <input value={code} onChange={e => setCode(e.target.value)} onKeyDown={e => e.key === 'Enter' && doCode()}
            placeholder="كود الطالب" inputMode="numeric"
            className="flex-1 font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy tracking-widest" />
          <button onClick={doCode} disabled={busy} className="flex items-center gap-1.5 font-black text-sm bg-gold text-navy-deep rounded-xl px-5 py-2.5 active:scale-95 transition disabled:opacity-50">
            <KeyRound className="w-4 h-4" /> عرض
          </button>
        </div>
        {studentErr && <p className="text-[12px] font-bold text-red-500 mt-2">{studentErr}</p>}
      </motion.div>

      {/* staff */}
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.08 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
        <h2 className="font-black text-navy mb-3 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded bg-gold inline-block" /> دخول المشرفين
        </h2>
        {!session ? (
          <div className="space-y-2.5">
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="البريد الإلكتروني" type="email" dir="ltr"
              className="w-full font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy text-left" />
            <input value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === 'Enter' && doLogin()} placeholder="كلمة السر" type="password" dir="ltr"
              className="w-full font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy text-left" />
            <button onClick={doLogin} disabled={busy} className="w-full flex items-center justify-center gap-2 font-black text-sm bg-navy text-white rounded-xl py-3 active:scale-95 transition disabled:opacity-50">
              <LogIn className="w-4 h-4" /> دخول
            </button>
            {authErr && <p className="text-[12px] font-bold text-red-500">{authErr}</p>}
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><Check className="w-5 h-5" /></span>
            <div className="flex-1">
              <div className="font-black text-navy text-sm">{session.role === 'admin' ? 'أدمن' : 'مدرس'}</div>
              <div className="text-[11px] font-bold text-slate-400" dir="ltr">{session.email}</div>
            </div>
            <button onClick={() => { signOut(); setSessionSt(null) }} className="flex items-center gap-1.5 font-black text-xs bg-red-50 text-red-500 rounded-xl px-3.5 py-2.5">
              <LogOut className="w-3.5 h-3.5" /> خروج
            </button>
          </div>
        )}
      </motion.div>

      <AnimatePresence>{session?.role === 'admin' && <AdminPanel session={session} />}</AnimatePresence>
    </div>
  )
}
