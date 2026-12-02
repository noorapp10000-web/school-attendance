import { motion } from 'framer-motion'

const styles: Record<string, string> = {
  p: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  a: 'bg-red-50 text-red-500 border-red-200',
  e: 'bg-amber-50 text-amber-600 border-amber-200',
  x: 'bg-slate-100 text-slate-400 border-slate-200',
}

export function MarkButton({ mark, review, onClick, small }: { mark: string; review?: boolean; onClick: () => void; small?: boolean }) {
  const label = { p: '✓', a: 'غ', e: 'إذن', x: '—' }[mark] || '—'
  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      onClick={onClick}
      className={`${small ? 'w-8 h-8 text-xs' : 'w-9 h-9 text-sm'} rounded-lg border-2 font-black transition-colors ${styles[mark]} ${review ? 'mark-review' : ''}`}
    >
      {label}
    </motion.button>
  )
}
