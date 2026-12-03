// Supabase client (REST RPC only, no SDK) — project: qmleiahzxkjedbnyaxmi
// كل البيانات وراء دوال security-definer بتتحقق من جلسة برمز (token) — المفتاح العام لا يقرأ أي جدول.
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Mark } from './data'

export const SUPA_URL = 'https://qmleiahzxkjedbnyaxmi.supabase.co'
// publishable anon key — public by design; every table is locked behind session-checked RPCs
export const ANON_KEY = 'sb_publishable_fTLYtsPdHS5EO9QQHFHD3w_s312nnMZ'

export interface Session {
  token: string
  user_type: 'admin' | 'student'
  name: string
  code: string
  class_id?: string
  class_name?: string
  expires_at: string
}

const LS_SESSION = 'attendance-session-v5'

export function getSession(): Session | null {
  try {
    const raw = localStorage.getItem(LS_SESSION)
    if (!raw) return null
    const s = JSON.parse(raw)
    if (!s || !s.token) return null
    if (s.expires_at && new Date(s.expires_at).getTime() < Date.now()) { setSession(null); return null }
    return s
  } catch { return null }
}
export function setSession(s: Session | null) {
  if (s) localStorage.setItem(LS_SESSION, JSON.stringify(s))
  else localStorage.removeItem(LS_SESSION)
}

export class SessionExpired extends Error { constructor() { super('invalid_session') } }

async function rpc<T = any>(fn: string, args: Record<string, any>): Promise<T> {
  const r = await fetch(`${SUPA_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  })
  if (!r.ok) {
    const t = await r.text().catch(() => '')
    if (t.includes('invalid_session') || t.includes('not_admin') || t.includes('not_student')) throw new SessionExpired()
    throw new Error(t.slice(0, 160) || `HTTP ${r.status}`)
  }
  const txt = await r.text()
  return (txt ? JSON.parse(txt) : null) as T
}

// ---------- auth ----------
export async function login(code: string, password: string): Promise<Session> {
  const res = await rpc('api_login', { p_code: code.trim(), p_password: password, p_ua: navigator.userAgent.slice(0, 200) })
  if (!res?.ok) {
    if (res?.error === 'locked') throw new Error('محاولات كتير غلط. استنى ١٠ دقايق وجرب تاني.')
    throw new Error('الكود أو كلمة السر غلط.')
  }
  const s: Session = {
    token: res.token, user_type: res.user_type, name: res.name, code: res.code,
    class_id: res.class_id, class_name: res.class_name, expires_at: res.expires_at,
  }
  setSession(s)
  return s
}

export async function validate(): Promise<Session | null> {
  const s = getSession()
  if (!s) return null
  try {
    const res = await rpc('api_validate', { p_token: s.token })
    if (!res?.ok) { setSession(null); return null }
    const next: Session = { ...s, name: res.name, code: res.code, class_id: res.class_id, class_name: res.class_name, expires_at: res.expires_at }
    setSession(next)
    return next
  } catch (e) {
    if (e instanceof SessionExpired) { setSession(null); return null }
    return s // مشكلة شبكة: كمّل بالجلسة المحلية مؤقتًا
  }
}

export async function logout(): Promise<void> {
  const s = getSession()
  if (s) await rpc('api_logout', { p_token: s.token }).catch(() => {})
  setSession(null)
}

export interface SessionInfo { token: string; current: boolean; created_at: string; last_seen_at: string; expires_at: string; user_agent: string | null }
export async function listSessions(): Promise<SessionInfo[]> {
  const s = getSession()!
  const res = await rpc('api_sessions', { p_token: s.token })
  return res?.sessions || []
}
export async function logoutOthers(): Promise<void> {
  const s = getSession()!
  await rpc('api_logout_others', { p_token: s.token })
}

// ---------- student ----------
export interface StudentInfo {
  name: string
  code: string
  class_id: string
  class_name: string
  attendance: { day: string; period: number; status: Mark }[]
  summary: { absent_days: number; excused: number; skipping: number; present: number }
}
export async function studentPortal(): Promise<StudentInfo> {
  const s = getSession()!
  return rpc('api_student_portal', { p_token: s.token })
}

// ---------- admin ----------
export interface DbClass { id: string; name: string; grade: number; section: number; student_count: number }
export interface DayStudent { id: string; name: string; code: string; row_no: number | null; marks: Record<string, Mark> }
export interface ReportRow { id: string; name: string; code: string; absent_days: number; excused: number; skipping: number; present: number }
export interface ManagedStudent { id: string; name: string; code: string; row_no: number | null; has_credentials: boolean; credentials_issued_at: string | null }
export interface IssuedCredential { student_id: string; name: string; code: string; password: string }
export interface AdminRow { id: string; name: string; code: string; created_at: string }

const tok = () => getSession()!.token

export async function adminHome(day: string): Promise<{ total_students: number; present: number; absent: number; excused: number; skipping: number }> {
  return rpc('api_admin_home', { p_token: tok(), p_date: day })
}
export async function adminClasses(): Promise<DbClass[]> {
  const res = await rpc('api_admin_classes', { p_token: tok() })
  return res?.classes || []
}
export async function adminClassDay(classId: string, day: string): Promise<{ class: { id: string; name: string }; students: DayStudent[] }> {
  return rpc('api_admin_class_day', { p_token: tok(), p_class_id: classId, p_date: day })
}
export async function adminSaveMarks(marks: { student_id: string; day: string; period: number; status: Mark }[]): Promise<number> {
  const res = await rpc('api_admin_save_marks', { p_token: tok(), p_marks: marks })
  return res?.saved ?? 0
}
export async function adminReports(classId: string): Promise<ReportRow[]> {
  const res = await rpc('api_admin_reports', { p_token: tok(), p_class_id: classId })
  return res?.students || []
}
export async function adminListStudents(classId: string): Promise<ManagedStudent[]> {
  const res = await rpc('api_admin_list_students', { p_token: tok(), p_class_id: classId })
  return res?.students || []
}
export async function adminAddStudent(classId: string, name: string): Promise<{ student_id: string; code: string; password: string }> {
  return rpc('api_admin_add_student', { p_token: tok(), p_class_id: classId, p_name: name })
}
export async function adminIssueCredentials(classId: string, regenerate = false): Promise<IssuedCredential[]> {
  const res = await rpc('api_admin_issue_credentials', { p_token: tok(), p_class_id: classId, p_regenerate: regenerate })
  return res?.issued || []
}
export async function adminResetStudentPassword(studentId: string): Promise<{ code: string; password: string }> {
  return rpc('api_admin_reset_student_password', { p_token: tok(), p_student_id: studentId })
}
export async function adminDeleteStudent(studentId: string): Promise<void> {
  await rpc('api_admin_delete_student', { p_token: tok(), p_student_id: studentId })
}
export async function adminCreateAdmin(name: string): Promise<{ admin_id: string; code: string; password: string }> {
  return rpc('api_admin_create_admin', { p_token: tok(), p_name: name })
}
export async function adminListAdmins(): Promise<{ me: string; admins: AdminRow[] }> {
  return rpc('api_admin_list_admins', { p_token: tok() })
}
export async function adminDeleteAdmin(adminId: string): Promise<void> {
  await rpc('api_admin_delete_admin', { p_token: tok(), p_admin_id: adminId })
}
export async function adminExport(): Promise<string> {
  const res = await rpc('api_admin_export', { p_token: tok() })
  return JSON.stringify(res, null, 2)
}
