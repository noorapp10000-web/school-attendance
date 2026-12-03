import{I as e}from"./index-XRR7x0Xz.js";import{c as t,i as n,n as r,r as i,s as a}from"./data-DIcEnFN4.js";var o={name:`loader-circle`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]],aliases:[`loader-2`]};o.node;var s=e(o),c=`/school-attendance/`,l=new Map;function u(e){let t=l.get(e);return t||(t=new Promise((t,n)=>{let r=document.createElement(`script`);r.src=e,r.onload=()=>t(),r.onerror=()=>n(Error(`تعذر تحميل مكون التصدير`)),document.head.appendChild(r)}),l.set(e,t)),t}async function d(){if(await Promise.all([u(c+`vendor/dom-to-image-more.min.js`),u(c+`vendor/jspdf.umd.min.js`)]),!window.jspdf?.jsPDF||!window.domtoimage)throw Error(`تعذر تجهيز مكون التصدير`);return{jsPDF:window.jspdf.jsPDF,domtoimage:window.domtoimage}}var f=794,p=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),m=e=>e.grade>=1&&e.grade<=3&&e.section>=1&&e.section<=20?`${e.name} (${t(e.grade,e.section)})`:e.name,h=e=>{let t=new Date(e+`T12:00:00`);return`${n[t.getDay()]} ${a(t.getDate())} ${r[t.getMonth()]} ${a(t.getFullYear())}`},g=e=>{let t=new Date(e+`T12:00:00`);return`${n[t.getDay()]} ${a(t.getDate())}/${a(t.getMonth()+1)}`},_=`#0e2144`,v=`#d4af37`,y=`#16243f`,b=`#8494b2`,x={p:{fg:`#0d7a44`,bg:`#e2f6ec`,t:`ح`},a:{fg:`#c2283b`,bg:`#fde7ea`,t:`غ`},e:{fg:`#b07809`,bg:`#fdf2d7`,t:`إ`},s:{fg:`#7c3aed`,bg:`#f0e8fd`,t:`ت`},x:{fg:b,bg:`#eef2f8`,t:`—`}},S=e=>{let t=x[e]||x.x;return`<span style="display:inline-block;min-width:20px;padding:1px 5px;border-radius:7px;background:${t.bg};color:${t.fg};font-weight:800;font-size:11px;text-align:center">${t.t}</span>`},C=`
  font-family:'Cairo','Alexandria',sans-serif; direction:rtl; color:${y};
  background:#fff; width:${f}px; box-sizing:border-box;
  line-height:1.8; word-spacing:normal; letter-spacing:normal;
`;function w(e,t,n){let r=e.class?p(m(e.class)):``;return`
  <div style="display:flex;align-items:center;gap:14px;border-bottom:3px solid ${v};padding-bottom:12px;margin-bottom:6px">
    <img src="${c}logo-256.webp" style="width:64px;height:64px;object-fit:contain;flex-shrink:0" crossorigin="anonymous" />
    <div style="flex:1;min-width:0">
      <div style="font-family:'Alexandria';font-weight:800;font-size:19px;color:${_}">مدرسة علي سليمان الثانوية بنين</div>
      <div style="font-size:11.5px;color:${b};font-weight:600;margin-top:2px">إدارة جنوب التعليمية — محافظة بورسعيد &nbsp;•&nbsp; بوابة الحضور والغياب</div>
    </div>
    <div style="text-align:left;flex-shrink:0;white-space:nowrap">
      <div style="font-family:'Alexandria';font-weight:800;font-size:15px;color:${_}">${p(t)}</div>
      <div style="font-size:11px;color:${b};font-weight:600;margin-top:2px">${p(n)}</div>
      ${r?`<div style="font-size:11px;color:${b};font-weight:700;margin-top:2px">${r}</div>`:``}
    </div>
  </div>
  <div style="display:flex;justify-content:space-between;font-size:10px;color:${b};font-weight:600;margin-bottom:10px">
    <span style="white-space:nowrap">المدة: ${h(e.from)} — ${h(e.to)}</span>
    <span style="white-space:nowrap">تاريخ الإصدار: ${h(new Date().toISOString().slice(0,10))}</span>
  </div>`}var T=`background:${_};color:#fff;font-weight:800;font-size:11.5px;padding:7px 6px;text-align:center;line-height:1.9`,E=`padding:6px;font-size:11.5px;font-weight:700;text-align:center;border-bottom:1px solid #e7ecf4;line-height:2`;function D(e){return`<div style="${C}height:1059px;padding:36px 40px 20px;display:flex;flex-direction:column">${e}</div>`}function O(e){let t=e.absent_days*7+e.excused+e.skipping+e.present;return t?Math.round(100*e.present/t):null}function k(e,t){return`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
    <thead><tr>
      <th style="${T};width:34px">م</th><th style="${T};text-align:right">اسم الطالب</th>
      <th style="${T};width:64px">الكود</th><th style="${T};width:56px">حضور<br/><span style="font-weight:600;font-size:9px">(أيام)</span></th>
      <th style="${T};width:56px">غياب<br/><span style="font-weight:600;font-size:9px">(أيام)</span></th>
      <th style="${T};width:52px">أذونات</th><th style="${T};width:52px">تزويغ</th>
      <th style="${T};width:64px">المواظبة</th>
    </tr></thead><tbody>${e.map((e,n)=>{let r=O(e);return`<tr style="background:${n%2?`#f7f9fd`:`#fff`}">
      <td style="${E};width:34px;color:${b}">${a(t+n+1)}</td>
      <td style="${E};text-align:right;font-weight:800">${p(e.name)}</td>
      <td style="${E};color:${b}">${p(e.code)}</td>
      <td style="${E};color:#0d7a44">${a(e.present_days)}</td>
      <td style="${E};color:#c2283b">${a(e.absent_days)}</td>
      <td style="${E};color:#b07809">${a(e.excused)}</td>
      <td style="${E};color:#7c3aed">${a(e.skipping)}</td>
      <td style="${E}">${r===null?`<span style="color:#b7c1d4">—</span>`:`<b dir="ltr" style="display:inline-block;color:${r>=85?`#0d7a44`:r>=70?`#b07809`:`#c2283b`}">${a(r)}٪</b>`}</td>
    </tr>`}).join(``)}</tbody></table>`}function A(){return`<div style="margin-top:auto;padding-top:10px;border-top:1px solid #e7ecf4;font-size:9.5px;color:${b};font-weight:600">
    ح = حاضر &nbsp;•&nbsp; غ = غائب &nbsp;•&nbsp; إ = إذن &nbsp;•&nbsp; ت = تزويغ &nbsp;•&nbsp; نسبة المواظبة = حصص الحضور من إجمالي الحصص المسجلة (يوم الغياب = ${a(7)} حصص) &nbsp;•&nbsp; - = لا توجد حصص مسجلة في المدة
  </div>`}async function j(e,t,n){let{jsPDF:r,domtoimage:i}=await d();await document.fonts.ready;let a=new r({orientation:`p`,unit:`pt`,format:`a4`,compress:!0}),o=document.createElement(`div`);o.style.cssText=`position:fixed;left:-10000px;top:0;pointer-events:none`,document.body.appendChild(o);try{for(let t=0;t<e.length;t++){o.innerHTML=e[t];let r=o.firstElementChild;await document.fonts.ready;let s=await i.toPng(r,{pixelRatio:2,bgcolor:`#ffffff`,width:f});t>0&&a.addPage(),a.addImage(s,`PNG`,24,24,571,766,void 0,`FAST`),n?.(t+1,e.length),await new Promise(e=>setTimeout(e,30)),a.setFont(`helvetica`,`bold`),a.setFontSize(9),a.setTextColor(132,148,178),a.text(`${t+1} / ${e.length}`,297.5,816,{align:`center`}),a.setDrawColor(212,175,55),a.setLineWidth(1.2),a.line(80,806,515,806)}}finally{o.remove()}a.save(t)}function M(e){let t=[],n=0;for(;n<e.students.length;){let r=t.length===0?22:30;t.push(e.students.slice(n,n+r)),n+=r}return t.length||t.push([]),t.map((t,n)=>D(w(e,`تقرير الحضور والغياب`,n===0?`عدد الطلاب: ${a(e.students.length)}`:`تابع`)+k(t,n===0?0:22+(n-1)*30)+A()))}async function N(e,n){let r=e.class&&e.class.grade>=1&&e.class.grade<=3?t(e.class.grade,e.class.section).replace(/[\u200e\u200f]/g,``):`class`;await j(M(e),`تقرير-حضور-${r}-${e.from}_${e.to}.pdf`,n)}function P(e){let t=e=>e.reduce((e,t)=>({p:e.p+t.present,a:e.a+t.absent_days*7,e:e.e+t.excused,s:e.s+t.skipping}),{p:0,a:0,e:0,s:0}),n=e=>{let t=e.p+e.a+e.e+e.s;return t?Math.round(100*e.p/t):null},r=e=>e===null?`<span style="color:#b7c1d4">—</span>`:`<b dir="ltr" style="display:inline-block;color:${e>=85?`#0d7a44`:e>=70?`#b07809`:`#c2283b`}">${a(e)}٪</b>`,i=e.map((e,i)=>{let o=t(e.students);return`<tr style="background:${i%2?`#f7f9fd`:`#fff`}">
      <td style="${E};width:34px;color:${b}">${a(i+1)}</td>
      <td style="${E};text-align:right;font-weight:800">${e.class?p(m(e.class)):`—`}</td>
      <td style="${E};color:${b}">${a(e.students.length)}</td>
      <td style="${E};color:#0d7a44">${a(o.p)}</td>
      <td style="${E};color:#c2283b">${a(o.a)}</td>
      <td style="${E};color:#b07809">${a(o.e)}</td>
      <td style="${E};color:#7c3aed">${a(o.s)}</td>
      <td style="${E}">${r(n(o))}</td>
    </tr>`}).join(``),o=t(e.flatMap(e=>e.students));return`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
    <thead><tr>
      <th style="${T};width:34px">م</th><th style="${T};text-align:right">الفصل</th>
      <th style="${T};width:56px">الطلاب</th><th style="${T};width:64px">حضور<br/><span style="font-weight:600;font-size:9px">(حصص)</span></th>
      <th style="${T};width:64px">غياب<br/><span style="font-weight:600;font-size:9px">(حصص)</span></th>
      <th style="${T};width:56px">أذونات</th><th style="${T};width:56px">تزويغ</th>
      <th style="${T};width:64px">المواظبة</th>
    </tr></thead><tbody>${i}<tr style="background:#f3ecd7">
    <td style="${E};width:34px"></td>
    <td style="${E};text-align:right;font-weight:800;color:${_}">المدرسة كلها</td>
    <td style="${E};font-weight:800;color:${_}">${a(e.reduce((e,t)=>e+t.students.length,0))}</td>
    <td style="${E};font-weight:800;color:#0d7a44">${a(o.p)}</td>
    <td style="${E};font-weight:800;color:#c2283b">${a(o.a)}</td>
    <td style="${E};font-weight:800;color:#b07809">${a(o.e)}</td>
    <td style="${E};font-weight:800;color:#7c3aed">${a(o.s)}</td>
    <td style="${E}">${r(n(o))}</td>
  </tr></tbody></table>`}async function F(e,t){let{from:n,to:r}=e[0],i={ok:!0,from:n,to:r,class:null,students:[]},o=e.reduce((e,t)=>e+t.students.length,0);await j([D(w(i,`تقرير الحضور والغياب`,`المدرسة كلها — ${a(e.length)} فصول، ${a(o)} طالب`)+`<div style="font-family:'Alexandria';font-weight:800;font-size:13.5px;color:${_};margin-bottom:8px">ملخص الفصول</div>`+P(e)+A()),...e.flatMap(M)],`تقرير-حضور-المدرسة-${n}_${r}.pdf`,t)}async function I(e,t){let n=O(t),r=Object.keys(t.days||{}).sort(),o=new Set;r.forEach(e=>Object.keys(t.days[e]).forEach(e=>o.add(+e)));let s=[...o].sort((e,t)=>e-t),c=s.length?s:Array.from({length:7},(e,t)=>t+1),l=r.map((e,n)=>{let r=t.days[e];return`<tr style="background:${n%2?`#f7f9fd`:`#fff`}">
      <td style="${E};text-align:right;font-weight:700">${g(e)}</td>
      ${c.map(e=>`<td style="${E}">${r[e]?S(r[e]):`<span style="color:#c6cedd">—</span>`}</td>`).join(``)}
    </tr>`}).join(``),u=(e,t,n)=>`<div style="flex:1;background:#f7f9fd;border:1px solid #e7ecf4;border-radius:12px;padding:8px 4px;text-align:center">
       <div style="font-size:16px;font-weight:800;color:${n}">${t}</div>
       <div style="font-size:9.5px;color:${b};font-weight:700;margin-top:1px">${e}</div>
     </div>`;await j([D(w(e,`كشف حضور طالب`,``)+`
    <div style="display:flex;align-items:center;gap:10px;background:${_};color:#fff;border-radius:14px;padding:12px 16px;margin-bottom:12px">
      <div style="flex:1">
        <div style="font-family:'Alexandria';font-weight:800;font-size:16px">${p(t.name)}</div>
        <div style="font-size:10.5px;opacity:.75;font-weight:600;margin-top:2px">الكود: ${p(t.code)}${t.row_no?` &nbsp;•&nbsp; رقم الجلوس: ${a(t.row_no)}`:``}</div>
      </div>
      <div style="text-align:center">
        <div dir="ltr" style="font-size:19px;font-weight:800;color:${v}">${n===null?`—`:a(n)+`٪`}</div>
        <div style="font-size:9px;opacity:.75;font-weight:700">المواظبة</div>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin-bottom:14px">
      ${u(`أيام حضور`,a(t.present_days),`#0d7a44`)}
      ${u(`أيام غياب`,a(t.absent_days),`#c2283b`)}
      ${u(`أذونات`,a(t.excused),`#b07809`)}
      ${u(`تزويغ`,a(t.skipping),`#7c3aed`)}
    </div>
    ${r.length?`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
      <thead><tr><th style="${T};text-align:right">اليوم</th>${c.map(e=>`<th style="${T};width:${Math.floor(420/c.length)}px">${i[e-1]||a(e)}</th>`).join(``)}</tr></thead>
      <tbody>${l}</tbody></table>`:`<div style="text-align:center;color:${b};font-weight:700;padding:40px 0">لا توجد تسجيلات في هذه المدة</div>`}
    ${A()}`)],`كشف-حضور-${t.code}-${e.from}_${e.to}.pdf`)}export{u as a,I as i,N as n,s as o,F as r,j as t};