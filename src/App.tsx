import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, School, ScanLine, BarChart3, UserRound } from 'lucide-react'
import Intro from './Intro'
import Dashboard from './Dashboard'
import Classes from './Classes'
import Scan from './Scan'
import Reports from './Reports'
import Portal from './Portal'

type Page = 'dashboard' | 'classes' | 'scan' | 'reports' | 'portal'
const TABS: { id: Page; label: string; Icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'الرئيسية', Icon: LayoutDashboard },
  { id: 'classes', label: 'الفصول', Icon: School },
  { id: 'scan', label: 'تصوير', Icon: ScanLine },
  { id: 'reports', label: 'التقارير', Icon: BarChart3 },
  { id: 'portal', label: 'حسابي', Icon: UserRound },
]

export default function App() {
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem('intro-seen'))
  const [page, setPage] = useState<Page>('dashboard')

  const closeIntro = () => {
    sessionStorage.setItem('intro-seen', '1')
    setShowIntro(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <AnimatePresence>{showIntro && <Intro onDone={closeIntro} />}</AnimatePresence>

      <header className="sticky top-0 z-40 shadow-lg" style={{ background: 'linear-gradient(135deg,#16305e 0%,#0f2247 100%)' }}>
        <div className="max-w-5xl mx-auto flex items-center gap-3 px-4 py-2.5">
          <img src="/school-attendance/logo.png" alt="شعار المدرسة" className="w-11 h-11 object-contain drop-shadow" />
          <div>
            <h1 className="text-white font-black text-base md:text-lg leading-tight">بوابة الحضور والغياب</h1>
            <p className="text-[11px] font-bold text-blue-200/80">مدرسة علي سليمان الثانوية بنين — إدارة جنوب التعليمية</p>
          </div>
        </div>
        {/* desktop tabs */}
        <nav className="hidden md:block border-t border-white/10" aria-label="التنقل الرئيسي">
          <div className="max-w-5xl mx-auto flex">
            {TABS.map(({ id, label, Icon }) => (
              <button key={id} onClick={() => setPage(id)} aria-current={page === id ? 'page' : undefined}
                className={`relative flex-1 py-3 text-sm font-black transition-colors inline-flex items-center justify-center gap-2 ${page === id ? 'text-gold' : 'text-blue-200/70 hover:text-white'}`}>
                <Icon className="w-4 h-4" /> {label}
                {page === id && (
                  <motion.span layoutId="tab-underline" className="absolute bottom-0 right-4 left-4 h-[3px] rounded-full bg-gold" />
                )}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-3 md:px-4 py-4 pb-36 md:pb-8">
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
            {page === 'dashboard' && <Dashboard />}
            {page === 'classes' && <Classes />}
            {page === 'scan' && <Scan />}
            {page === 'reports' && <Reports />}
            {page === 'portal' && <Portal />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="text-center pt-8 px-4" style={{ background: 'linear-gradient(160deg,#0f2247,#0a1834)', paddingBottom: 'max(2.5rem, calc(env(safe-area-inset-bottom) + 7rem))' }}>
        <img src="/school-attendance/logo.png" alt="" className="w-14 h-14 object-contain mx-auto mb-2 drop-shadow-lg" />
        <div className="text-blue-200/80 text-xs font-bold">مدرسة علي سليمان الثانوية بنين</div>
        <div className="w-10 h-[2px] mx-auto my-3 rounded-full" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
        <div className="text-white/90 font-bold text-xs mb-1.5">تم الإنشاء بواسطة الطلاب</div>
        <div className="flex justify-center items-center gap-4">
          <span className="gold-text font-black text-lg">سيف كامل</span>
          <span className="w-[3px] h-[3px] rounded-full bg-gold/60" />
          <span className="gold-text font-black text-lg">عبد الله عبد العزيز</span>
        </div>
        <div className="text-[10px] text-blue-200/40 font-bold mt-4">نسخة تجريبية — البيانات المعروضة أسماء عشوائية لأغراض التجربة</div>
      </footer>

      {/* mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/10 shadow-[0_-6px_24px_rgba(7,15,36,.4)]"
        style={{ background: 'rgba(15,34,71,.97)', backdropFilter: 'blur(12px)', paddingBottom: 'env(safe-area-inset-bottom)' }}
        aria-label="التنقل الرئيسي">
        <div className="flex px-1 pt-1.5 pb-1">
          {TABS.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setPage(id)} aria-current={page === id ? 'page' : undefined}
              className={`flex-1 py-1.5 flex flex-col items-center gap-1 transition-colors ${page === id ? 'text-gold' : 'text-blue-200/50'}`}>
              <span className="relative px-4 py-1">
                {page === id && <motion.span layoutId="mnav-pill" className="absolute inset-0 rounded-full bg-gold/15" />}
                <Icon className="w-[22px] h-[22px] relative z-10" strokeWidth={page === id ? 2.4 : 1.8} />
              </span>
              <span className="text-[10px] font-black leading-none pb-0.5">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
