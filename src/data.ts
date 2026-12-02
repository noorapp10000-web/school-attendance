// Shared model: marks, periods, class naming, dates. كل البيانات الحية في Supabase وراء جلسات.

export type Mark = 'p' | 'a' | 'e' | 's' | 'x' // حاضر / غائب / إذن / تزويغ / لم يسجل

export const PERIODS = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة']
export const NP = 7

// \u2066..\u2069: عزل LTR عشان رقم الفصل يظهر صف/فصل (١/٢) مش مقلوب في النص العربي
const LRI = '⁦', PDI = '⁩'
const AR = ['١', '٢', '٣', '٤', '٥']
export const classNum = (grade: number, section: number) => `${LRI}${AR[grade - 1]}/${AR[section - 1]}${PDI}`

export function dateStr(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const MARK_LABEL: Record<Mark, string> = { p: '✓', a: 'غ', e: 'إذن', s: 'ز', x: '—' }
export const MARK_NAME: Record<Mark, string> = { p: 'حاضر', a: 'غائب', e: 'إذن', s: 'تزويغ', x: 'لم يُسجَّل' }
export const MARK_CYCLE: Mark[] = ['p', 'a', 'e', 's', 'x']
export function nextMark(m: Mark): Mark {
  return MARK_CYCLE[(MARK_CYCLE.indexOf(m) + 1) % MARK_CYCLE.length]
}

// تظبيط خانة + قاعدة الإذن: لو الطالب خد إذن في حصة، باقي حصص اليوم إذن برضه
export function applyCycle(rows: Mark[][], i: number, p: number): Mark[][] {
  const next = rows.map(r => r.slice())
  const v = nextMark(next[i][p])
  next[i][p] = v
  if (v === 'e') for (let q = p + 1; q < NP; q++) next[i][q] = 'e'
  return next
}
