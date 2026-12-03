// Sheet-reading pipeline: border detect -> perspective rectify -> grid detect -> cell classify
// Calibrated on the school's real attendance sheet (39 students x 7 periods).
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Mark } from './data'

declare global { interface Window { cv: any } }
const cv = () => (window as any).cv

export interface ScanResult {
  rows: Mark[][]
  confident: boolean[][]
  crops: string[][] // صورة كل خانة من الكشف نفسه للمراجعة البصرية
  warning?: string
}

const OPENCV_SRC = 'https://cdn.jsdelivr.net/npm/@techstark/opencv-js@4.9.0-release.1/dist/opencv.js'
const OPENCV_INTEGRITY = 'sha384-i0aokRC/FHyybXeYNiEdEj+j/sZBWuQjZLgZSjydZL+Wq7uQeNsmJ2Jv5XOjshzx'

export function cvReady(): Promise<boolean> {
  return new Promise(res => {
    // مكتبة قراءة الصور بتتحمّل أول مرة بس لما حد يستخدم التصوير — مش مع فتحة الموقع
    if (!cv() && !document.querySelector('script[data-opencv]')) {
      const s = document.createElement('script')
      s.src = OPENCV_SRC
      s.integrity = OPENCV_INTEGRITY
      s.crossOrigin = 'anonymous'
      s.async = true
      s.dataset.opencv = '1'
      document.head.appendChild(s)
    }
    const t0 = Date.now()
    const poll = () => {
      const c = cv()
      if (c && c.Mat) return res(true)
      if (Date.now() - t0 > 30000) return res(false)
      setTimeout(poll, 150)
    }
    poll()
  })
}

function project(mat: any, axis: number) {
  const c = cv(); const out = new c.Mat()
  c.reduce(mat, out, axis, c.REDUCE_SUM, c.CV_32S)
  return out
}

function clusterAbove(arr: number[] | Int32Array, thresh: number, maxGap: number): number[] {
  const idx: number[] = []
  for (let i = 0; i < arr.length; i++) if (arr[i] > thresh) idx.push(i)
  if (!idx.length) return []
  const groups: number[] = []
  let cur = [idx[0]]
  for (let k = 1; k < idx.length; k++) {
    if (idx[k] - cur[cur.length - 1] <= maxGap) cur.push(idx[k])
    else { groups.push(Math.round(cur.reduce((a, b) => a + b, 0) / cur.length)); cur = [idx[k]] }
  }
  groups.push(Math.round(cur.reduce((a, b) => a + b, 0) / cur.length))
  return groups
}

function classifyCell(cell: any): { mark: Mark; confident: boolean } {
  const c = cv()
  const h = cell.rows, w = cell.cols, data = cell.data
  for (let y = 0; y < h; y++) {
    let s = 0; for (let x = 0; x < w; x++) s += data[y * w + x]
    if (s > 255 * w * 0.65) for (let x = 0; x < w; x++) data[y * w + x] = 0
  }
  for (let x = 0; x < w; x++) {
    let s = 0; for (let y = 0; y < h; y++) s += data[y * w + x]
    if (s > 255 * h * 0.75) for (let y = 0; y < h; y++) data[y * w + x] = 0
  }
  const ink = c.countNonZero(cell)
  const ratio = ink / (h * w)
  if (ratio < 0.015) return { mark: 'x', confident: true }

  const lbl = new c.Mat(), stats = new c.Mat(), cent = new c.Mat()
  const n = c.connectedComponentsWithStats(cell, lbl, stats, cent, 8, c.CV_32S)
  let comps = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1
  for (let i = 1; i < n; i++) {
    const area = stats.intPtr(i, c.CC_STAT_AREA)[0]
    if (area < 4) continue
    comps++
    const cx = stats.intPtr(i, c.CC_STAT_LEFT)[0], cy = stats.intPtr(i, c.CC_STAT_TOP)[0]
    const cw = stats.intPtr(i, c.CC_STAT_WIDTH)[0], ch = stats.intPtr(i, c.CC_STAT_HEIGHT)[0]
    x0 = Math.min(x0, cx); y0 = Math.min(y0, cy); x1 = Math.max(x1, cx + cw); y1 = Math.max(y1, cy + ch)
  }
  lbl.delete(); stats.delete(); cent.delete()
  if (!comps) return { mark: 'x', confident: true }
  const hr = (y1 - y0) / h, aspect = (x1 - x0) / Math.max(1, y1 - y0)

  const conts = new c.MatVector(), hier = new c.Mat()
  c.findContours(cell, conts, hier, c.RETR_CCOMP, c.CHAIN_APPROX_SIMPLE)
  let holes = 0
  const hd = hier.data32S
  for (let i = 0; i < conts.size(); i++) {
    if (hd[i * 4 + 3] !== -1 && c.contourArea(conts.get(i)) >= 4) holes++
  }
  conts.delete(); hier.delete()

  if (hr > 0.6 && ratio > 0.14) return { mark: 'e', confident: false }
  if (aspect > 2.0 && hr < 0.5 && holes === 0) return { mark: 'p', confident: true }
  if (holes >= 1 && aspect < 2.0) return { mark: 'a', confident: true }
  if (holes >= 1) return { mark: 'a', confident: false }
  if (aspect < 1.3 && hr < 0.9) return { mark: 'a', confident: true }
  if (aspect < 1.3) return { mark: 'a', confident: false }
  return { mark: aspect >= 1.6 ? 'p' : 'a', confident: false }
}

export async function readSheet(source: HTMLCanvasElement | HTMLImageElement, onProgress: (p: number, msg: string) => void, expectedRows?: number): Promise<ScanResult | { error: string }> {
  onProgress(0.05, 'بيجهز قارئ الصور...')
  const ok = await cvReady()
  if (!ok) return { error: 'قارئ الصور محمّلش — اتأكد من الإنترنت وحدّث الصفحة.' }
  const c = cv()
  const W = 1000, H = 1300

  onProgress(0.15, 'بيحدد حدود الورقة...')
  let src = c.imread(source)
  const scale = Math.min(1, 1200 / Math.max(src.cols, src.rows))
  if (scale < 1) {
    const d = new c.Mat()
    c.resize(src, d, new c.Size(Math.round(src.cols * scale), Math.round(src.rows * scale)))
    src.delete(); src = d
  }
  const gray = new c.Mat()
  c.cvtColor(src, gray, c.COLOR_RGBA2GRAY)
  const bw = new c.Mat()
  c.adaptiveThreshold(gray, bw, 255, c.ADAPTIVE_THRESH_MEAN_C, c.THRESH_BINARY_INV, 25, 10)

  const conts = new c.MatVector(), hier = new c.Mat()
  c.findContours(bw, conts, hier, c.RETR_EXTERNAL, c.CHAIN_APPROX_SIMPLE)
  let best: any = null, bestArea = 0
  for (let i = 0; i < conts.size(); i++) {
    const cc = conts.get(i)
    const area = c.contourArea(cc)
    if (area < 0.08 * src.rows * src.cols) continue
    const peri = c.arcLength(cc, true)
    const approx = new c.Mat()
    c.approxPolyDP(cc, approx, 0.02 * peri, true)
    if (approx.rows === 4 && area > bestArea) { bestArea = area; if (best) best.delete(); best = approx.clone() }
    approx.delete()
  }
  onProgress(0.3, 'بيعدّل ميل الصورة...')
  let rect: any, warning: string | undefined
  if (best) {
    const d = best.data32S
    const pts = [[d[0], d[1]], [d[2], d[3]], [d[4], d[5]], [d[6], d[7]]]
    best.delete()
    const bySum = pts.slice().sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]))
    const tl = bySum[0], br = bySum[3]
    const byDiff = pts.slice().sort((a, b) => (a[1] - a[0]) - (b[1] - b[0]))
    const tr = byDiff[0], bl = byDiff[3]
    const srcTri = c.matFromArray(4, 1, c.CV_32FC2, [tl[0], tl[1], tr[0], tr[1], br[0], br[1], bl[0], bl[1]])
    const dstTri = c.matFromArray(4, 1, c.CV_32FC2, [0, 0, W, 0, W, H, 0, H])
    const M = c.getPerspectiveTransform(srcTri, dstTri)
    rect = new c.Mat()
    c.warpPerspective(src, rect, M, new c.Size(W, H), c.INTER_LINEAR, c.BORDER_CONSTANT, new c.Scalar())
    srcTri.delete(); dstTri.delete(); M.delete()
  } else {
    rect = new c.Mat()
    c.resize(src, rect, new c.Size(W, H))
    warning = 'ملقاش حدود الورقة كاملة، فكمّل على الصورة زي ما هي. الأحسن تعيد التصوير والورقة كلها جوه الإطار.'
  }
  src.delete(); conts.delete(); hier.delete(); gray.delete(); bw.delete()

  onProgress(0.5, 'بيلاقي خطوط الجدول...')
  const rgray = new c.Mat()
  c.cvtColor(rect, rgray, c.COLOR_RGBA2GRAY)
  const rbw = new c.Mat()
  c.adaptiveThreshold(rgray, rbw, 255, c.ADAPTIVE_THRESH_MEAN_C, c.THRESH_BINARY_INV, 21, 12)
  const hk = c.getStructuringElement(c.MORPH_RECT, new c.Size(40, 1))
  const horiz = new c.Mat()
  c.morphologyEx(rbw, horiz, c.MORPH_OPEN, hk)
  const vk = c.getStructuringElement(c.MORPH_RECT, new c.Size(1, 40))
  const vert = new c.Mat()
  c.morphologyEx(rbw, vert, c.MORPH_OPEN, vk)
  const rowProj = project(horiz, 1), colProj = project(vert, 0)
  const rowLines = clusterAbove(rowProj.data32S, 255 * W * 0.4, 3).filter(y => y >= 8 && y <= H - 8)
  const colLines = clusterAbove(colProj.data32S, 255 * H * 0.25, 3)
  rowProj.delete(); colProj.delete(); horiz.delete(); vert.delete(); hk.delete(); vk.delete()

  if (rowLines.length < 8 || colLines.length < 9) {
    rect.delete(); rgray.delete(); rbw.delete()
    return { error: 'الجدول مش واضح في الصورة. صوّر تاني بإضاءة كويسة والورقة جوه الإطار.' }
  }

  // columns: widest gap = name column; take the 7 mark columns next to it (الثامنة always empty)
  const gaps: number[] = []
  for (let i = 0; i < colLines.length - 1; i++) gaps.push(colLines[i + 1] - colLines[i])
  let nameIdx = 0
  for (let i = 0; i < gaps.length; i++) if (gaps[i] > gaps[nameIdx]) nameIdx = i
  const markStart = Math.max(0, nameIdx - 7)
  const colBounds: [number, number][] = []
  for (let i = markStart; i < nameIdx; i++) colBounds.push([colLines[i], colLines[i + 1]])
  colBounds.reverse() // الأولى .. السابعة
  while (colBounds.length < 7) colBounds.push(colBounds[colBounds.length - 1] || [0, 0])
  colBounds.length = 7

  // كل فراغ بين خطين متتاليين مرشح يكون صف طالب
  const rowGaps: [number, number][] = []
  for (let i = 0; i < rowLines.length - 1; i++) rowGaps.push([rowLines[i], rowLines[i + 1]])

  let rowBounds: [number, number][]
  if (expectedRows && expectedRows > 0 && rowGaps.length > expectedRows) {
    // عدد طلاب الفصل معروف مسبقًا: اختار الشباك اللي طوله = عدد الطلاب وأكثر واحد منتظم في ارتفاع الصفوف
    // anchor by name-column ink: the correct window has a student name in every band,
    // then prefer the most regular row heights (no bias toward any start position)
    const nx0 = colLines[nameIdx] + 4, nx1 = colLines[nameIdx + 1] - 2
    const rdata = rbw.data
    const bandInk = (a: number, b: number) => {
      let sum = 0
      for (let y = a + 2; y < b - 2; y++) for (let x = nx0; x < nx1; x++) sum += rdata[y * rbw.cols + x]
      return sum / 255
    }
    let bestStart = 0, bestInked = -1, bestScore = Infinity
    for (let s = 0; s + expectedRows <= rowGaps.length; s++) {
      const hs = rowGaps.slice(s, s + expectedRows).map(([a, b]) => b - a)
      const mean = hs.reduce((x, y) => x + y, 0) / hs.length
      const score = hs.reduce((x, h) => x + Math.abs(h - mean), 0) / hs.length
      let inked = 0
      for (let i = 0; i < expectedRows; i++) if (bandInk(rowGaps[s + i][0], rowGaps[s + i][1]) > 120) inked++
      if (inked > bestInked || (inked === bestInked && score < bestScore)) {
        bestInked = inked; bestScore = score; bestStart = s
      }
    }
    rowBounds = rowGaps.slice(bestStart, bestStart + expectedRows)
    if (bestStart !== 1 || rowGaps.length - bestStart - expectedRows > 2) {
      warning = (warning ? warning + ' ' : '') + `القارئ ظبط الصفوف على عدد طلاب الفصل (${expectedRows}) — اتأكد إن أول وآخر اسم مطابقين للكشف.`
    }
  } else {
    const nStudents = expectedRows && expectedRows > 0 ? Math.min(expectedRows, Math.max(0, rowGaps.length - 1)) : Math.max(5, rowLines.length - 2 - 3)
    rowBounds = []
    for (let i = 1; i < rowLines.length - 1 && rowBounds.length < nStudents; i++) rowBounds.push([rowLines[i], rowLines[i + 1]])
    if (expectedRows && rowBounds.length !== expectedRows) {
      warning = (warning ? warning + ' ' : '') + `القارئ لقى ${rowBounds.length} سطر بدل ${expectedRows} طالب — راجع العدد قبل الحفظ.`
    }
  }

  onProgress(0.7, `بيقرا ${rowBounds.length} طالب × 7 حصص...`)
  // صورة الكشف بعد التعديل عشان نقتطع منها صورة كل خانة للمراجعة
  const rectCanvas = document.createElement('canvas')
  c.imshow(rectCanvas, rect)
  const cropCanvas = document.createElement('canvas')
  const cropCtx = cropCanvas.getContext('2d')!
  const rows: Mark[][] = [], confident: boolean[][] = [], crops: string[][] = []
  for (let r = 0; r < rowBounds.length; r++) {
    const rowRes: Mark[] = [], rowConf: boolean[] = [], rowCrops: string[] = []
    for (let p = 0; p < 7; p++) {
      const [y0, y1] = rowBounds[r]
      const [x0, x1] = colBounds[p]
      const ry0 = Math.min(y0 + 4, y1 - 6), ry1 = Math.max(ry0 + 4, y1 - 3)
      const rx0 = Math.min(x0 + 4, x1 - 6), rx1 = Math.max(rx0 + 4, x1 - 3)
      const roi = rbw.roi(new c.Rect(rx0, ry0, rx1 - rx0, ry1 - ry0))
      const cell = roi.clone(); roi.delete()
      const res = classifyCell(cell)
      rowRes.push(res.mark); rowConf.push(res.confident)
      cell.delete()
      const cy0 = Math.max(0, y0 - 1), cy1 = Math.min(H, y1 + 1), cx0 = Math.max(0, x0 + 1), cx1 = Math.min(W, x1 - 1)
      cropCanvas.width = cx1 - cx0; cropCanvas.height = cy1 - cy0
      cropCtx.drawImage(rectCanvas, cx0, cy0, cx1 - cx0, cy1 - cy0, 0, 0, cx1 - cx0, cy1 - cy0)
      rowCrops.push(cropCanvas.toDataURL('image/jpeg', 0.72))
    }
    rows.push(rowRes); confident.push(rowConf); crops.push(rowCrops)
  }
  if (!expectedRows) while (rows.length && rows[rows.length - 1].every(m => m === 'x')) { rows.pop(); confident.pop(); crops.pop() }
  rect.delete(); rgray.delete(); rbw.delete()
  onProgress(1, 'خلص القراءة')
  return { rows, confident, crops, warning }
}
