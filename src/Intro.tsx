import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Intro({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3200)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden cursor-pointer"
      style={{ background: 'radial-gradient(120% 120% at 50% 20%, #1c3a70 0%, #0f2247 45%, #070f24 100%)' }}
      onClick={onDone}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.5 }}
    >
      {/* gold rays */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute top-1/2 left-1/2 w-[2px] h-[55vmax] origin-top"
          style={{ rotate: i * 30, background: 'linear-gradient(to bottom, transparent, rgba(212,175,55,.14), transparent)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.35] }}
          transition={{ delay: 0.4 + i * 0.05, duration: 1.6 }}
        />
      ))}
      {/* glow ring */}
      <motion.div
        className="absolute rounded-full border-2 border-gold/60"
        initial={{ width: 60, height: 60, opacity: 0 }}
        animate={{ width: ['60px', '300px'], height: ['60px', '300px'], opacity: [0.9, 0] }}
        transition={{ delay: 0.55, duration: 1.4, ease: 'easeOut' }}
      />
      {/* logo */}
      <motion.div
        className="relative"
        initial={{ scale: 0, rotate: -30, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.25 }}
      >
        <div className="absolute -inset-8 rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,55,.35), transparent 70%)' }} />
        <img src="/school-attendance/logo.png" alt="شعار المدرسة" className="relative w-36 h-36 md:w-44 md:h-44 object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,.5)] animate-float-slow" />
      </motion.div>
      {/* school name */}
      <motion.h1
        className="mt-8 text-2xl md:text-4xl font-black text-white text-center px-6"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        مدرسة علي سليمان الثانوية بنين
      </motion.h1>
      <motion.p
        className="mt-2 text-lg md:text-xl font-bold gold-text"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.05, duration: 0.6 }}
      >
        بوابة الحضور والغياب
      </motion.p>
      <motion.div
        className="mt-10 h-[3px] w-40 rounded-full overflow-hidden bg-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #d4af37, #f3d97e)' }}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ delay: 1.25, duration: 1.6, ease: 'easeInOut' }}
        />
      </motion.div>
      <motion.span
        className="absolute bottom-6 text-white/50 text-xs font-bold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        اضغط في أي مكان للدخول
      </motion.span>
    </motion.div>
  )
}
