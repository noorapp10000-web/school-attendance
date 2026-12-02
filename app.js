/* بوابة الحضور — app.js : data + UI */
(function(){
'use strict';

/* ---------- Random placeholder names ---------- */
const FIRST = ['أحمد','محمد','محمود','مصطفى','يوسف','عمر','كريم','ياسين','مالك','زياد','آدم','يحيى','حمزة','بلال','سيف','عبد الرحمن','إبراهيم','حسن','حسين','طه','إسلام','باسم','هشام','كمال','رامي','شريف','وليد','نادر','فارس','جاد'];
const MID = ['محمد','أحمد','محمود','إبراهيم','عبد الله','مصطفى','حسن','علي','سيد','كامل','عبد العزيز','سامي','فؤاد','نبيل','رجب','صابر','عادل','فتحي','شعبان','رمضان'];
const FAMILY = ['الشريف','النجار','العمدة','أبو زيد','السيد','عطية','الغندور','المرسي','شلبي','العدوي','البرنس','الجندي','سلامة','أبو العلا','الدسوقي','الطحان','البلتاجي','عاشور','الفقي','الزيات','الحديدي','سرور','العشري','بدوي','قنديل','المصري','شاهين','أبو شنب','الزلاط','عويضة'];
function rnd(a){return a[Math.floor(Math.random()*a.length)];}
function makeName(){return rnd(FIRST)+' '+rnd(MID)+' '+rnd(MID)+' '+rnd(FAMILY);}

/* ---------- Data model ---------- */
const PERIODS = ['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة'];
const NP = 7;
const CLASSES = [
  {id:'1a', name:'الأول الثانوي — أ', size:34},
  {id:'1b', name:'الأول الثانوي — ب', size:29},
  {id:'2a', name:'الثاني الثانوي — أ', size:41},
  {id:'2b', name:'الثاني الثانوي — ب', size:26},
  {id:'3a', name:'الثالث الثانوي — أ', size:37},
  {id:'3b', name:'الثالث الثانوي — ب', size:22},
];
const LS_KEY = 'attendance-portal-v1';
let DB = null;

function freshDB(){
  const db = {classes:{}, records:{}};
  const used = new Set();
  CLASSES.forEach(c=>{
    const names = [];
    while(names.length < c.size){
      const n = makeName();
      if(!used.has(n)){ used.add(n); names.push(n); }
    }
    db.classes[c.id] = names;
  });
  return db;
}
function loadDB(){
  try{ const raw = localStorage.getItem(LS_KEY); if(raw){ DB = JSON.parse(raw); return; } }catch(e){}
  DB = freshDB();
  seedDemo();
  saveDB();
}
function saveDB(){ localStorage.setItem(LS_KEY, JSON.stringify(DB)); }
function todayStr(){
  const d = new Date();
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
/* demo seed: last 5 days of marks so reports look alive */
function seedDemo(){
  const marks = ['p','p','p','p','p','p','p','p','a','x','e'];
  for(let back=5; back>=0; back--){
    const d = new Date(); d.setDate(d.getDate()-back);
    const ds = d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    DB.records[ds] = {};
    CLASSES.forEach(c=>{
      DB.records[ds][c.id] = DB.classes[c.id].map(()=> Array.from({length:NP},()=>rnd(marks)));
    });
  }
}

/* ---------- UI helpers ---------- */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.style.display='block';
  clearTimeout(t._h); t._h = setTimeout(()=>t.style.display='none', 2600);
}
const MARK_CYCLE = ['p','a','e','x'];
const MARK_LABEL = {p:'✓', a:'غ', e:'إذن', x:'—'};
const MARK_CLASS = {p:'p', a:'a', e:'e', x:'x'};

/* tabs */
$$('nav.tabs button').forEach(b=>{
  b.addEventListener('click', ()=>{
    $$('nav.tabs button').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    $$('.page').forEach(p=>p.classList.remove('active'));
    $('#page-'+b.dataset.page).classList.add('active');
    if(b.dataset.page==='dashboard') renderDashboard();
    if(b.dataset.page==='reports') renderReport();
    if(b.dataset.page==='scan' && window.startCamera) window.startCamera();
  });
});

/* class pickers */
function fillPickers(){
  ['#class-picker','#review-class-picker','#report-class-picker'].forEach(sel=>{
    const el = $(sel); el.innerHTML='';
    CLASSES.forEach(c=>{
      const o = document.createElement('option');
      o.value = c.id; o.textContent = c.name + ' ('+DB.classes[c.id].length+' طالب)';
      el.appendChild(o);
    });
  });
}

/* ---------- Dashboard ---------- */
function renderDashboard(){
  const ds = todayStr();
  const rec = DB.records[ds] || {};
  let p=0,a=0,e=0,students=0;
  const tbody = $('#dash-table tbody'); tbody.innerHTML='';
  CLASSES.forEach(c=>{
    const names = DB.classes[c.id]; students += names.length;
    const marks = (rec[c.id]||[]);
    let cp=0,ca=0,ce=0,marked=0;
    marks.forEach(row=>row.forEach(m=>{ if(m==='p')cp++; else if(m==='a')ca++; else if(m==='e')ce++; if(m!=='x')marked++; }));
    p+=cp; a+=ca; e+=ce;
    const pct = marked? Math.round(100*cp/marked):0;
    const tr = document.createElement('tr');
    tr.innerHTML = '<td style="font-weight:800">'+c.name+'</td><td>'+names.length+'</td><td style="color:var(--green);font-weight:800">'+cp+'</td><td style="color:var(--red);font-weight:800">'+ca+'</td><td style="color:var(--orange);font-weight:800">'+ce+'</td><td><span class="badge">'+pct+'%</span></td>';
    tbody.appendChild(tr);
  });
  $('#st-present').textContent = p;
  $('#st-absent').textContent = a;
  $('#st-excuse').textContent = e;
  $('#st-classes').textContent = CLASSES.length;
  $('#st-students').textContent = students;
}

/* ---------- Manual attendance ---------- */
let manualMarks = {};  // classId -> rows
function renderClassSheet(){
  const cid = $('#class-picker').value;
  const ds = $('#att-date').value || todayStr();
  const names = DB.classes[cid];
  const saved = (DB.records[ds]||{})[cid];
  manualMarks[cid] = saved ? saved.map(r=>r.slice()) : names.map(()=>Array(NP).fill('x'));
  const tbody = $('#att-table tbody'); tbody.innerHTML='';
  names.forEach((n,i)=>{
    const tr = document.createElement('tr');
    let html = '<td class="idx">'+(i+1)+'</td><td class="name">'+n+'</td>';
    for(let pr=0; pr<NP; pr++){
      html += '<td><button class="mark '+MARK_CLASS[manualMarks[cid][i][pr]]+'" data-i="'+i+'" data-pr="'+pr+'">'+MARK_LABEL[manualMarks[cid][i][pr]]+'</button></td>';
    }
    tr.innerHTML = html;
    tbody.appendChild(tr);
  });
  tbody.querySelectorAll('.mark').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const i = +btn.dataset.i, pr = +btn.dataset.pr;
      const cur = manualMarks[cid][i][pr];
      const nxt = MARK_CYCLE[(MARK_CYCLE.indexOf(cur)+1)%MARK_CYCLE.length];
      manualMarks[cid][i][pr] = nxt;
      btn.className = 'mark '+MARK_CLASS[nxt];
      btn.textContent = MARK_LABEL[nxt];
    });
  });
}

/* ---------- Reports ---------- */
function renderReport(){
  const cid = $('#report-class-picker').value;
  const names = DB.classes[cid];
  const tbody = $('#report-table tbody'); tbody.innerHTML='';
  const days = Object.keys(DB.records);
  names.forEach((n,i)=>{
    let absentDays=0, skipped=0, excuses=0, total=0, present=0;
    days.forEach(ds=>{
      const rec = DB.records[ds][cid]; if(!rec||!rec[i]) return;
      const row = rec[i];
      let dayAbsent = row.some(m=>m==='a');
      row.forEach(m=>{ total++; if(m==='p')present++; if(m==='e')excuses++; });
      if(dayAbsent) absentDays++;
      skipped += row.filter(m=>m==='a').length;
    });
    const pct = total? Math.round(100*present/total):0;
    const tr = document.createElement('tr');
    tr.innerHTML = '<td class="idx">'+(i+1)+'</td><td class="name">'+n+'</td><td style="color:var(--red);font-weight:800">'+absentDays+'</td><td>'+skipped+'</td><td style="color:var(--orange);font-weight:800">'+excuses+'</td><td><span class="badge">'+pct+'%</span></td>';
    tbody.appendChild(tr);
  });
}
function exportCSV(){
  const cid = $('#report-class-picker').value;
  const names = DB.classes[cid];
  let csv = '﻿رقم,الاسم,أيام غياب,حصص زوغ,أذونات\n';
  const days = Object.keys(DB.records);
  names.forEach((n,i)=>{
    let ad=0, sk=0, ex=0;
    days.forEach(ds=>{
      const rec = DB.records[ds][cid]; if(!rec||!rec[i]) return;
      const row = rec[i];
      if(row.some(m=>m==='a')) ad++;
      sk += row.filter(m=>m==='a').length;
      ex += row.filter(m=>m==='e').length;
    });
    csv += (i+1)+',"'+n+'",'+ad+','+sk+','+ex+'\n';
  });
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'تقرير-غياب-'+cid+'.csv';
  a.click();
}

/* ---------- OCR review bridge (called from ocr.js) ---------- */
window.showReview = function(rows, conf){
  // rows: array of NP-length arrays of 'p'/'a'/'e'/'x' ; conf: same shape booleans (true = confident)
  const cid = $('#review-class-picker').value;
  const names = DB.classes[cid];
  const tbody = $('#review-table tbody'); tbody.innerHTML='';
  const n = Math.min(rows.length, names.length);
  let low = 0;
  for(let i=0;i<n;i++){
    const tr = document.createElement('tr');
    let html = '<td class="idx">'+(i+1)+'</td><td class="name">'+names[i]+'</td>';
    for(let pr=0; pr<NP; pr++){
      const m = rows[i][pr], c = conf[i][pr];
      if(!c) low++;
      html += '<td><button class="mark '+MARK_CLASS[m]+(c?'':' review')+'" data-i="'+i+'" data-pr="'+pr+'">'+MARK_LABEL[m]+'</button></td>';
    }
    tr.innerHTML = html;
    tbody.appendChild(tr);
  }
  window._reviewRows = rows.slice(0,n);
  tbody.querySelectorAll('.mark').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const i = +btn.dataset.i, pr = +btn.dataset.pr;
      const cur = window._reviewRows[i][pr];
      const nxt = MARK_CYCLE[(MARK_CYCLE.indexOf(cur)+1)%MARK_CYCLE.length];
      window._reviewRows[i][pr] = nxt;
      btn.className = 'mark '+MARK_CLASS[nxt];
      btn.textContent = MARK_LABEL[nxt];
    });
  });
  $('#review-notice').textContent = low > 0
    ? ('القارئ استخرج '+n+' طالب × '+NP+' حصص. في '+low+' خانة مش متأكد منها (عليها لمعة) — راجعها وعدّلها قبل الحفظ.')
    : ('القارئ استخرج '+n+' طالب × '+NP+' حصص بثقة كاملة. راجع سريعًا واحفظ.');
  $('#review-panel').style.display = 'block';
  $('#review-panel').scrollIntoView({behavior:'smooth'});
};

/* ---------- Events ---------- */
$('#class-picker').addEventListener('change', renderClassSheet);
$('#att-date').addEventListener('change', renderClassSheet);
$('#btn-all-present').addEventListener('click', ()=>{
  const cid = $('#class-picker').value;
  manualMarks[cid] = manualMarks[cid].map(row=>row.map(()=>'p'));
  renderClassSheet.__keep && 0;
  const tbody = $('#att-table tbody');
  tbody.querySelectorAll('.mark').forEach(b=>{ b.className='mark p'; b.textContent='✓'; });
  toast('تم تحديد الكل حاضر');
});
$('#btn-save-manual').addEventListener('click', ()=>{
  const cid = $('#class-picker').value;
  const ds = $('#att-date').value || todayStr();
  DB.records[ds] = DB.records[ds] || {};
  DB.records[ds][cid] = manualMarks[cid].map(r=>r.slice());
  saveDB(); toast('اتحفظ كشف '+ds);
});
$('#report-class-picker').addEventListener('change', renderReport);
$('#btn-export-csv').addEventListener('click', exportCSV);
$('#btn-save-review').addEventListener('click', ()=>{
  const cid = $('#review-class-picker').value;
  const ds = todayStr();
  DB.records[ds] = DB.records[ds] || {};
  const existing = DB.records[ds][cid] || [];
  window._reviewRows.forEach((row,i)=>{ existing[i] = row.slice(); });
  DB.records[ds][cid] = existing;
  saveDB();
  toast('تم اعتماد نتائج التصوير وحفظها');
  $('#review-panel').style.display='none';
});

/* ---------- Init ---------- */
loadDB();
fillPickers();
$('#att-date').value = todayStr();
renderDashboard();
renderClassSheet();
})();
