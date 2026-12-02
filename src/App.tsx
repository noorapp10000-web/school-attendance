import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Intro from './Intro'
import Dashboard from './Dashboard'
import Classes from './Classes'
import Scan from './Scan'
import Reports from './Reports'

type Page = 'dashboard' | 'classes' | 'scan' | 'reports'
const TABS: { id: Page; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: '📊' },
  { id: 'classes', label: 'الفصول', icon: '🏫' },
  { id: 'scan', label: 'تصوير الكشف', icon: '📸' },
  { id: 'reports', label: 'التقارير', icon: '📈' },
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
        <div className="max-w-5xl mx-auto flex items-center gap-3 px-4 py-3">
          <img src="/school-attendance/logo.png" alt="شعار المدرسة" className="w-11 h-11 object-contain drop-shadow" />
          <div>
            <h1 className="text-white font-black text-base md:text-lg leading-tight">بوابة الحضور والغياب</h1>
            <p className="text-[11px] font-bold text-blue-200/80">مدرسة علي سليمان الثانوية بنين — إدارة جنوب التعليمية</p>
          </div>
        </div>
        {/* desktop tabs */}
        <nav className="hidden md:block border-t border-white/10">
          <div className="max-w-5xl mx-auto flex">
            {TABS.map(t => (
              <button key={t.id} onClick={() => setPage(t.id)} className={`relative flex-1 py-3 text-sm font-black transition-colors ${page === t.id ? 'text-gold' : 'text-blue-200/70 hover:text-white'}`}>
                {t.icon} {t.label}
                {page === t.id && (
                  <motion.span layoutId="tab-underline" className="absolute bottom-0 right-4 left-4 h-[3px] rounded-full bg-gold" />
                )}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-3 md:px-4 py-4 pb-24 md:pb-8">
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
            {page === 'dashboard' && <Dashboard />}
            {page === 'classes' && <Classes />}
            {page === 'scan' && <Scan />}
            {page === 'reports' && <Reports />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="text-center py-6 px-4" style={{ background: 'linear-gradient(135deg,#0f2247,#0a1834)' }}>
        <img src="/school-attendance/logo.png" alt="" className="w-12 h-12 object-contain mx-auto mb-2" />
        <div className="text-blue-200/80 text-xs font-bold">مدرسة علي سليمان الثانوية بنين</div>
        <div className="text-white font-black text-sm mt-2">تم الإنشاء بواسطة الطلاب</div>
        <div className="flex justify-center gap-8 mt-1.5">
          <span className="gold-text font-black text-lg">سيف كامل</span>
          <span className="gold-text font-black text-lg">عبد الله عبد العزيز</span>
        </div>
        <div className="text-[10px] text-blue-200/40 font-bold mt-3">نسخة تجريبية — البيانات المعروضة أسماء عشوائية لأغراض التجربة</div>
      </footer>

      {/* mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy-deep/95 backdrop-blur border-t border-white/10" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="flex">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setPage(t.id)} className={`flex-1 py-2 flex flex-col items-center gap-0.5 transition-colors ${page === t.id ? 'text-gold' : 'text-blue-200/60'}`}>
              <span className="text-lg">{t.icon}</span>
              <span className="text-[10px] font-black">{t.label}</span>
              {page === t.id && <motion.span layoutId="mnav-dot" className="w-1 h-1 rounded-full bg-gold" />}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
