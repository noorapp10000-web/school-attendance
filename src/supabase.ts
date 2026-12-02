// Supabase client (REST, no SDK) — project: qmleiahzxkjedbnyaxmi
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Mark } from './data'

export const SUPA_URL = 'https://qmleiahzxkjedbnyaxmi.supabase.co'
// publishable anon key — public by design; RLS guards the data
export const ANON_KEY = 'sb_publishable_fTLYtsPdHS5EO9QQHFHD3w_s312nnMZ'

export interface StaffSession {
  token: string
  role: 'admin' | 'teacher'
  classId: string | null
  email: string
  userId: string
}

const LS_SESSION = 'attendance-staff-session'

export function getSession(): StaffSession | null {
  try {
    const raw = localStorage.getItem(LS_SESSION)
    if (!raw) return null
    const s = JSON.parse(raw)
    return s && s.token ? s : null
  } catch { return null }
}
export function setSession(s: StaffSession | null) {
  if (s) localStorage.setItem(LS_SESSION, JSON.stringify(s))
  else localStorage.removeItem(LS_SESSION)
}

async function req(path: string, opts: RequestInit = {}, token?: string): Promise<any> {
  const r = await fetch(`${SUPA_URL}${path}`, {
    ...opts,
    headers: {
      apikey: ANON_KEY,
      Authorization: `Bearer ${token || ANON_KEY}`,
      'Content-Type': 'application/json',
      ...(opts.headers || {}),
    },
  })
  if (!r.ok) {
    const t = await r.text().catch(() => '')
    throw new Error(`${r.status}: ${t.slice(0, 160)}`)
  }
  const txt = await r.text()
  return txt ? JSON.parse(txt) : null
}

// ---------- student / parent ----------
export interface StudentInfo {
  name: string
  class: string
  attendance: { day: string; period: number; status: Mark }[]
  summary: { absent_days: number; excused: number; skipping: number; present: number }
}
export async function fetchStudentByCode(code: string): Promise<StudentInfo | null> {
  return req('/rest/v1/rpc/get_student_by_code', { method: 'POST', body: JSON.stringify({ p_code: code.trim() }) })
}

// ---------- staff auth ----------
export async function signIn(email: string, password: string): Promise<StaffSession> {
  const r = await fetch(`${SUPA_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: ANON_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  if (!r.ok) throw new Error('بيانات الدخول غلط')
  const tok = await r.json()
  const staff = await req(`/rest/v1/staff?user_id=eq.${tok.user.id}&select=role,class_id`, {}, tok.access_token)
  if (!staff?.length) throw new Error('الحساب ده مش مسجل كمشرف')
  const s: StaffSession = {
    token: tok.access_token,
    role: staff[0].role,
    classId: staff[0].class_id,
    email: tok.user.email,
    userId: tok.user.id,
  }
  setSession(s)
  return s
}
export function signOut() { setSession(null) }

// ---------- staff data ----------
export interface DbClass { id: string; name: string; grade: number; section: number }
export interface DbStudent { id: string; class_id: string; full_name: string; code: string }

export async function listClasses(s: StaffSession): Promise<DbClass[]> {
  if (s.role === 'admin') return req('/rest/v1/classes?select=id,name,grade,section&order=grade,section', {}, s.token)
  return req(`/rest/v1/classes?id=eq.${s.classId}&select=id,name,grade,section`, {}, s.token)
}
export async function listStudents(s: StaffSession, classId: string): Promise<DbStudent[]> {
  return req(`/rest/v1/students?class_id=eq.${classId}&active=eq.true&select=id,class_id,full_name,code&order=full_name`, {}, s.token)
}
export async function fetchDay(s: StaffSession, classId: string, day: string): Promise<Record<string, Mark[]>> {
  const students = await listStudents(s, classId)
  const ids = students.map(x => x.id)
  if (!ids.length) return {}
  const rows = await req(`/rest/v1/attendance?day=eq.${day}&student_id=in.(${ids.join(',')})&select=student_id,period,status`, {}, s.token)
  const out: Record<string, Mark[]> = {}
  ids.forEach(id => { out[id] = Array(7).fill('x') })
  ;(rows || []).forEach((r: any) => { if (out[r.student_id]) out[r.student_id][r.period - 1] = r.status })
  return out
}
export async function saveDay(s: StaffSession, day: string, rowsByStudent: Record<string, Mark[]>): Promise<void> {
  const payload: any[] = []
  for (const [sid, marks] of Object.entries(rowsByStudent)) {
    marks.forEach((m, i) => {
      if (m !== 'x') payload.push({ student_id: sid, day, period: i + 1, status: m })
    })
  }
  // امسح تسجيلات اليوم للطلاب دول الأول عشان الخانات الفاضية تتشال
  const ids = Object.keys(rowsByStudent)
  if (ids.length) {
    await req(`/rest/v1/attendance?day=eq.${day}&student_id=in.(${ids.join(',')})`, { method: 'DELETE' }, s.token).catch(() => {})
  }
  if (payload.length) {
    await req('/rest/v1/attendance', { method: 'POST', body: JSON.stringify(payload), headers: { Prefer: 'return=minimal' } }, s.token)
  }
}
export async function fetchRange(s: StaffSession, classId: string, daysBack = 30): Promise<{ id: string; full_name: string; days: Record<string, Mark[]> }[]> {
  const students = await listStudents(s, classId)
  const since = new Date(); since.setDate(since.getDate() - daysBack)
  const ds = since.toISOString().slice(0, 10)
  const ids = students.map(x => x.id)
  if (!ids.length) return []
  const rows = await req(`/rest/v1/attendance?day=gte.${ds}&student_id=in.(${ids.join(',')})&select=student_id,day,period,status&limit=50000`, {}, s.token)
  const map: Record<string, Record<string, Mark[]>> = {}
  ids.forEach(id => { map[id] = {} })
  ;(rows || []).forEach((r: any) => {
    map[r.student_id] = map[r.student_id] || {}
    map[r.student_id][r.day] = map[r.student_id][r.day] || Array(7).fill('x')
    map[r.student_id][r.day][r.period - 1] = r.status
  })
  return students.map(st => ({ id: st.id, full_name: st.full_name, days: map[st.id] || {} }))
}
export async function addStudent(s: StaffSession, classId: string, fullName: string, code: string): Promise<void> {
  await req('/rest/v1/students', { method: 'POST', body: JSON.stringify({ class_id: classId, full_name: fullName, code }), headers: { Prefer: 'return=minimal' } }, s.token)
}
export async function exportAll(s: StaffSession): Promise<string> {
  const classes = await req('/rest/v1/classes?select=id,name', {}, s.token)
  const students = await req('/rest/v1/students?select=id,class_id,full_name,code,active&order=class_id,full_name&limit=10000', {}, s.token)
  const att = await req('/rest/v1/attendance?select=student_id,day,period,status&limit=500000', {}, s.token)
  return JSON.stringify({ exported_at: new Date().toISOString(), classes, students, attendance: att }, null, 2)
}
