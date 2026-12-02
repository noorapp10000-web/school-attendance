import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, ImageUp, FileText, Lightbulb, Smartphone, ScrollText, BadgeCheck } from 'lucide-react'
import { CLASSES, getDB, saveDB, dateStr, PERIODS, nextMark, type Mark } from './data'
import { MarkButton } from './MarkButton'
import { readSheet } from './ocr'
import { getSession, listClasses, listStudents, saveDay, type DbClass, type StaffSession } from './supabase'
import { ClassPicker } from './ClassPicker'

const GUIDES = [
  { Icon: FileText, t: 'حط الورقة كلها جوه إطار الـA4' },
  { Icon: Lightbulb, t: 'الإضاءة تكون كويسة ومن غير ظل على الورقة' },
  { Icon: Smartphone, t: 'امسك الموبايل مستوي فوق الورقة مش مايل' },
  { Icon: ScrollText, t: 'الورقة تكون مفردة ومش مجعدة' },
]

interface RosterEntry { id: string; name: string }
interface PickClassFull { id: string; grade: number; section: number; name: string }

export default function Scan() {
  const session = getSession()
  if (session) return <ScanDb session={session} />
  return <ScanDemo />
}

function ScanDemo() {
  const db = getDB()
  return (
    <ScanInner
      classes={CLASSES}
      counts={Object.fromEntries(CLASSES.map(c => [c.id, db.classes[c.id].length]))}
      loadNames={async cid => db.classes[cid].map((n, i) => ({ id: String(i), name: n }))}
      save={async (cid, _roster, rows) => {
        const ds = dateStr()
        db.records[ds] = db.records[ds] || {}
        db.records[ds][cid] = rows.map(r => r.slice())
        saveDB()
      }}
    />
  )
}

function ScanDb({ session }: { session: StaffSession }) {
  const [classes, setClasses] = useState<DbClass[]>([])
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [err, setErr] = useState('')
  useEffect(() => {
    listClasses(session).then(setClasses).catch(e => setErr(e.message))
  }, [session])
  if (err) return <div className="bg-red-50 border border-red-200 text-red-600 text-sm font-bold rounded-xl p-4">{err}</div>
  return (
    <ScanInner
      classes={classes}
      counts={counts}
      loadNames={async cid => {
        const sts = await listStudents(session, cid)
        setCounts(prev => ({ ...prev, [cid]: sts.length }))
        return sts.map(s => ({ id: s.id, name: s.full_name }))
      }}
      save={async (_cid, roster, rows) => {
        const rec: Record<string, Mark[]> = {}
        roster.forEach((st, i) => { if (rows[i]) rec[st.id] = rows[i] })
        await saveDay(session, dateStr(), rec)
      }}
    />
  )
}

function ScanInner({ classes, counts, loadNames, save }: {
  classes: PickClassFull[]
  counts: Record<string, number>
  loadNames: (cid: string) => Promise<RosterEntry[]>
  save: (cid: string, roster: RosterEntry[], rows: Mark[][]) => Promise<void>
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [camMsg, setCamMsg] = useState('')
  const [status, setStatus] = useState('')
  const [prog, setProg] = useState(0)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{ rows: Mark[][]; confident: boolean[][]; crops: string[][]; warning?: string } | null>(null)
  const [cid, setCid] = useState('')
  const [roster, setRoster] = useState<RosterEntry[] | null>(null)
  const [rosterErr, setRosterErr] = useState('')
  const [toast, setToast] = useState('')

  useEffect(() => {
    let cancelled = false
    navigator.mediaDevices?.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1600 }, height: { ideal: 1200 } } })
      .then(s => {
        if (cancelled) { s.getTracks().forEach(t => t.stop()); return }
        streamRef.current = s
        if (videoRef.current) videoRef.current.srcObject = s
      })
      .catch(e => setCamMsg(`الكاميرا مش متاحة (${e.name}). تقدر ترفع صورة بدل التصوير.`))
    return () => { cancelled = true; streamRef.current?.getTracks().forEach(t => t.stop()) }
  }, [])

  const pickClass = async (id: string) => {
    setCid(id)
    setResult(null)
    setRoster(null)
    setRosterErr('')
    setStatus('')
    try {
      setRoster(await loadNames(id))
    } catch (e) { setRosterErr('مشكلة في تحميل كشف الفصل: ' + (e as Error).message) }
  }

  const process = async (source: HTMLCanvasElement | HTMLImageElement) => {
    if (!roster) return
    setBusy(true); setResult(null); setProg(0.03)
    try {
      const res = await readSheet(source, (p, m) => { setProg(p); setStatus(m) }, roster.length)
      if ('error' in res) { setStatus(res.error); setProg(0) }
      else { setResult(res); setStatus('خلص القراءة — راجع النتيجة تحت.') }
    } catch (err) {
      console.error(err)
      setStatus('حصل خطأ أثناء القراءة. جرّب صورة أوضح بإضاءة أحسن.')
      setProg(0)
    }
    setBusy(false)
  }

  const capture = () => {
    const v = videoRef.current
    if (!v || !v.videoWidth) { setCamMsg('الكاميرا لسه مش جاهزة. جرّب رفع صورة.'); return }
    const c = document.createElement('canvas')
    c.width = v.videoWidth; c.height = v.videoHeight
    c.getContext('2d')!.drawImage(v, 0, 0)
    process(c)
  }

  const onUpload = (f: File) => {
    const img = new Image()
    img.onload = () => {
      const c = document.createElement('canvas')
      const scale = Math.min(1, 1600 / Math.max(img.width, img.height))
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale)
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      process(c)
    }
    img.src = URL.createObjectURL(f)
  }

  const names = roster || []
  const shown = result ? result.rows.slice(0, names.length) : []
  const lowCount = result ? result.confident.flat().filter(x => !x).length : 0
  const className = classes.find(c => c.id === cid)?.name || ''

  const setCell = (i: number, p: number) => {
    if (!result) return
    const rows = result.rows.map(r => r.slice())
    rows[i][p] = nextMark(rows[i][p])
    const conf = result.confident.map(r => r.slice())
    conf[i][p] = true
    setResult({ ...result, rows, confident: conf })
  }
  const saveReview = async () => {
    if (!result || !roster) return
    setBusy(true)
    try {
      await save(cid, roster, shown.map(r => r.slice()))
      setResult(null)
      setToast('تم اعتماد نتائج التصوير وحفظها ✓')
      setTimeout(() => setToast(''), 2500)
    } catch (e) {
      setStatus('الحفظ فشل: ' + (e as Error).message)
    }
    setBusy(false)
  }

  return (
    <div className="space-y-4">
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
        <h2 className="font-black text-navy mb-1 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded bg-gold inline-block" /> ١. اختر الفصل الأول
        </h2>
        <p className="text-[12px] font-bold text-slate-400 mb-3">القارئ هيطابق صفوف الكشف مع كشف الفصل بالترتيب الثابت، فالقراءة بتبقى أدق.</p>
        <ClassPicker classes={classes} value={cid} onChange={pickClass} counts={counts} />
        {rosterErr && <p className="text-[12px] font-bold text-red-500 mt-2">{rosterErr}</p>}
        {roster && (
          <p className="text-[12px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 mt-3">
            {className} — الكشف فيه {roster.length} طالب بالترتيب المعتمد
          </p>
        )}
        {cid && roster && roster.length === 0 && (
          <p className="text-[12px] font-bold text-amber-700 mt-2">الفصل ده فاضي لسه. ضيف الطلاب من صفحة "حسابي" بالترتيب اللي في الكشف الورقي.</p>
        )}
      </motion.div>

      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.06 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
        <h2 className="font-black text-navy mb-3 flex items-center gap-2">
          <span className="w-1.5 h-5 rounded bg-gold inline-block" /> ٢. صوّر كشف الغياب
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mb-4">
          {GUIDES.map(({ Icon, t }) => (
            <div key={t} className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-[12px] font-bold text-navy flex items-center gap-2">
              <Icon className="w-5 h-5 shrink-0 text-gold-deep" />{t}
            </div>
          ))}
        </div>
        <div className="relative w-full max-w-[480px] mx-auto bg-black rounded-2xl overflow-hidden" style={{ aspectRatio: '3/4' }}>
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          <div className="absolute pointer-events-none" style={{ inset: '6% 12%', border: '3px dashed #d4af37', borderRadius: 10 }}>
            <span className="absolute -top-7 right-0 text-gold font-black text-xs" style={{ textShadow: '0 1px 4px #000' }}>ورقة A4 هنا</span>
          </div>
          <div className="absolute bottom-2.5 inset-x-0 text-center text-white text-xs font-bold px-3" style={{ textShadow: '0 1px 4px #000' }}>
            ظبط الورقة جوه الإطار واضغط تصوير
          </div>
          {!roster && (
            <div className="absolute inset-0 bg-navy-deep/70 flex items-center justify-center p-6">
              <p className="text-white font-black text-sm text-center leading-7">اختر الفصل من الخطوة ١ الأول<br />عشان القارئ يعرف عدد الصفوف وترتيبها</p>
            </div>
          )}
        </div>
        <div className="flex justify-center gap-3 mt-4">
          <button onClick={capture} disabled={busy || !roster} className="flex items-center gap-2 font-black text-sm bg-gold text-navy-deep rounded-xl px-6 py-3 active:scale-95 transition shadow-sm disabled:opacity-50"><Camera className="w-4 h-4" /> تصوير</button>
          <label className={`flex items-center gap-2 font-black text-sm bg-slate-100 text-navy rounded-xl px-6 py-3 cursor-pointer active:scale-95 transition ${busy || !roster ? 'opacity-50 pointer-events-none' : ''}`}>
            <ImageUp className="w-4 h-4" /> رفع صورة
            <input type="file" accept="image/*" className="hidden" onChange={ev => ev.target.files?.[0] && onUpload(ev.target.files[0])} />
          </label>
        </div>
        {(camMsg || status) && (
          <p className="text-center text-[13px] font-bold text-slate-500 mt-3">{status || camMsg}</p>
        )}
        {prog > 0 && prog < 1 && (
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden mt-3">
            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${prog * 100}%`, background: 'linear-gradient(90deg,#d4af37,#16305e)' }} />
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {result && (
          <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(22,48,94,.08)] border border-slate-100 p-4">
            <h2 className="font-black text-navy mb-1 flex items-center gap-2">
              <span className="w-1.5 h-5 rounded bg-gold inline-block" /> مراجعة النتائج قبل الحفظ
            </h2>
            <p className="text-[12px] font-black text-slate-500 mb-3">{className} — {names.length} طالب</p>
            {result.warning && <div className="bg-amber-50 border border-amber-200 text-amber-800 text-[13px] font-bold rounded-xl p-3 mb-3">{result.warning}</div>}
            <div className="bg-amber-50 border border-amber-200 text-amber-800 text-[13px] font-bold rounded-xl p-3 mb-3">
              القارئ استخرج {shown.length} طالب × 7 حصص.
              {lowCount > 0
                ? ` في ${lowCount} خانة مش متأكد منها (عليها لمعة برتقالية) — دوس على أي خانة تغيّرها قبل الحفظ.`
                : ' كل الخانات اتقرت بثقة. راجع سريعًا واحفظ.'}
              {lowCount > 0 && ' تحت كل خانة متعلمة في صورة الخانة نفسها من الكشف عشان تقارن بعينك.'}
            </div>
            <div className="flex flex-wrap gap-2.5 items-center mb-3">
              <button onClick={saveReview} disabled={busy} className="flex items-center gap-1.5 font-black text-sm bg-emerald-600 text-white rounded-xl px-5 py-2.5 active:scale-95 transition shadow-sm disabled:opacity-50"><BadgeCheck className="w-4 h-4" /> اعتماد وحفظ</button>
            </div>
            <div className="overflow-auto rounded-xl border border-slate-100 max-h-[55vh] overscroll-contain" dir="rtl">
              <table className="border-separate border-spacing-0 text-sm">
                <thead>
                  <tr>
                    <th className="sticky top-0 right-0 z-20 bg-navy text-white text-[11px] font-bold py-2 px-3 text-right min-w-[150px]">اسم الطالب</th>
                    {PERIODS.map(p => <th key={p} className="sticky top-0 z-10 bg-navy text-white text-[11px] font-bold py-2 px-1 min-w-[44px]">{p}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {shown.map((row, i) => (
                    <tr key={i}>
                      <td className="sticky right-0 z-10 bg-white shadow-[-4px_0_8px_-4px_rgba(22,48,94,.15)] py-1 px-3 font-bold whitespace-nowrap text-[12px] border-t border-slate-100">
                        <span className="text-[9px] text-slate-300 font-bold ml-1">{i + 1}</span> {names[i]?.name}
                      </td>
                      {row.map((m, p) => (
                        <td key={p} className="text-center py-1 border-t border-slate-100">
                          {!result.confident[i][p] && result.crops[i]?.[p] && (
                            <img src={result.crops[i][p]} alt="صورة الخانة من الكشف" className="w-12 h-7 object-cover rounded border border-amber-300 mx-auto mb-1" />
                          )}
                          <MarkButton small mark={m} review={!result.confident[i][p]} onClick={() => setCell(i, p)} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {toast && (
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="fixed bottom-24 md:bottom-6 right-1/2 translate-x-1/2 bg-navy-deep text-white font-black text-sm px-6 py-3 rounded-2xl shadow-xl z-50">
          {toast}
        </motion.div>
      )}
    </div>
  )
}
