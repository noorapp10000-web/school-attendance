/* بوابة الحضور — ocr.js : camera + sheet reading with OpenCV.js */
(function(){
'use strict';
const $ = s => document.querySelector(s);
const NP = 7;
let stream = null;
let cvReady = false;

function status(msg){ $('#ocr-status').textContent = msg || ''; }
function progress(p){
  const w = $('#ocr-progress-wrap');
  w.style.display = p > 0 ? 'block' : 'none';
  $('#ocr-progress').style.width = Math.round(p*100)+'%';
}

/* ---------- OpenCV boot ---------- */
function waitCV(){
  return new Promise(res=>{
    if (window.cv && cv.Mat) { cvReady = true; return res(); }
    const t0 = Date.now();
    (function poll(){
      if (window.cv && cv.Mat){ cvReady = true; return res(); }
      if (Date.now()-t0 > 30000){ return res(); }
      setTimeout(poll, 120);
    })();
  });
}
if (window.cv){ cv['onRuntimeInitialized'] = ()=>{ cvReady = true; }; }

/* ---------- Camera ---------- */
window.startCamera = async function(){
  if (stream) return;
  try{
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal:'environment' }, width:{ideal:1600}, height:{ideal:1200} },
      audio: false
    });
    $('#cam').srcObject = stream;
  }catch(e){
    status('الكاميرا مش متاحة ('+e.name+'). تقدر ترفع صورة بدل التصوير.');
  }
};

$('#btn-capture').addEventListener('click', ()=>{
  const v = $('#cam');
  if (!stream || !v.videoWidth){ status('الكاميرا لسه مش جاهزة. جرّب رفع صورة.'); return; }
  const c = document.createElement('canvas');
  c.width = v.videoWidth; c.height = v.videoHeight;
  c.getContext('2d').drawImage(v, 0, 0);
  processImage(c);
});
$('#upload-input').addEventListener('change', e=>{
  const f = e.target.files[0]; if(!f) return;
  const img = new Image();
  img.onload = ()=>{
    const c = document.createElement('canvas');
    let w = img.width, h = img.height;
    const scale = Math.min(1, 1600/Math.max(w,h));
    c.width = Math.round(w*scale); c.height = Math.round(h*scale);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    processImage(c);
  };
  img.src = URL.createObjectURL(f);
});

/* ---------- helpers ---------- */
function project(mat, axis){ // axis 0: sum over rows -> per-col; 1: per-row
  const out = new cv.Mat();
  cv.reduce(mat, out, axis, cv.REDUCE_SUM, cv.CV_32S);
  return out;
}
function clusterAbove(arr, thresh, maxGap){
  const idx = [];
  for (let i=0;i<arr.length;i++) if (arr[i] > thresh) idx.push(i);
  if (!idx.length) return [];
  const groups=[]; let cur=[idx[0]];
  for (let k=1;k<idx.length;k++){
    if (idx[k]-cur[cur.length-1] <= maxGap) cur.push(idx[k]);
    else { groups.push(Math.round(cur.reduce((a,b)=>a+b,0)/cur.length)); cur=[idx[k]]; }
  }
  groups.push(Math.round(cur.reduce((a,b)=>a+b,0)/cur.length));
  return groups;
}

/* ---------- main pipeline ---------- */
async function processImage(canvas){
  status('بيجهز قارئ الصور...');
  progress(0.05);
  await waitCV();
  if (!cvReady){ status('قارئ الصور محمّلش — اتأكد من النت وحدّث الصفحة.'); progress(0); return; }
  status('بيقرا الكشف...');
  setTimeout(()=>{ try{ runOCR(canvas); }catch(err){
    console.error(err);
    status('حصل خطأ أثناء القراءة. جرّب صورة أوضح بإضاءة أحسن.');
    progress(0);
  }}, 50);
}

function runOCR(canvas){
  const W = 1000, H = 1300;
  let src = cv.imread(canvas);
  // downscale
  const scale = Math.min(1, 1200/Math.max(src.cols, src.rows));
  if (scale < 1){
    const d = new cv.Mat();
    cv.resize(src, d, new cv.Size(Math.round(src.cols*scale), Math.round(src.rows*scale)));
    src.delete(); src = d;
  }
  progress(0.15);
  const gray = new cv.Mat();
  cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);
  const bw = new cv.Mat();
  cv.adaptiveThreshold(gray, bw, 255, cv.ADAPTIVE_THRESH_MEAN_C, cv.THRESH_BINARY_INV, 25, 10);

  // outer border quad
  const conts = new cv.MatVector(), hier = new cv.Mat();
  cv.findContours(bw, conts, hier, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE);
  let best = null, bestArea = 0;
  for (let i=0;i<conts.size();i++){
    const c = conts.get(i);
    const area = cv.contourArea(c);
    if (area < 0.08*src.rows*src.cols) continue;
    const peri = cv.arcLength(c, true);
    const approx = new cv.Mat();
    cv.approxPolyDP(c, approx, 0.02*peri, true);
    if (approx.rows === 4 && area > bestArea){ bestArea = area; best = approx.clone(); }
    approx.delete();
  }
  progress(0.3);
  let rect;
  if (best){
    const d = best.data32S;
    const pts = [[d[0],d[1]],[d[2],d[3]],[d[4],d[5]],[d[6],d[7]]];
    best.delete();
    // order TL, TR, BR, BL by sums
    const bySum = pts.slice().sort((a,b)=>(a[0]+a[1])-(b[0]+b[1]));
    const tl = bySum[0], br = bySum[3];
    const byDiff = pts.slice().sort((a,b)=>(a[1]-a[0])-(b[1]-b[0]));
    const tr = byDiff[0], bl = byDiff[3];
    const srcTri = cv.matFromArray(4,1,cv.CV_32FC2,[tl[0],tl[1], tr[0],tr[1], br[0],br[1], bl[0],bl[1]]);
    const dstTri = cv.matFromArray(4,1,cv.CV_32FC2,[0,0, W,0, W,H, 0,H]);
    const M = cv.getPerspectiveTransform(srcTri, dstTri);
    rect = new cv.Mat();
    cv.warpPerspective(src, rect, M, new cv.Size(W,H), cv.INTER_LINEAR, cv.BORDER_CONSTANT, new cv.Scalar());
    srcTri.delete(); dstTri.delete(); M.delete();
  } else {
    rect = new cv.Mat();
    cv.resize(src, rect, new cv.Size(W,H));
    status('ملقاش حدود الورقة كاملة — هيكمّل على الصورة زي ما هي. الأحسن تعيد التصوير والورقة كلها جوه الإطار.');
  }
  src.delete(); conts.delete(); hier.delete();
  progress(0.45);

  const rgray = new cv.Mat();
  cv.cvtColor(rect, rgray, cv.COLOR_RGBA2GRAY);
  const rbw = new cv.Mat();
  cv.adaptiveThreshold(rgray, rbw, 255, cv.ADAPTIVE_THRESH_MEAN_C, cv.THRESH_BINARY_INV, 21, 12);
  gray.delete(); bw.delete();

  // grid lines
  const hk = cv.getStructuringElement(cv.MORPH_RECT, new cv.Size(40,1));
  const horiz = new cv.Mat();
  cv.morphologyEx(rbw, horiz, cv.MORPH_OPEN, hk);
  const vk = cv.getStructuringElement(cv.MORPH_RECT, new cv.Size(1,40));
  const vert = new cv.Mat();
  cv.morphologyEx(rbw, vert, cv.MORPH_OPEN, vk);
  const rowProj = project(horiz, 1), colProj = project(vert, 0);
  const rowArr = Array.from(rowProj.data32S), colArr = Array.from(colProj.data32S);
  const rowLines = clusterAbove(rowArr, 255*W*0.4, 3).filter(y => y >= 8 && y <= H-8);
  const colLines = clusterAbove(colArr, 255*H*0.25, 3);
  rowProj.delete(); colProj.delete(); horiz.delete(); vert.delete(); hk.delete(); vk.delete();
  progress(0.6);

  if (rowLines.length < 8 || colLines.length < 9){
    status('الجدول مش واضح في الصورة. صوّر تاني بإضاءة كويسة والورقة مملوءة جوه الإطار.');
    progress(0); rect.delete(); rgray.delete(); rbw.delete(); return;
  }

  // columns: find name column (widest gap), take the 7 mark columns adjacent to it (drop leftmost = الثامنة)
  const gaps = [];
  for (let i=0;i<colLines.length-1;i++) gaps.push(colLines[i+1]-colLines[i]);
  let nameIdx = 0;
  for (let i=0;i<gaps.length;i++) if (gaps[i] > gaps[nameIdx]) nameIdx = i;
  // mark columns are to the LEFT of name column: indices nameIdx-7 .. nameIdx-1 in gap list (7 periods, dropping الثامنة)
  // image x grows left->right; name column is right of mark columns; الأولى adjacent to name.
  const markStart = Math.max(0, nameIdx - 7); // drop leftmost columns if 8 exist
  const colBounds = [];
  for (let i=markStart; i<nameIdx; i++) colBounds.push([colLines[i], colLines[i+1]]);
  // colBounds left->right = [السابعة ... الأولى] (7 cols). We want الأولى..السابعة order for UI:
  colBounds.reverse();
  while (colBounds.length < NP) colBounds.push(colBounds[colBounds.length-1] || [0,0]);
  colBounds.length = NP;

  // rows: first line = top border, second = header bottom; student rows follow uniformly
  const nStudents = Math.max(5, rowLines.length - 2 - 3); // minus top+header, minus ~3 summary rows
  const rowBounds = [];
  for (let i=1; i<rowLines.length-1 && rowBounds.length < nStudents; i++){
    rowBounds.push([rowLines[i], rowLines[i+1]]);
  }
  progress(0.75);

  // classify each cell
  const rows = [], conf = [];
  for (let r=0; r<rowBounds.length; r++){
    const rowRes = [], rowConf = [];
    for (let p=0; p<NP; p++){
      const [y0,y1] = rowBounds[r];
      const [x0,x1] = colBounds[p];
      const ry0 = Math.min(y0+4, y1-6), ry1 = Math.max(ry0+4, y1-3);
      const rx0 = Math.min(x0+4, x1-6), rx1 = Math.max(rx0+4, x1-3);
      const roi = rbw.roi(new cv.Rect(rx0, ry0, rx1-rx0, ry1-ry0));
      const cell = roi.clone(); roi.delete();
      const res = classifyCell(cell);
      rowRes.push(res.mark); rowConf.push(res.confident);
      cell.delete();
    }
    rows.push(rowRes); conf.push(rowConf);
  }

  // drop trailing fully-empty rows (summary rows)
  while (rows.length && rows[rows.length-1].every(m=>m==='x')){ rows.pop(); conf.pop(); }
  progress(1);
  rect.delete(); rgray.delete(); rbw.delete();
  status('خلص القراءة — راجع النتيجة تحت.');
  window.showReview(rows, conf);
}

/* ---------- cell classification (calibrated on the school's real sheet) ---------- */
function classifyCell(cell){
  const h = cell.rows, w = cell.cols;
  const data = cell.data;
  // strip line remnants: rows/cols that are mostly ink
  for (let y=0; y<h; y++){
    let s=0; for (let x=0;x<w;x++) s += data[y*w+x];
    if (s > 255*w*0.65) for (let x=0;x<w;x++) data[y*w+x]=0;
  }
  for (let x=0; x<w; x++){
    let s=0; for (let y=0;y<h;y++) s += data[y*w+x];
    if (s > 255*h*0.75) for (let y=0;y<h;y++) data[y*w+x]=0;
  }
  const ink = cv.countNonZero(cell);
  const ratio = ink/(h*w);
  if (ratio < 0.015) return {mark:'x', confident:true};

  const lbl = new cv.Mat(), stats = new cv.Mat(), cent = new cv.Mat();
  const n = cv.connectedComponentsWithStats(cell, lbl, stats, cent, 8, cv.CV_32S);
  let comps = 0, x0=1e9, y0=1e9, x1=-1, y1=-1;
  for (let i=1;i<n;i++){
    const area = stats.intPtr(i, cv.CC_STAT_AREA)[0];
    if (area < 4) continue;
    comps++;
    const cx = stats.intPtr(i, cv.CC_STAT_LEFT)[0], cy = stats.intPtr(i, cv.CC_STAT_TOP)[0];
    const cw = stats.intPtr(i, cv.CC_STAT_WIDTH)[0], ch = stats.intPtr(i, cv.CC_STAT_HEIGHT)[0];
    x0=Math.min(x0,cx); y0=Math.min(y0,cy); x1=Math.max(x1,cx+cw); y1=Math.max(y1,cy+ch);
  }
  lbl.delete(); stats.delete(); cent.delete();
  if (!comps) return {mark:'x', confident:true};
  const hr = (y1-y0)/h, aspect = (x1-x0)/Math.max(1,(y1-y0));

  const conts = new cv.MatVector(), hier = new cv.Mat();
  cv.findContours(cell, conts, hier, cv.RETR_CCOMP, cv.CHAIN_APPROX_SIMPLE);
  let holes = 0;
  for (let i=0;i<conts.size();i++){
    const parent = hier.data32S[i*4+3];
    if (parent !== -1 && cv.contourArea(conts.get(i)) >= 4) holes++;
  }
  conts.delete(); hier.delete();

  if (hr > 0.6 && ratio > 0.14) return {mark:'e', confident:false};          // إذن: always review
  if (aspect > 2.0 && hr < 0.55) return {mark:'p', confident:true};           // صح
  if (holes >= 1 || aspect < 1.3) return {mark:'a', confident:true};          // غ
  return {mark: aspect >= 1.6 ? 'p' : 'a', confident:false};                  // borderline -> review
}
})();
