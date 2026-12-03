import{B as e,F as t,L as n,P as r,R as i,T as a,a as o,c as s,g as c,j as l}from"./index-B98d34ln.js";import{t as u}from"./users-COJuVAQ0.js";import{c as d,i as f,n as p,r as m,s as h,u as g}from"./data-CmdAe-iU.js";import{t as _}from"./ClassPicker-TX-idveL.js";var v={name:`loader-circle`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]],aliases:[`loader-2`]};v.node;var y=r(v),b={name:`user`,size:24,node:[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]};b.node;var x=r(b),S=e(i(),1),C=`/school-attendance/`,w=new Map;function T(e){let t=w.get(e);return t||(t=new Promise((t,n)=>{let r=document.createElement(`script`);r.src=e,r.onload=()=>t(),r.onerror=()=>n(Error(`تعذر تحميل مكون التصدير`)),document.head.appendChild(r)}),w.set(e,t)),t}async function E(){if(await Promise.all([T(C+`vendor/dom-to-image-more.min.js`),T(C+`vendor/jspdf.umd.min.js`)]),!window.jspdf?.jsPDF||!window.domtoimage)throw Error(`تعذر تجهيز مكون التصدير`);return{jsPDF:window.jspdf.jsPDF,domtoimage:window.domtoimage}}var D=794,O=1123,k=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),A=e=>e.grade>=1&&e.grade<=3&&e.section>=1&&e.section<=20?`${e.name} (${d(e.grade,e.section)})`:e.name,j=e=>{let t=new Date(e+`T12:00:00`);return`${f[t.getDay()]} ${h(t.getDate())} ${p[t.getMonth()]} ${h(t.getFullYear())}`},M=e=>{let t=new Date(e+`T12:00:00`);return`${f[t.getDay()]} ${h(t.getDate())}/${h(t.getMonth()+1)}`},N=`#0e2144`,P=`#d4af37`,F=`#16243f`,I=`#7c8aa5`,L=`#e5eaf3`,R={p:{fg:`#0d7a44`,bg:`#e2f6ec`,t:`ح`},a:{fg:`#c2283b`,bg:`#fde7ea`,t:`غ`},e:{fg:`#b07809`,bg:`#fdf2d7`,t:`إ`},s:{fg:`#7c3aed`,bg:`#f0e8fd`,t:`ت`},x:{fg:I,bg:`#eef2f8`,t:`—`}},z=e=>{let t=R[e]||R.x;return`<span style="display:inline-block;min-width:22px;padding:2px 5px;border-radius:7px;background:${t.bg};color:${t.fg};font-weight:800;font-size:11px;text-align:center">${t.t}</span>`};function B(e){return e===null?`<span style="color:#b7c1d4">—</span>`:`<span dir="ltr" style="display:inline-block;min-width:46px;padding:2px 6px;border-radius:999px;background:${e>=85?`#e2f6ec`:e>=70?`#fdf2d7`:`#fde7ea`};color:${e>=85?`#0d7a44`:e>=70?`#b07809`:`#c2283b`};font-weight:800;font-size:11px">${h(e)}٪</span>`}var V=`
  font-family:'Cairo','Alexandria',sans-serif; direction:rtl; color:${F};
  background:#fff; width:${D}px; box-sizing:border-box;
  line-height:1.8; word-spacing:normal; letter-spacing:normal;
`;function H(e,t,n){let r=e.class?k(A(e.class)):``;return`
  <div style="background:linear-gradient(135deg,#1d3c74 0%,#0e2144 55%,#081630 100%);color:#fff;padding:24px 40px 18px;display:flex;align-items:center;gap:16px;border-bottom:4px solid ${P}">
    <div style="width:76px;height:76px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 0 0 3px ${P}, 0 6px 16px rgba(0,0,0,.35)">
      <img src="${C}logo-256.webp" style="width:64px;height:64px;object-fit:contain" crossorigin="anonymous" />
    </div>
    <div style="flex:1;min-width:0">
      <div style="font-family:'Aref Ruqaa';font-weight:700;font-size:25px;line-height:1.7;color:#ffffff">مدرسة علي سليمان الثانوية بنين</div>
      <div style="font-size:11px;color:#c3cfec;font-weight:600;margin-top:2px">إدارة جنوب التعليمية — محافظة بورسعيد &nbsp;•&nbsp; بوابة الحضور والغياب</div>
    </div>
    <div style="text-align:left;flex-shrink:0;white-space:nowrap">
      <div style="font-family:'Alexandria';font-weight:800;font-size:16.5px;color:${P}">${k(t)}</div>
      <div style="font-size:11px;color:#c3cfec;font-weight:600;margin-top:3px">${k(n)}</div>
      ${r?`<div style="display:inline-block;font-size:10.5px;color:#0e2144;font-weight:800;margin-top:5px;background:${P};border-radius:999px;padding:2px 10px">${r}</div>`:``}
    </div>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:${I};font-weight:700;padding:10px 40px 0">
    <span style="white-space:nowrap"><span style="color:${P}">●</span> المدة: ${j(e.from)} — ${j(e.to)}</span>
    <span style="white-space:nowrap"><span style="color:${P}">●</span> تاريخ الإصدار: ${j(new Date().toISOString().slice(0,10))}</span>
  </div>`}var U=`background:${N};color:#fff;font-weight:800;font-size:11.5px;padding:9px 6px;text-align:center;line-height:1.9`,W=`padding:7px 6px;font-size:11.5px;font-weight:700;text-align:center;border-bottom:1px solid ${L};line-height:1.9`,G=e=>`<div style="border:1px solid ${L};border-radius:14px;overflow:hidden;margin:14px 40px 0">${e}</div>`;function K(e){return`<div style="${V}height:${O}px;display:flex;flex-direction:column">${e}
    <div style="margin:auto 40px 0;padding-top:10px">
      <div style="font-size:9px;color:${I};font-weight:600;text-align:center;line-height:1.9">
        ح = حاضر &nbsp;•&nbsp; غ = غائب &nbsp;•&nbsp; إ = إذن &nbsp;•&nbsp; ت = تزويغ &nbsp;•&nbsp; نسبة المواظبة = حصص الحضور من إجمالي الحصص المسجلة (يوم الغياب = ${h(7)} حصص) &nbsp;•&nbsp; — = لا توجد حصص مسجلة في المدة
      </div>
      <div style="border-top:2px solid ${P};margin-top:8px;padding:8px 2px 14px;display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:9.5px;color:${I};font-weight:700">بوابة الحضور والغياب — مدرسة علي سليمان الثانوية بنين</span>
        <span style="font-size:10px;color:${N};font-weight:800">صفحة {{PAGE}} من {{PAGES}}</span>
      </div>
    </div>
  </div>`}function q(e){let t=e.absent_days*7+e.excused+e.skipping+e.present;return t?Math.round(100*e.present/t):null}function J(e,t){return G(`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
    <thead><tr>
      <th style="${U};width:34px">م</th><th style="${U};text-align:right">اسم الطالب</th>
      <th style="${U};width:64px">الكود</th><th style="${U};width:56px">حضور<br/><span style="font-weight:600;font-size:9px">(أيام)</span></th>
      <th style="${U};width:56px">غياب<br/><span style="font-weight:600;font-size:9px">(أيام)</span></th>
      <th style="${U};width:52px">أذونات</th><th style="${U};width:52px">تزويغ</th>
      <th style="${U};width:64px">المواظبة</th>
    </tr></thead><tbody>${e.map((e,n)=>`<tr style="background:${n%2?`#f8fafd`:`#fff`}">
      <td style="${W};width:34px;color:${I}">${h(t+n+1)}</td>
      <td style="${W};text-align:right;font-weight:800">${k(e.name)}</td>
      <td style="${W};color:${I}">${k(e.code)}</td>
      <td style="${W};color:#0d7a44">${h(e.present_days)}</td>
      <td style="${W};color:#c2283b">${h(e.absent_days)}</td>
      <td style="${W};color:#b07809">${h(e.excused)}</td>
      <td style="${W};color:#7c3aed">${h(e.skipping)}</td>
      <td style="${W}">${B(q(e))}</td>
    </tr>`).join(``)}</tbody></table>`)}async function Y(e,t,n){let{jsPDF:r,domtoimage:i}=await E();await document.fonts.ready;let a=new r({orientation:`p`,unit:`pt`,format:`a4`,compress:!0}),o=document.createElement(`div`);o.style.cssText=`position:fixed;left:-10000px;top:0;pointer-events:none`,document.body.appendChild(o);try{for(let t=0;t<e.length;t++){o.innerHTML=e[t].replaceAll(`{{PAGE}}`,h(t+1)).replaceAll(`{{PAGES}}`,h(e.length));let r=o.firstElementChild;await document.fonts.ready;let s=await i.toPng(r,{pixelRatio:2,bgcolor:`#ffffff`,width:D});t>0&&a.addPage(),a.addImage(s,`PNG`,0,0,595.28,841.89,void 0,`FAST`),n?.(t+1,e.length),await new Promise(e=>setTimeout(e,30))}}finally{o.remove()}a.save(t)}function X(e){let t=[],n=0;for(;n<e.students.length;){let r=t.length===0?17:22;t.push(e.students.slice(n,n+r)),n+=r}return t.length||t.push([]),t.map((t,n)=>K(H(e,`تقرير الحضور والغياب`,n===0?`عدد الطلاب: ${h(e.students.length)}`:`تابع`)+J(t,n===0?0:17+(n-1)*22)))}async function Z(e,t){let n=e.class&&e.class.grade>=1&&e.class.grade<=3?d(e.class.grade,e.class.section).replace(/[\u200e\u200f]/g,``):`class`;await Y(X(e),`تقرير-حضور-${n}-${e.from}_${e.to}.pdf`,t)}function Q(e){let t=e=>e.reduce((e,t)=>({p:e.p+t.present,a:e.a+t.absent_days*7,e:e.e+t.excused,s:e.s+t.skipping}),{p:0,a:0,e:0,s:0}),n=e=>{let t=e.p+e.a+e.e+e.s;return t?Math.round(100*e.p/t):null},r=e.map((e,r)=>{let i=t(e.students);return`<tr style="background:${r%2?`#f8fafd`:`#fff`}">
      <td style="${W};width:34px;color:${I}">${h(r+1)}</td>
      <td style="${W};text-align:right;font-weight:800">${e.class?k(A(e.class)):`—`}</td>
      <td style="${W};color:${I}">${h(e.students.length)}</td>
      <td style="${W};color:#0d7a44">${h(i.p)}</td>
      <td style="${W};color:#c2283b">${h(i.a)}</td>
      <td style="${W};color:#b07809">${h(i.e)}</td>
      <td style="${W};color:#7c3aed">${h(i.s)}</td>
      <td style="${W}">${B(n(i))}</td>
    </tr>`}).join(``),i=t(e.flatMap(e=>e.students)),a=`<tr style="background:#faf3dd">
    <td style="${W};width:34px;border-top:2px solid ${P}"></td>
    <td style="${W};text-align:right;font-weight:800;color:${N};border-top:2px solid ${P}">المدرسة كلها</td>
    <td style="${W};font-weight:800;color:${N};border-top:2px solid ${P}">${h(e.reduce((e,t)=>e+t.students.length,0))}</td>
    <td style="${W};font-weight:800;color:#0d7a44;border-top:2px solid ${P}">${h(i.p)}</td>
    <td style="${W};font-weight:800;color:#c2283b;border-top:2px solid ${P}">${h(i.a)}</td>
    <td style="${W};font-weight:800;color:#b07809;border-top:2px solid ${P}">${h(i.e)}</td>
    <td style="${W};font-weight:800;color:#7c3aed;border-top:2px solid ${P}">${h(i.s)}</td>
    <td style="${W};border-top:2px solid ${P}">${B(n(i))}</td>
  </tr>`;return`<div style="font-family:'Alexandria';font-weight:800;font-size:13.5px;color:${N};margin:16px 40px 0;display:flex;align-items:center;gap:8px"><span style="display:inline-block;width:5px;height:18px;border-radius:4px;background:linear-gradient(180deg,#f3d97e,#a8842a)"></span>ملخص الفصول</div>`+G(`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
    <thead><tr>
      <th style="${U};width:34px">م</th><th style="${U};text-align:right">الفصل</th>
      <th style="${U};width:56px">الطلاب</th><th style="${U};width:64px">حضور<br/><span style="font-weight:600;font-size:9px">(حصص)</span></th>
      <th style="${U};width:64px">غياب<br/><span style="font-weight:600;font-size:9px">(حصص)</span></th>
      <th style="${U};width:56px">أذونات</th><th style="${U};width:56px">تزويغ</th>
      <th style="${U};width:64px">المواظبة</th>
    </tr></thead><tbody>${r}${a}</tbody></table>`)}async function ee(e,t){let{from:n,to:r}=e[0],i={ok:!0,from:n,to:r,class:null,students:[]},a=e.reduce((e,t)=>e+t.students.length,0);await Y([K(H(i,`تقرير الحضور والغياب`,`المدرسة كلها — ${h(e.length)} فصول، ${h(a)} طالب`)+Q(e)),...e.flatMap(X)],`تقرير-حضور-المدرسة-${n}_${r}.pdf`,t)}async function te(e,t){let n=q(t),r=Object.keys(t.days||{}).sort(),i=new Set;r.forEach(e=>Object.keys(t.days[e]).forEach(e=>i.add(+e)));let a=[...i].sort((e,t)=>e-t),o=a.length?a:Array.from({length:7},(e,t)=>t+1),s=r.map((e,n)=>{let r=t.days[e];return`<tr style="background:${n%2?`#f8fafd`:`#fff`}">
      <td style="${W};text-align:right;font-weight:700">${M(e)}</td>
      ${o.map(e=>`<td style="${W}">${r[e]?z(r[e]):`<span style="color:#c6cedd">—</span>`}</td>`).join(``)}
    </tr>`}).join(``),c=(e,t,n,r)=>`<div style="flex:1;background:${r};border:1px solid ${L};border-radius:14px;padding:10px 4px;text-align:center">
       <div style="font-size:18px;font-weight:800;color:${n};line-height:1.6">${t}</div>
       <div style="font-size:10px;color:${I};font-weight:700;margin-top:1px">${e}</div>
     </div>`;await Y([K(H(e,`كشف حضور طالب`,``)+`
    <div style="margin:16px 40px 0;background:linear-gradient(135deg,#1d3c74,#0e2144 70%);color:#fff;border-radius:16px;padding:16px 20px;display:flex;align-items:center;gap:12px;box-shadow:0 10px 24px -14px rgba(14,33,68,.5)">
      <div style="flex:1">
        <div style="font-family:'Alexandria';font-weight:800;font-size:17px">${k(t.name)}</div>
        <div style="font-size:10.5px;opacity:.78;font-weight:600;margin-top:3px">الكود: ${k(t.code)}${t.row_no?` &nbsp;•&nbsp; رقم الجلوس: ${h(t.row_no)}`:``}</div>
      </div>
      <div style="text-align:center;background:rgba(255,255,255,.08);border:1.5px solid ${P};border-radius:14px;padding:8px 16px">
        <div dir="ltr" style="font-size:20px;font-weight:800;color:${P};line-height:1.5">${n===null?`—`:h(n)+`٪`}</div>
        <div style="font-size:9px;opacity:.8;font-weight:700">المواظبة</div>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin:12px 40px 0">
      ${c(`أيام حضور`,h(t.present_days),`#0d7a44`,`#f2faf5`)}
      ${c(`أيام غياب`,h(t.absent_days),`#c2283b`,`#fdf4f5`)}
      ${c(`أذونات`,h(t.excused),`#b07809`,`#fdf9ec`)}
      ${c(`تزويغ`,h(t.skipping),`#7c3aed`,`#f7f3fe`)}
    </div>
    ${r.length?G(`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
      <thead><tr><th style="${U};text-align:right">اليوم</th>${o.map(e=>`<th style="${U};width:${Math.floor(420/o.length)}px">${m[e-1]||h(e)}</th>`).join(``)}</tr></thead>
      <tbody>${s}</tbody></table>`):`<div style="text-align:center;color:${I};font-weight:700;padding:40px 0">لا توجد تسجيلات في هذه المدة</div>`}`)],`كشف-حضور-${t.code}-${e.from}_${e.to}.pdf`)}var $=n();function ne({onExpired:e}){let[n,r]=(0,S.useState)([]),[i,d]=(0,S.useState)(`class`),[f,p]=(0,S.useState)(``),[m,v]=(0,S.useState)(g(new Date(Date.now()-2592e6))),[b,C]=(0,S.useState)(g()),[w,T]=(0,S.useState)(null),[E,D]=(0,S.useState)(``),[O,k]=(0,S.useState)(``),[A,j]=(0,S.useState)(``),M=(0,S.useCallback)(t=>t instanceof o?(e(),!0):(D(t.message),!1),[e]);(0,S.useEffect)(()=>{s().then(e=>{r(e),e.length&&p(e[0].id)}).catch(M)},[M]);let N=(0,S.useRef)(0);(0,S.useEffect)(()=>{if(!f||i===`school`)return;let e=++N.current;T(null),D(``),k(`load`),c(f,m,b).then(t=>{e===N.current&&(T(t),k(``))}).catch(t=>{e===N.current&&(k(``),M(t))})},[f,m,b,i,M]);let P=(e,t)=>j(`تجهيز صفحة ${h(e)} من ${h(t)}…`),F=async()=>{if(w&&!O){k(`class`),j(``);try{await Z(w,P)}catch(e){M(e)}finally{k(``),j(``)}}},I=async e=>{if(!w||O)return;let t=w.students.find(t=>t.id===e);if(t){k(e),j(``);try{await te(w,t)}catch(e){M(e)}finally{k(``),j(``)}}},L=async()=>{if(n.length&&!O){k(`school`),D(``),j(``);try{let e=[];for(let t=0;t<n.length;t++)j(`تحميل بيانات الفصول… ${h(t+1)} من ${h(n.length)}`),e.push(await c(n[t].id,m,b));await ee(e,P)}catch(e){M(e)}finally{k(``),j(``)}}},R=n.find(e=>e.id===f),z=(e,t,n)=>(0,$.jsxs)(`button`,{onClick:()=>d(e),className:`flex-1 !rounded-2xl !py-3 !text-[12.5px] font-extrabold flex items-center justify-center gap-1.5 transition-all ${i===e?`btn-gold`:`soft t2`}`,"aria-pressed":i===e,children:[(0,$.jsx)(n,{className:`w-4 h-4`}),` `,t]});return(0,$.jsxs)(`div`,{className:`space-y-4 w-full`,children:[(0,$.jsxs)(`div`,{className:`page-head`,children:[(0,$.jsx)(`div`,{className:`ph-title`,children:`تقارير PDF`}),(0,$.jsx)(`div`,{className:`ph-sub`,children:`كشوف حضور جاهزة للطباعة (A4) — بتتجهز على جهازك ومفيش نسخة بتتخزن على الإنترنت`})]}),(0,$.jsxs)(t.div,{initial:{y:14,opacity:0},animate:{y:0,opacity:1},className:`card p-4 md:p-5`,children:[(0,$.jsxs)(`div`,{className:`grid grid-cols-3 gap-2 mb-4`,role:`radiogroup`,"aria-label":`نطاق التقرير`,children:[z(`school`,`المدرسة كلها`,a),z(`class`,`فصل واحد`,u),z(`student`,`طالب واحد`,x)]}),(0,$.jsxs)(`div`,{className:`soft rounded-2xl p-3 mb-4`,children:[(0,$.jsx)(`div`,{className:`text-[12px] font-extrabold t1 mb-2`,children:`المدة`}),(0,$.jsxs)(`div`,{className:`flex flex-wrap gap-2 items-center`,children:[(0,$.jsxs)(`label`,{className:`text-[11px] font-bold t3`,children:[`من`,(0,$.jsx)(`input`,{type:`date`,value:m,max:b,onChange:e=>v(e.target.value),className:`input !py-2 !px-3 !text-[12px] !rounded-xl mr-1`,dir:`ltr`})]}),(0,$.jsxs)(`label`,{className:`text-[11px] font-bold t3`,children:[`إلى`,(0,$.jsx)(`input`,{type:`date`,value:b,min:m,max:g(),onChange:e=>C(e.target.value),className:`input !py-2 !px-3 !text-[12px] !rounded-xl mr-1`,dir:`ltr`})]}),(0,$.jsx)(`span`,{className:`text-[10px] font-bold t3`,children:`(حد أقصى ٩٢ يوم)`})]})]}),E&&(0,$.jsx)(`div`,{className:`bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-300 text-[13px] font-bold rounded-2xl p-3 mb-3`,children:E}),i===`school`&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`button`,{onClick:L,disabled:!n.length||O!==``,className:`btn-gold w-full lg:max-w-2xl lg:mx-auto !py-3.5 !text-[14px]`,children:[O===`school`?(0,$.jsx)(y,{className:`w-4 h-4 animate-spin`}):(0,$.jsx)(l,{className:`w-5 h-5`}),O===`school`?`جاري تجهيز الملف…`:`تقرير المدرسة كلها — ${h(n.length)} فصول`]}),O===`school`&&A&&(0,$.jsx)(`div`,{className:`text-center text-[12px] font-bold t3 mt-2`,"aria-live":`polite`,children:A}),(0,$.jsx)(`p`,{className:`text-[11px] font-bold t3 mt-3 text-center`,children:`ملف واحد فيه ملخص المدرسة + قسم لكل فصل. بياخد وقت أطول شوية لأنه بيتجهز صفحة صفحة على جهازك.`})]}),i===`class`&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`div`,{className:`mb-4`,children:(0,$.jsx)(_,{classes:n,value:f,onChange:p,counts:Object.fromEntries(n.map(e=>[e.id,e.student_count]))})}),(0,$.jsxs)(`button`,{onClick:F,disabled:!w||O!==``,className:`btn-gold w-full lg:max-w-2xl lg:mx-auto !py-3.5 !text-[14px]`,children:[O===`class`?(0,$.jsx)(y,{className:`w-4 h-4 animate-spin`}):(0,$.jsx)(l,{className:`w-5 h-5`}),O===`class`?`جاري تجهيز الملف…`:`تقرير الفصل كاملًا${R?` — ${R.name}`:``}`]}),O===`class`&&A&&(0,$.jsx)(`div`,{className:`text-center text-[12px] font-bold t3 mt-2`,"aria-live":`polite`,children:A})]}),i===`student`&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`div`,{className:`mb-4`,children:(0,$.jsx)(_,{classes:n,value:f,onChange:p,counts:Object.fromEntries(n.map(e=>[e.id,e.student_count]))})}),O===`load`&&(0,$.jsx)(`div`,{className:`space-y-2 py-1`,"aria-busy":`true`,children:[0,1,2,3].map(e=>(0,$.jsx)(`div`,{className:`skl h-[48px]`,style:{opacity:1-e*.16}},e))}),w&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`div`,{className:`h-sec`,children:[(0,$.jsx)(u,{className:`w-4 h-4 text-navy dark:text-gold`}),` كشف طالب لوحده `,(0,$.jsxs)(`span`,{className:`h-note`,children:[h(w.students.length),` طالب`]})]}),(0,$.jsxs)(`div`,{className:`space-y-2`,children:[w.students.map((e,t)=>(0,$.jsxs)(`div`,{className:`card !rounded-2xl p-3 flex items-center gap-2.5`,children:[(0,$.jsx)(`span`,{className:`text-[11px] t3 font-bold w-5`,children:h(t+1)}),(0,$.jsx)(`span`,{className:`font-extrabold text-[13px] t1 flex-1 truncate`,children:e.name}),(0,$.jsxs)(`button`,{onClick:()=>I(e.id),disabled:O!==``,className:`btn-navy !py-2 !px-3 !text-[11px] !rounded-xl`,children:[O===e.id?(0,$.jsx)(y,{className:`w-3.5 h-3.5 animate-spin`}):(0,$.jsx)(l,{className:`w-3.5 h-3.5`}),O===e.id?`لحظة…`:`كشف PDF`]})]},e.id)),w.students.length===0&&(0,$.jsx)(`p`,{className:`text-center text-sm font-bold t3 py-8`,children:`مفيش طلاب في الفصل ده لسه.`})]})]})]})]})]})}export{ne as default};