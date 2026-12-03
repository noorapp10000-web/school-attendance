import{A as e,I as t,L as n,N as r,P as i,a,h as o,s,w as c,z as l}from"./index-DWnejRvu.js";import{t as u}from"./users-BKPqPUsh.js";import{c as d,i as f,n as p,r as m,s as h,u as g}from"./data-CmdAe-iU.js";import{t as _}from"./ClassPicker-CEZ1SWI0.js";import{t as v}from"./DateSel-WjqsotuX.js";var y={name:`loader-circle`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]],aliases:[`loader-2`]};y.node;var b=r(y),x={name:`user`,size:24,node:[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]};x.node;var S=r(x),C=l(n(),1),w=`/school-attendance/`,T=new Map;function E(e){let t=T.get(e);return t||(t=new Promise((t,n)=>{let r=document.createElement(`script`);r.src=e,r.onload=()=>t(),r.onerror=()=>n(Error(`تعذر تحميل مكون التصدير`)),document.head.appendChild(r)}),T.set(e,t)),t}async function D(){if(await Promise.all([E(w+`vendor/dom-to-image-more.min.js`),E(w+`vendor/jspdf.umd.min.js`)]),!window.jspdf?.jsPDF||!window.domtoimage)throw Error(`تعذر تجهيز مكون التصدير`);return{jsPDF:window.jspdf.jsPDF,domtoimage:window.domtoimage}}var O=794,k=1123,A=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),j=e=>e.grade>=1&&e.grade<=3&&e.section>=1&&e.section<=20?`${e.name} (${d(e.grade,e.section)})`:e.name,M=e=>{let t=new Date(e+`T12:00:00`);return`${f[t.getDay()]} ${h(t.getDate())} ${p[t.getMonth()]} ${h(t.getFullYear())}`},N=e=>{let t=new Date(e+`T12:00:00`);return`${f[t.getDay()]} ${h(t.getDate())}/${h(t.getMonth()+1)}`},P=`#0e2144`,F=`#d4af37`,I=`#16243f`,L=`#7c8aa5`,R=`#e5eaf3`,z={p:{fg:`#0d7a44`,bg:`#e2f6ec`,t:`ح`},a:{fg:`#c2283b`,bg:`#fde7ea`,t:`غ`},e:{fg:`#b07809`,bg:`#fdf2d7`,t:`إ`},s:{fg:`#7c3aed`,bg:`#f0e8fd`,t:`ت`},x:{fg:L,bg:`#eef2f8`,t:`—`}},B=e=>{let t=z[e]||z.x;return`<span style="display:inline-block;min-width:22px;padding:2px 5px;border-radius:7px;background:${t.bg};color:${t.fg};font-weight:800;font-size:11px;text-align:center">${t.t}</span>`};function V(e){return e===null?`<span style="color:#b7c1d4">—</span>`:`<span dir="ltr" style="display:inline-block;min-width:46px;padding:2px 6px;border-radius:999px;background:${e>=85?`#e2f6ec`:e>=70?`#fdf2d7`:`#fde7ea`};color:${e>=85?`#0d7a44`:e>=70?`#b07809`:`#c2283b`};font-weight:800;font-size:11px">${h(e)}٪</span>`}var H=`
  font-family:'Cairo','Alexandria',sans-serif; direction:rtl; color:${I};
  background:#fff; width:${O}px; box-sizing:border-box;
  line-height:1.8; word-spacing:normal; letter-spacing:normal;
`;function U(e,t,n){let r=e.class?A(j(e.class)):``;return`
  <div style="background:linear-gradient(135deg,#1d3c74 0%,#0e2144 55%,#081630 100%);color:#fff;padding:24px 40px 18px;display:flex;align-items:center;gap:16px;border-bottom:4px solid ${F}">
    <div style="width:76px;height:76px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 0 0 3px ${F}, 0 6px 16px rgba(0,0,0,.35)">
      <img src="${w}logo-256.webp" style="width:64px;height:64px;object-fit:contain" crossorigin="anonymous" />
    </div>
    <div style="flex:1;min-width:0">
      <div style="font-family:'Aref Ruqaa';font-weight:700;font-size:25px;line-height:1.7;color:#ffffff">مدرسة علي سليمان الثانوية بنين</div>
      <div style="font-size:11px;color:#c3cfec;font-weight:600;margin-top:2px">إدارة جنوب التعليمية — محافظة بورسعيد &nbsp;•&nbsp; بوابة الحضور والغياب</div>
    </div>
    <div style="text-align:left;flex-shrink:0;white-space:nowrap">
      <div style="font-family:'Alexandria';font-weight:800;font-size:16.5px;color:${F}">${A(t)}</div>
      <div style="font-size:11px;color:#c3cfec;font-weight:600;margin-top:3px">${A(n)}</div>
      ${r?`<div style="display:inline-block;font-size:10.5px;color:#0e2144;font-weight:800;margin-top:5px;background:${F};border-radius:999px;padding:2px 10px">${r}</div>`:``}
    </div>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:${L};font-weight:700;padding:10px 40px 0">
    <span style="white-space:nowrap"><span style="color:${F}">●</span> المدة: ${M(e.from)} — ${M(e.to)}</span>
    <span style="white-space:nowrap"><span style="color:${F}">●</span> تاريخ الإصدار: ${M(new Date().toISOString().slice(0,10))}</span>
  </div>`}var W=`background:${P};color:#fff;font-weight:800;font-size:11.5px;padding:9px 6px;text-align:center;line-height:1.9`,G=`padding:7px 6px;font-size:11.5px;font-weight:700;text-align:center;border-bottom:1px solid ${R};line-height:1.9`,K=e=>`<div style="border:1px solid ${R};border-radius:14px;overflow:hidden;margin:14px 40px 0">${e}</div>`;function q(e){return`<div style="${H}height:${k}px;display:flex;flex-direction:column">${e}
    <div style="margin:auto 40px 0;padding-top:10px">
      <div style="font-size:9px;color:${L};font-weight:600;text-align:center;line-height:1.9">
        ح = حاضر &nbsp;•&nbsp; غ = غائب &nbsp;•&nbsp; إ = إذن &nbsp;•&nbsp; ت = تزويغ &nbsp;•&nbsp; نسبة المواظبة = حصص الحضور من إجمالي الحصص المسجلة (يوم الغياب = ${h(7)} حصص) &nbsp;•&nbsp; — = لا توجد حصص مسجلة في المدة
      </div>
      <div style="border-top:2px solid ${F};margin-top:8px;padding:8px 2px 14px;display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:9.5px;color:${L};font-weight:700">بوابة الحضور والغياب — مدرسة علي سليمان الثانوية بنين</span>
        <span style="font-size:10px;color:${P};font-weight:800">صفحة {{PAGE}} من {{PAGES}}</span>
      </div>
    </div>
  </div>`}function J(e){let t=e.absent_days*7+e.excused+e.skipping+e.present;return t?Math.round(100*e.present/t):null}function Y(e,t){return K(`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
    <thead><tr>
      <th style="${W};width:34px">م</th><th style="${W};text-align:right">اسم الطالب</th>
      <th style="${W};width:64px">الكود</th><th style="${W};width:56px">حضور<br/><span style="font-weight:600;font-size:9px">(أيام)</span></th>
      <th style="${W};width:56px">غياب<br/><span style="font-weight:600;font-size:9px">(أيام)</span></th>
      <th style="${W};width:52px">أذونات</th><th style="${W};width:52px">تزويغ</th>
      <th style="${W};width:64px">المواظبة</th>
    </tr></thead><tbody>${e.map((e,n)=>`<tr style="background:${n%2?`#f8fafd`:`#fff`}">
      <td style="${G};width:34px;color:${L}">${h(t+n+1)}</td>
      <td style="${G};text-align:right;font-weight:800">${A(e.name)}</td>
      <td style="${G};color:${L}">${A(e.code)}</td>
      <td style="${G};color:#0d7a44">${h(e.present_days)}</td>
      <td style="${G};color:#c2283b">${h(e.absent_days)}</td>
      <td style="${G};color:#b07809">${h(e.excused)}</td>
      <td style="${G};color:#7c3aed">${h(e.skipping)}</td>
      <td style="${G}">${V(J(e))}</td>
    </tr>`).join(``)}</tbody></table>`)}async function X(e,t,n){let{jsPDF:r,domtoimage:i}=await D();await document.fonts.ready;let a=new r({orientation:`p`,unit:`pt`,format:`a4`,compress:!0}),o=document.createElement(`div`);o.style.cssText=`position:fixed;left:-10000px;top:0;pointer-events:none`,document.body.appendChild(o);try{for(let t=0;t<e.length;t++){o.innerHTML=e[t].replaceAll(`{{PAGE}}`,h(t+1)).replaceAll(`{{PAGES}}`,h(e.length));let r=o.firstElementChild;await document.fonts.ready;let s=await i.toPng(r,{pixelRatio:2,bgcolor:`#ffffff`,width:O});t>0&&a.addPage(),a.addImage(s,`PNG`,0,0,595.28,841.89,void 0,`FAST`),n?.(t+1,e.length),await new Promise(e=>setTimeout(e,30))}}finally{o.remove()}a.save(t)}function Z(e){let t=[],n=0;for(;n<e.students.length;){let r=t.length===0?17:22;t.push(e.students.slice(n,n+r)),n+=r}return t.length||t.push([]),t.map((t,n)=>q(U(e,`تقرير الحضور والغياب`,n===0?`عدد الطلاب: ${h(e.students.length)}`:`تابع`)+Y(t,n===0?0:17+(n-1)*22)))}async function Q(e,t){let n=e.class&&e.class.grade>=1&&e.class.grade<=3?d(e.class.grade,e.class.section).replace(/[\u200e\u200f]/g,``):`class`;await X(Z(e),`تقرير-حضور-${n}-${e.from}_${e.to}.pdf`,t)}function ee(e){let t=e=>e.reduce((e,t)=>({p:e.p+t.present,a:e.a+t.absent_days*7,e:e.e+t.excused,s:e.s+t.skipping}),{p:0,a:0,e:0,s:0}),n=e=>{let t=e.p+e.a+e.e+e.s;return t?Math.round(100*e.p/t):null},r=e.map((e,r)=>{let i=t(e.students);return`<tr style="background:${r%2?`#f8fafd`:`#fff`}">
      <td style="${G};width:34px;color:${L}">${h(r+1)}</td>
      <td style="${G};text-align:right;font-weight:800">${e.class?A(j(e.class)):`—`}</td>
      <td style="${G};color:${L}">${h(e.students.length)}</td>
      <td style="${G};color:#0d7a44">${h(i.p)}</td>
      <td style="${G};color:#c2283b">${h(i.a)}</td>
      <td style="${G};color:#b07809">${h(i.e)}</td>
      <td style="${G};color:#7c3aed">${h(i.s)}</td>
      <td style="${G}">${V(n(i))}</td>
    </tr>`}).join(``),i=t(e.flatMap(e=>e.students)),a=`<tr style="background:#faf3dd">
    <td style="${G};width:34px;border-top:2px solid ${F}"></td>
    <td style="${G};text-align:right;font-weight:800;color:${P};border-top:2px solid ${F}">المدرسة كلها</td>
    <td style="${G};font-weight:800;color:${P};border-top:2px solid ${F}">${h(e.reduce((e,t)=>e+t.students.length,0))}</td>
    <td style="${G};font-weight:800;color:#0d7a44;border-top:2px solid ${F}">${h(i.p)}</td>
    <td style="${G};font-weight:800;color:#c2283b;border-top:2px solid ${F}">${h(i.a)}</td>
    <td style="${G};font-weight:800;color:#b07809;border-top:2px solid ${F}">${h(i.e)}</td>
    <td style="${G};font-weight:800;color:#7c3aed;border-top:2px solid ${F}">${h(i.s)}</td>
    <td style="${G};border-top:2px solid ${F}">${V(n(i))}</td>
  </tr>`;return`<div style="font-family:'Alexandria';font-weight:800;font-size:13.5px;color:${P};margin:16px 40px 0;display:flex;align-items:center;gap:8px"><span style="display:inline-block;width:5px;height:18px;border-radius:4px;background:linear-gradient(180deg,#f3d97e,#a8842a)"></span>ملخص الفصول</div>`+K(`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
    <thead><tr>
      <th style="${W};width:34px">م</th><th style="${W};text-align:right">الفصل</th>
      <th style="${W};width:56px">الطلاب</th><th style="${W};width:64px">حضور<br/><span style="font-weight:600;font-size:9px">(حصص)</span></th>
      <th style="${W};width:64px">غياب<br/><span style="font-weight:600;font-size:9px">(حصص)</span></th>
      <th style="${W};width:56px">أذونات</th><th style="${W};width:56px">تزويغ</th>
      <th style="${W};width:64px">المواظبة</th>
    </tr></thead><tbody>${r}${a}</tbody></table>`)}async function te(e,t){let{from:n,to:r}=e[0],i={ok:!0,from:n,to:r,class:null,students:[]},a=e.reduce((e,t)=>e+t.students.length,0);await X([q(U(i,`تقرير الحضور والغياب`,`المدرسة كلها — ${h(e.length)} فصول، ${h(a)} طالب`)+ee(e)),...e.flatMap(Z)],`تقرير-حضور-المدرسة-${n}_${r}.pdf`,t)}async function ne(e,t){let n=J(t),r=Object.keys(t.days||{}).sort(),i=new Set;r.forEach(e=>Object.keys(t.days[e]).forEach(e=>i.add(+e)));let a=[...i].sort((e,t)=>e-t),o=a.length?a:Array.from({length:7},(e,t)=>t+1),s=r.map((e,n)=>{let r=t.days[e];return`<tr style="background:${n%2?`#f8fafd`:`#fff`}">
      <td style="${G};text-align:right;font-weight:700">${N(e)}</td>
      ${o.map(e=>`<td style="${G}">${r[e]?B(r[e]):`<span style="color:#c6cedd">—</span>`}</td>`).join(``)}
    </tr>`}).join(``),c=(e,t,n,r)=>`<div style="flex:1;background:${r};border:1px solid ${R};border-radius:14px;padding:10px 4px;text-align:center">
       <div style="font-size:18px;font-weight:800;color:${n};line-height:1.6">${t}</div>
       <div style="font-size:10px;color:${L};font-weight:700;margin-top:1px">${e}</div>
     </div>`;await X([q(U(e,`كشف حضور طالب`,``)+`
    <div style="margin:16px 40px 0;background:linear-gradient(135deg,#1d3c74,#0e2144 70%);color:#fff;border-radius:16px;padding:16px 20px;display:flex;align-items:center;gap:12px;box-shadow:0 10px 24px -14px rgba(14,33,68,.5)">
      <div style="flex:1">
        <div style="font-family:'Alexandria';font-weight:800;font-size:17px">${A(t.name)}</div>
        <div style="font-size:10.5px;opacity:.78;font-weight:600;margin-top:3px">الكود: ${A(t.code)}${t.row_no?` &nbsp;•&nbsp; رقم الجلوس: ${h(t.row_no)}`:``}</div>
      </div>
      <div style="text-align:center;background:rgba(255,255,255,.08);border:1.5px solid ${F};border-radius:14px;padding:8px 16px">
        <div dir="ltr" style="font-size:20px;font-weight:800;color:${F};line-height:1.5">${n===null?`—`:h(n)+`٪`}</div>
        <div style="font-size:9px;opacity:.8;font-weight:700">المواظبة</div>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin:12px 40px 0">
      ${c(`أيام حضور`,h(t.present_days),`#0d7a44`,`#f2faf5`)}
      ${c(`أيام غياب`,h(t.absent_days),`#c2283b`,`#fdf4f5`)}
      ${c(`أذونات`,h(t.excused),`#b07809`,`#fdf9ec`)}
      ${c(`تزويغ`,h(t.skipping),`#7c3aed`,`#f7f3fe`)}
    </div>
    ${r.length?K(`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
      <thead><tr><th style="${W};text-align:right">اليوم</th>${o.map(e=>`<th style="${W};width:${Math.floor(420/o.length)}px">${m[e-1]||h(e)}</th>`).join(``)}</tr></thead>
      <tbody>${s}</tbody></table>`):`<div style="text-align:center;color:${L};font-weight:700;padding:40px 0">لا توجد تسجيلات في هذه المدة</div>`}`)],`كشف-حضور-${t.code}-${e.from}_${e.to}.pdf`)}var $=t();function re({onExpired:t}){let[n,r]=(0,C.useState)([]),[l,d]=(0,C.useState)(`class`),[f,p]=(0,C.useState)(``),[m,y]=(0,C.useState)(g(new Date(Date.now()-2592e6))),[x,w]=(0,C.useState)(g()),[T,E]=(0,C.useState)(null),[D,O]=(0,C.useState)(``),[k,A]=(0,C.useState)(``),[j,M]=(0,C.useState)(``),N=(0,C.useCallback)(e=>e instanceof a?(t(),!0):(O(e.message),!1),[t]);(0,C.useEffect)(()=>{s().then(e=>{r(e),e.length&&p(e[0].id)}).catch(N)},[N]);let P=(0,C.useRef)(0);(0,C.useEffect)(()=>{if(!f||l===`school`)return;let e=++P.current;E(null),O(``),A(`load`),o(f,m,x).then(t=>{e===P.current&&(E(t),A(``))}).catch(t=>{e===P.current&&(A(``),N(t))})},[f,m,x,l,N]);let F=(e,t)=>M(`تجهيز صفحة ${h(e)} من ${h(t)}…`),I=async()=>{if(T&&!k){A(`class`),M(``);try{await Q(T,F)}catch(e){N(e)}finally{A(``),M(``)}}},L=async e=>{if(!T||k)return;let t=T.students.find(t=>t.id===e);if(t){A(e),M(``);try{await ne(T,t)}catch(e){N(e)}finally{A(``),M(``)}}},R=async()=>{if(n.length&&!k){A(`school`),O(``),M(``);try{let e=[];for(let t=0;t<n.length;t++)M(`تحميل بيانات الفصول… ${h(t+1)} من ${h(n.length)}`),e.push(await o(n[t].id,m,x));await te(e,F)}catch(e){N(e)}finally{A(``),M(``)}}},z=n.find(e=>e.id===f),B=(e,t,n)=>(0,$.jsxs)(`button`,{onClick:()=>d(e),className:`flex-1 !rounded-2xl !py-3 !text-[12.5px] font-extrabold flex items-center justify-center gap-1.5 transition-all ${l===e?`btn-gold`:`soft t2`}`,"aria-pressed":l===e,children:[(0,$.jsx)(n,{className:`w-4 h-4`}),` `,t]});return(0,$.jsxs)(`div`,{className:`space-y-4 w-full`,children:[(0,$.jsxs)(`div`,{className:`page-head`,children:[(0,$.jsx)(`div`,{className:`ph-title`,children:`تقارير PDF`}),(0,$.jsx)(`div`,{className:`ph-sub`,children:`كشوف حضور جاهزة للطباعة (A4) — بتتجهز على جهازك ومفيش نسخة بتتخزن على الإنترنت`})]}),(0,$.jsxs)(i.div,{initial:{y:14,opacity:0},animate:{y:0,opacity:1},className:`card p-4 md:p-5`,children:[(0,$.jsxs)(`div`,{className:`grid grid-cols-3 gap-2 mb-4`,role:`radiogroup`,"aria-label":`نطاق التقرير`,children:[B(`school`,`المدرسة كلها`,c),B(`class`,`فصل واحد`,u),B(`student`,`طالب واحد`,S)]}),(0,$.jsxs)(`div`,{className:`soft rounded-2xl p-3 mb-4`,children:[(0,$.jsx)(`div`,{className:`text-[12px] font-extrabold t1 mb-2`,children:`المدة`}),(0,$.jsxs)(`div`,{className:`flex flex-wrap gap-2 items-center`,children:[(0,$.jsxs)(`label`,{className:`text-[11px] font-bold t3 flex items-center gap-1`,children:[`من`,(0,$.jsx)(v,{value:m,onChange:y})]}),(0,$.jsxs)(`label`,{className:`text-[11px] font-bold t3 flex items-center gap-1`,children:[`إلى`,(0,$.jsx)(v,{value:x,onChange:w})]}),(0,$.jsx)(`span`,{className:`text-[10px] font-bold t3`,children:`(حد أقصى ٩٢ يوم)`})]})]}),D&&(0,$.jsx)(`div`,{className:`bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-300 text-[13px] font-bold rounded-2xl p-3 mb-3`,children:D}),l===`school`&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`button`,{onClick:R,disabled:!n.length||k!==``,className:`btn-gold w-full lg:max-w-2xl lg:mx-auto !py-3.5 !text-[14px]`,children:[k===`school`?(0,$.jsx)(b,{className:`w-4 h-4 animate-spin`}):(0,$.jsx)(e,{className:`w-5 h-5`}),k===`school`?`جاري تجهيز الملف…`:`تقرير المدرسة كلها — ${h(n.length)} فصول`]}),k===`school`&&j&&(0,$.jsx)(`div`,{className:`text-center text-[12px] font-bold t3 mt-2`,"aria-live":`polite`,children:j}),(0,$.jsx)(`p`,{className:`text-[11px] font-bold t3 mt-3 text-center`,children:`ملف واحد فيه ملخص المدرسة + قسم لكل فصل. بياخد وقت أطول شوية لأنه بيتجهز صفحة صفحة على جهازك.`})]}),l===`class`&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`div`,{className:`mb-4`,children:(0,$.jsx)(_,{classes:n,value:f,onChange:p,counts:Object.fromEntries(n.map(e=>[e.id,e.student_count]))})}),(0,$.jsxs)(`button`,{onClick:I,disabled:!T||k!==``,className:`btn-gold w-full lg:max-w-2xl lg:mx-auto !py-3.5 !text-[14px]`,children:[k===`class`?(0,$.jsx)(b,{className:`w-4 h-4 animate-spin`}):(0,$.jsx)(e,{className:`w-5 h-5`}),k===`class`?`جاري تجهيز الملف…`:`تقرير الفصل كاملًا${z?` — ${z.name}`:``}`]}),k===`class`&&j&&(0,$.jsx)(`div`,{className:`text-center text-[12px] font-bold t3 mt-2`,"aria-live":`polite`,children:j})]}),l===`student`&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(`div`,{className:`mb-4`,children:(0,$.jsx)(_,{classes:n,value:f,onChange:p,counts:Object.fromEntries(n.map(e=>[e.id,e.student_count]))})}),k===`load`&&(0,$.jsx)(`div`,{className:`space-y-2 py-1`,"aria-busy":`true`,children:[0,1,2,3].map(e=>(0,$.jsx)(`div`,{className:`skl h-[48px]`,style:{opacity:1-e*.16}},e))}),T&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`div`,{className:`h-sec`,children:[(0,$.jsx)(u,{className:`w-4 h-4 text-navy dark:text-gold`}),` كشف طالب لوحده `,(0,$.jsxs)(`span`,{className:`h-note`,children:[h(T.students.length),` طالب`]})]}),(0,$.jsxs)(`div`,{className:`space-y-2`,children:[T.students.map((t,n)=>(0,$.jsxs)(`div`,{className:`card !rounded-2xl p-3 flex items-center gap-2.5`,children:[(0,$.jsx)(`span`,{className:`text-[11px] t3 font-bold w-5`,children:h(n+1)}),(0,$.jsx)(`span`,{className:`font-extrabold text-[13px] t1 flex-1 truncate`,children:t.name}),(0,$.jsxs)(`button`,{onClick:()=>L(t.id),disabled:k!==``,className:`btn-navy !py-2 !px-3 !text-[11px] !rounded-xl`,children:[k===t.id?(0,$.jsx)(b,{className:`w-3.5 h-3.5 animate-spin`}):(0,$.jsx)(e,{className:`w-3.5 h-3.5`}),k===t.id?`لحظة…`:`كشف PDF`]})]},t.id)),T.students.length===0&&(0,$.jsx)(`p`,{className:`text-center text-sm font-bold t3 py-8`,children:`مفيش طلاب في الفصل ده لسه.`})]})]})]})]})]})}export{re as default};