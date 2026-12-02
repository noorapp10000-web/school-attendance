// Data model: classes, random placeholder students, attendance records in localStorage

export type Mark = 'p' | 'a' | 'e' | 'x' // حاضر / غائب / إذن / لم يسجل
export interface ClassDef { id: string; name: string; size: number }

export const PERIODS = ['الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة']
export const NP = 7

export const CLASSES: ClassDef[] = [
  { id: '1a', name: 'الأول الثانوي — أ', size: 34 },
  { id: '1b', name: 'الأول الثانوي — ب', size: 29 },
  { id: '2a', name: 'الثاني الثانوي — أ', size: 41 },
  { id: '2b', name: 'الثاني الثانوي — ب', size: 26 },
  { id: '3a', name: 'الثالث الثانوي — أ', size: 37 },
  { id: '3b', name: 'الثالث الثانوي — ب', size: 22 },
]

const FIRST = ['أحمد','محمد','محمود','مصطفى','يوسف','عمر','كريم','ياسين','مالك','زياد','آدم','يحيى','حمزة','بلال','سيف','عبد الرحمن','إبراهيم','حسن','حسين','طه','إسلام','باسم','هشام','كمال','رامي','شريف','وليد','نادر','فارس','جاد']
const MID = ['محمد','أحمد','محمود','إبراهيم','عبد الله','مصطفى','حسن','علي','سيد','كامل','عبد العزيز','سامي','فؤاد','نبيل','رجب','صابر','عادل','فتحي','شعبان','رمضان']
const FAMILY = ['الشريف','النجار','العمدة','أبو زيد','السيد','عطية','الغندور','المرسي','شلبي','العدوي','البرنس','الجندي','سلامة','أبو العلا','الدسوقي','الطحان','البلتاجي','عاشور','الفقي','الزيات','الحديدي','سرور','العشري','بدوي','قنديل','المصري','شاهين','أبو شنب','الزلاط','عويضة']

const rnd = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)]
const makeName = () => `${rnd(FIRST)} ${rnd(MID)} ${rnd(MID)} ${rnd(FAMILY)}`

interface DB {
  classes: Record<string, string[]>
  records: Record<string, Record<string, Mark[][]>> // date -> classId -> rows
}

const LS_KEY = 'attendance-portal-v2'

function freshDB(): DB {
  const db: DB = { classes: {}, records: {} }
  const used = new Set<string>()
  for (const c of CLASSES) {
    const names: string[] = []
    while (names.length < c.size) {
      const n = makeName()
      if (!used.has(n)) { used.add(n); names.push(n) }
    }
    db.classes[c.id] = names
  }
  return db
}

function seedDemo(db: DB) {
  const pool: Mark[] = ['p','p','p','p','p','p','p','p','a','x','e']
  for (let back = 5; back >= 0; back--) {
    const d = new Date(); d.setDate(d.getDate() - back)
    const ds = dateStr(d)
    db.records[ds] = {}
    for (const c of CLASSES) {
      db.records[ds][c.id] = db.classes[c.id].map(() =>
        Array.from({ length: NP }, () => rnd(pool)))
    }
  }
}

let cache: DB | null = null
export function getDB(): DB {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (raw) { cache = JSON.parse(raw); return cache! }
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

export const MARK_LABEL: Record<Mark, string> = { p: '✓', a: 'غ', e: 'إذن', x: '—' }
export const MARK_CYCLE: Mark[] = ['p', 'a', 'e', 'x']
export function nextMark(m: Mark): Mark {
  return MARK_CYCLE[(MARK_CYCLE.indexOf(m) + 1) % MARK_CYCLE.length]
}
