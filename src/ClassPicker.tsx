import { classNum } from './data'

export interface PickClass { id: string; grade: number; section: number; name?: string }

const GRADE_LABEL: Record<number, string> = { 1: 'الأول الثانوي', 2: 'الثاني الثانوي' }

// اختيار الفصل بأزرار (مش قائمة منسدلة) — مجمع بالصف
export function ClassPicker({ classes, value, onChange, counts }: {
  classes: PickClass[]
  value: string
  onChange: (id: string) => void
  counts?: Record<string, number>
}) {
  const grades = [...new Set(classes.map(c => c.grade))].sort()
  return (
    <div className="space-y-2" role="radiogroup" aria-label="اختر الفصل">
      {grades.map(g => (
        <div key={g}>
          <div className="text-[11px] font-black text-slate-400 mb-1">{GRADE_LABEL[g] || (g === 0 ? 'تجريبي' : `الصف ${g}`)}</div>
          <div className="grid grid-cols-5 gap-1.5">
            {classes.filter(c => c.grade === g).map(c => {
              const on = c.id === value
              return (
                <button key={c.id} role="radio" aria-checked={on} onClick={() => onChange(c.id)}
                  className={`rounded-xl border-2 py-2 px-0.5 flex flex-col items-center gap-0.5 transition-colors active:scale-95 ${c.grade === 0 ? 'col-span-5' : ''} ${on ? 'bg-navy text-white border-navy shadow' : 'bg-white text-navy border-slate-200 hover:border-navy/40'}`}>
                  <span className="text-[15px] font-black leading-5">{c.grade === 0 ? (c.name || 'تجريبي') : classNum(c.grade, c.section)}</span>
                  {counts && counts[c.id] != null && (
                    <span className={`text-[9px] font-bold leading-3 ${on ? 'text-blue-200' : 'text-slate-400'}`}>{counts[c.id]} طالب</span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
