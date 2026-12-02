import { useState } from 'react'
import { motion } from 'framer-motion'
import { KeyRound, LogIn, ShieldCheck, GraduationCap, RefreshCw } from 'lucide-react'
import { login, type Session } from './supabase'

type Entry = 'choose' | 'form'

// صفحة الدخول الوحيدة: كود + كلمة سر للطالب/ولي الأمر والأدمن. مفيش إنشاء حساب من هنا خالص.
export default function Login({ onLoggedIn }: { onLoggedIn: (s: Session) => void }) {
  const [entry, setEntry] = useState<Entry>('choose')
  const [role, setRole] = useState<'student' | 'admin'>('student')
  const [code, setCode] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const open = (r: 'student' | 'admin') => { setRole(r); setEntry('form'); setErr('') }

  const doLogin = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!code.trim() || !pw) { setErr('اكتب الكود وكلمة السر.'); return }
    setBusy(true); setErr('')
    try {
      onLoggedIn(await login(code, pw))
    } catch (e) {
      setErr((e as Error).message)
      setBusy(false)
    }
  }

  return (
    <div className="max-w-md mx-auto space-y-4 pt-2">
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="grid grid-cols-1 gap-3">
        <button onClick={() => open('student')}
          className={`bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border-2 p-5 flex items-center gap-3 text-right transition active:scale-[.98] ${entry === 'form' && role === 'student' ? 'border-gold' : 'border-slate-100 hover:border-gold/50'}`}>
          <span className="w-12 h-12 rounded-2xl bg-gold/15 text-gold-deep flex items-center justify-center shrink-0"><GraduationCap className="w-6 h-6" /></span>
          <span>
            <span className="block font-black text-navy">دخول كطالب / ولي أمر</span>
            <span className="block text-[11px] font-bold text-slate-400 mt-0.5">بكود الطالب وكلمة السر — تشوف حضوره ونسبه بس</span>
          </span>
        </button>
        <button onClick={() => open('admin')}
          className={`bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border-2 p-5 flex items-center gap-3 text-right transition active:scale-[.98] ${entry === 'form' && role === 'admin' ? 'border-navy' : 'border-slate-100 hover:border-navy/40'}`}>
          <span className="w-12 h-12 rounded-2xl bg-navy/5 text-navy flex items-center justify-center shrink-0"><ShieldCheck className="w-6 h-6" /></span>
          <span>
            <span className="block font-black text-navy">دخول الأدمن / المشرفين</span>
            <span className="block text-[11px] font-bold text-slate-400 mt-0.5">بالكود وكلمة السر — الأدمن يشوف كل حاجة</span>
          </span>
        </button>
      </motion.div>

      {entry === 'form' && (
        <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
          <div className="flex items-center mb-3">
            <h2 className="font-black text-navy flex items-center gap-2 flex-1">
              <span className="w-1.5 h-5 rounded bg-gold inline-block" />
              {role === 'student' ? 'الطالب / ولي الأمر' : 'الأدمن / المشرفين'}
            </h2>
            <button onClick={() => setEntry('choose')} className="text-[11px] font-black text-slate-400 bg-slate-100 rounded-lg px-2.5 py-1.5">تغيير نوع الدخول</button>
          </div>
          <form onSubmit={doLogin} className="space-y-2.5" autoComplete="on">
            <input value={code} onChange={e => setCode(e.target.value)} placeholder="الكود" inputMode="numeric"
              name="username" autoComplete="username" autoFocus dir="ltr"
              className="w-full font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy tracking-widest text-left" />
            <input value={pw} onChange={e => setPw(e.target.value)} placeholder="كلمة السر" type="password"
              name="password" autoComplete="current-password" dir="ltr"
              className="w-full font-bold text-sm border-2 border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-navy text-left" />
            <button type="submit" disabled={busy}
              className="w-full flex items-center justify-center gap-2 font-black text-sm bg-navy text-white rounded-xl py-3 active:scale-95 transition disabled:opacity-50">
              {busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />} دخول
            </button>
          </form>
          {err && <p className="text-[12px] font-bold text-red-500 mt-2">{err}</p>}
          <p className="text-[10px] font-bold text-slate-300 mt-3 flex items-center gap-1">
            <KeyRound className="w-3 h-3" /> الجلسة بتفضل شغالة ٤ أيام على الجهاز ده — المتصفح ممكن يعرض يحفظ بيانات الدخول.
          </p>
        </motion.div>
      )}
    </div>
  )
}
