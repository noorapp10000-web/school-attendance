import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, DoorOpen, UserX, Minus } from 'lucide-react'
import type { Mark } from './data'
import { MARK_NAME } from './data'

const styles: Record<Mark, string> = {
  p: 'bg-emerald-50 text-emerald-600 border-emerald-300',
  a: 'bg-red-50 text-red-500 border-red-300',
  e: 'bg-amber-50 text-amber-600 border-amber-300',
  s: 'bg-violet-50 text-violet-600 border-violet-300',
  x: 'bg-slate-50 text-slate-400 border-slate-200',
}

function Glyph({ mark }: { mark: Mark }) {
  const cls = 'w-[65%] h-[65%]'
  if (mark === 'p') return <Check className={cls} strokeWidth={3.2} />
  if (mark === 'a') return <X className={cls} strokeWidth={3.2} />
  if (mark === 'e') return <DoorOpen className={cls} strokeWidth={2.6} />
  if (mark === 's') return <UserX className={cls} strokeWidth={2.6} />
  return <Minus className={cls} strokeWidth={2.6} />
}

export function MarkButton({ mark, review, onClick, small, big }: { mark: Mark; review?: boolean; onClick: () => void; small?: boolean; big?: boolean }) {
  const size = big ? 'w-12 h-12 rounded-2xl' : small ? 'w-9 h-9 rounded-xl' : 'w-10 h-10 rounded-xl'
  return (
    <motion.button
      whileTap={{ scale: 0.82 }}
      onClick={onClick}
      aria-label={`الحالة: ${MARK_NAME[mark]} — اضغط للتغيير`}
      className={`${size} border-2 font-black transition-colors inline-flex items-center justify-center ${styles[mark]} ${review ? 'mark-review' : ''}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mark}
          initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0.4, opacity: 0, rotate: 30 }}
          transition={{ duration: 0.14 }}
          className="inline-flex items-center justify-center w-full h-full"
        >
          <Glyph mark={mark} />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}
