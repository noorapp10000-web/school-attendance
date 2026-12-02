// Data model: classes, random placeholder students, attendance records in localStorage

export type Mark = 'p' | 'a' | 'e' | 's' | 'x' // حاضر / غائب / إذن / تزويغ / لم يسجل
export interface ClassDef { id: string; name: string; size: number; grade: number; section: number }

export const PERIODS = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة']
export const NP = 7

// الصف الأول الثانوي ١/١ إلى ١/٥ — الصف الثاني الثانوي ٢/١ إلى ٢/٥
const SIZES = [34, 29, 38, 26, 41, 31, 24, 36, 28, 33]
const AR = ['١', '٢', '٣', '٤', '٥']
// \u2066..\u2069: عزل LTR عشان رقم الفصل يظهر صف/فصل (١/٢) مش مقلوب في النص العربي
const LRI = '\u2066', PDI = '\u2069'
export const classNum = (grade: number, section: number) => `${LRI}${AR[grade - 1]}/${AR[section - 1]}${PDI}`
export const CLASSES: ClassDef[] = [1, 2].flatMap(grade =>
  AR.map((_sec, i) => ({
    id: `${grade}-${i + 1}`,
    grade,
    section: i + 1,
    name: `${grade === 1 ? 'الأول' : 'الثاني'} الثانوي: ${classNum(grade, i + 1)}`,
    size: SIZES[(grade - 1) * 5 + i],
  }))
)

const FIRST = ['أحمد','إبراهيم','إسلام','أمير','أيمن','باسم','بلال','جاد','حمزة','حسن','حسين','خالد','كريم','مالك','محمد','محمود','مصطفى','نادر','هشام','وليد','يحيى','ياسين','يوسف','آدم','عبد الرحمن','عمر','فارس','كمال','طه','سيف','شريف','زياد','رامي','سامر','عاصم','تامر']
const MID = ['محمد','أحمد','محمود','إبراهيم','عبد الله','مصطفى','حسن','علي','سيد','كامل','عبد العزيز','سامي','فؤاد','نبيل','رجب','صابر','عادل','فتحي','شعبان','رمضان','جمال','حمدي','صلاح','إسماعيل','طارق']
const FAMILY = ['الشريف','النجار','العمدة','أبو زيد','السيد','عطية','الغندور','المرسي','شلبي','العدوي','الجندي','سلامة','أبو العلا','الدسوقي','الطحان','البلتاجي','عاشور','الفقي','الزيات','الحديدي','سرور','العشري','بدوي','قنديل','المصري','شاهين','أبو شنب','الزلاط','عويضة','حمادة','غريب','منصور']

// seeded RNG so every device sees the same placeholder roster
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface DB {
  classes: Record<string, string[]>
  records: Record<string, Record<string, Mark[][]>> // date -> classId -> rows
}

const LS_KEY = 'attendance-portal-v4'

function freshDB(): DB {
  const db: DB = { classes: {}, records: {} }
  CLASSES.forEach((c, ci) => {
    const rnd = mulberry32(1000 + ci * 77)
    const pick = <T,>(a: T[]): T => a[Math.floor(rnd() * a.length)]
    const names = new Set<string>()
    while (names.size < c.size) names.add(`${pick(FIRST)} ${pick(MID)} ${pick(FAMILY)}`)
    db.classes[c.id] = [...names].sort((a, b) => a.localeCompare(b, 'ar'))
  })
  return db
}

function seedDemo(db: DB) {
  const rnd = mulberry32(42)
  for (let back = 5; back >= 0; back--) {
    const d = new Date(); d.setDate(d.getDate() - back)
    const ds = dateStr(d)
    db.records[ds] = {}
    for (const c of CLASSES) {
      db.records[ds][c.id] = db.classes[c.id].map(() => {
        const roll = rnd()
        if (roll < 0.82) { // حاضر طوال اليوم (أو زوغ حصة وحدة نادرًا)
          const row: Mark[] = Array(NP).fill('p')
          if (rnd() < 0.06) row[2 + Math.floor(rnd() * 5)] = 's'
          return row
        }
        if (roll < 0.9) return Array(NP).fill('a') // غائب اليوم كله
        if (roll < 0.95) { // إذن من حصة معينة وباقي اليوم إذن (زي القاعدة)
          const from = 1 + Math.floor(rnd() * 5)
          return Array.from({ length: NP }, (_, q): Mark => q < from ? 'p' : 'e')
        }
        return Array(NP).fill('x') // لسه ما اتسجلش
      })
    }
  }
}

let cache: DB | null = null
export function getDB(): DB {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && CLASSES.every(c => Array.isArray(parsed.classes?.[c.id]))) { cache = parsed; return cache! }
    }
  } catch { /* ignore */ }
  cache = freshDB()
  seedDemo(cache)
  saveDB()
  return cache
}
export function saveDB() {
  if (cache) localStorage.setItem(LS_KEY, JSON.stringify(cache))
}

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
