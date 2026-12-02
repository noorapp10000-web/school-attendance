import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { KeyRound, LogIn, ShieldCheck, GraduationCap, RefreshCw, Hash, Lock, AlertTriangle } from 'lucide-react'
import { login, type Session } from './supabase'

// صفحة الدخول الوحيدة: أول حاجة بتظهر لما الموقع يتفتح. مفيش إنشاء حساب من هنا خالص.
export default function Login({ onLoggedIn, initialNote }: { onLoggedIn: (s: Session) => void; initialNote?: string }) {
  const [role, setRole] = useState<'student' | 'admin'>('student')
  const [code, setCode] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState(initialNote || '')
  const [busy, setBusy] = useState(false)
  const [badShake, setBadShake] = useState(0)

  const doLogin = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!code.trim() || !pw) { setErr('اكتب الكود وكلمة السر.'); setBadShake(n => n + 1); return }
    setBusy(true); setErr('')
    try {
      onLoggedIn(await login(code, pw))
    } catch (e) {
      setErr((e as Error).message)
      setBadShake(n => n + 1)
      setBusy(false)
    }
  }

  return (
    <div className="min-h-[100dvh] relative overflow-hidden hero-navy flex flex-col">
      {/* فن هندسي إسلامي خفيف + توهجات ذهبية */}
      <div className="absolute inset-0 arabesque opacity-70 pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,175,55,.16), transparent 65%)' }} />
      <div className="absolute -bottom-40 -right-32 w-[28rem] h-[28rem] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(59,110,200,.18), transparent 65%)' }} />

      <div className="relative flex-1 flex flex-col items-center justify-center px-5 py-10 w-full max-w-sm mx-auto">
        {/* الشعار */}
        <motion.div initial={{ scale: 0.5, opacity: 0, y: -20 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 130, damping: 15 }} className="relative mb-5">
          <div className="absolute -inset-6 rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,55,.35), transparent 70%)' }} />
          <div className="relative w-28 h-28 rounded-full p-1.5 glass shadow-[0_20px_50px_-15px_rgba(0,0,0,.6)]">
            <img src="/school-attendance/logo.png" alt="شعار المدرسة" className="w-full h-full object-contain animate-float-slow drop-shadow-[0_8px_20px_rgba(0,0,0,.45)]" />
          </div>
        </motion.div>

        <motion.h1 initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .1 }}
          className="text-[26px] leading-9 font-black text-white text-center">
          بوابة <span className="gold-text">الحضور والغياب</span>
        </motion.h1>
        <motion.p initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .18 }}
          className="mt-1.5 text-[13px] font-bold text-blue-200/80 text-center">
          مدرسة علي سليمان الثانوية بنين
        </motion.p>

        {/* كارت الدخول الزجاجي */}
        <motion.div key={badShake} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .26 }}
          className={`glass rounded-3xl p-5 w-full mt-7 shadow-[0_30px_60px_-20px_rgba(0,0,0,.55)] ${badShake ? 'shake' : ''}`}>
          {/* نوع الدخول */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl mb-4" style={{ background: 'rgba(7,15,36,.45)' }}>
            {([['student', 'طالب / ولي أمر', GraduationCap], ['admin', 'أدمن / مشرف', ShieldCheck]] as const).map(([r, label, Icon]) => (
              <button key={r} type="button" onClick={() => { setRole(r); setErr('') }}
                className={`relative flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[13px] font-black transition-colors ${role === r ? 'text-navy-deep' : 'text-blue-200/60'}`}>
                {role === r && <motion.span layoutId="login-role" className="absolute inset-0 rounded-xl" style={{ background: 'linear-gradient(135deg,#f3d97e,#d4af37)' }} />}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={doLogin} className="space-y-3" autoComplete="on">
            <label className="block relative">
              <Hash className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-blue-200/50 pointer-events-none" />
              <input value={code} onChange={e => setCode(e.target.value)} placeholder="الكود" inputMode="numeric"
                name="username" autoComplete="username" dir="ltr"
                className="w-full font-black text-[15px] tracking-[.2em] text-left text-white placeholder:text-blue-200/40 placeholder:font-bold placeholder:tracking-normal rounded-2xl py-3 pr-10 pl-4 outline-none border-2 transition-colors"
                style={{ background: 'rgba(7,15,36,.45)', borderColor: 'rgba(255,255,255,.12)' }}
                onFocus={e => (e.target.style.borderColor = '#d4af37')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,.12)')} />
            </label>
            <label className="block relative">
              <Lock className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-blue-200/50 pointer-events-none" />
              <input value={pw} onChange={e => setPw(e.target.value)} placeholder="كلمة السر" type="password"
                name="password" autoComplete="current-password" dir="ltr"
                className="w-full font-black text-[15px] tracking-[.2em] text-left text-white placeholder:text-blue-200/40 placeholder:font-bold placeholder:tracking-normal rounded-2xl py-3 pr-10 pl-4 outline-none border-2 transition-colors"
                style={{ background: 'rgba(7,15,36,.45)', borderColor: 'rgba(255,255,255,.12)' }}
                onFocus={e => (e.target.style.borderColor = '#d4af37')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,.12)')} />
            </label>
            <button type="submit" disabled={busy} className="btn-gold w-full !py-3.5 !text-[15px] !rounded-2xl">
              {busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
              {busy ? 'بنراجع البيانات...' : 'دخول'}
            </button>
          </form>

          <AnimatePresence>
            {err && (
              <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="mt-3 text-[12px] font-black text-amber-300 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> {err}
              </motion.p>
            )}
          </AnimatePresence>

          <p className="text-[10px] font-bold text-blue-200/50 mt-4 flex items-center gap-1.5 leading-5">
            <KeyRound className="w-3 h-3 shrink-0" />
            الجلسة بتفضل شغالة ٤ أيام على الجهاز ده. بيانات الدخول بتتسلم من إدارة المدرسة — مفيش إنشاء حساب من الموقع.
          </p>
        </motion.div>
      </div>

      <div className="relative text-center pb-6">
        <div className="w-10 h-[2px] mx-auto mb-2 rounded-full" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
        <p className="text-[10px] font-bold text-blue-200/40">إدارة جنوب التعليمية — محافظة بورسعيد</p>
      </div>
    </div>
  )
}
