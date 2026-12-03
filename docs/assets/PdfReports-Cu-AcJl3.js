import{B as e,F as t,L as n,P as r,R as i,T as a,a as o,c as s,g as c,j as l}from"./index-o_6jXCFi.js";import{t as u}from"./users-DWgtj42H.js";import{c as d,i as f,n as p,r as m,s as h,u as g}from"./data-CmdAe-iU.js";import{t as _}from"./ClassPicker-AJQTcShx.js";var v={name:`loader-circle`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]],aliases:[`loader-2`]};v.node;var y=r(v),b={name:`user`,size:24,node:[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]};b.node;var x=r(b),S=e(i(),1),C=`/school-attendance/`,w=new Map;function T(e){let t=w.get(e);return t||(t=new Promise((t,n)=>{let r=document.createElement(`script`);r.src=e,r.onload=()=>t(),r.onerror=()=>n(Error(`تعذر تحميل مكون التصدير`)),document.head.appendChild(r)}),w.set(e,t)),t}async function E(){if(await Promise.all([T(C+`vendor/dom-to-image-more.min.js`),T(C+`vendor/jspdf.umd.min.js`)]),!window.jspdf?.jsPDF||!window.domtoimage)throw Error(`تعذر تجهيز مكون التصدير`);return{jsPDF:window.jspdf.jsPDF,domtoimage:window.domtoimage}}var D=794,O=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),k=e=>e.grade>=1&&e.grade<=3&&e.section>=1&&e.section<=20?`${e.name} (${d(e.grade,e.section)})`:e.name,A=e=>{let t=new Date(e+`T12:00:00`);return`${f[t.getDay()]} ${h(t.getDate())} ${p[t.getMonth()]} ${h(t.getFullYear())}`},j=e=>{let t=new Date(e+`T12:00:00`);return`${f[t.getDay()]} ${h(t.getDate())}/${h(t.getMonth()+1)}`},M=`#0e2144`,N=`#d4af37`,P=`#16243f`,F=`#8494b2`,I={p:{fg:`#0d7a44`,bg:`#e2f6ec`,t:`ح`},a:{fg:`#c2283b`,bg:`#fde7ea`,t:`غ`},e:{fg:`#b07809`,bg:`#fdf2d7`,t:`إ`},s:{fg:`#7c3aed`,bg:`#f0e8fd`,t:`ت`},x:{fg:F,bg:`#eef2f8`,t:`—`}},L=e=>{let t=I[e]||I.x;return`<span style="display:inline-block;min-width:20px;padding:1px 5px;border-radius:7px;background:${t.bg};color:${t.fg};font-weight:800;font-size:11px;text-align:center">${t.t}</span>`},R=`
  font-family:'Cairo','Alexandria',sans-serif; direction:rtl; color:${P};
  background:#fff; width:${D}px; box-sizing:border-box;
  line-height:1.8; word-spacing:normal; letter-spacing:normal;
`;function z(e,t,n){let r=e.class?O(k(e.class)):``;return`
  <div style="display:flex;align-items:center;gap:14px;border-bottom:3px solid ${N};padding-bottom:12px;margin-bottom:6px">
    <img src="${C}logo-256.webp" style="width:64px;height:64px;object-fit:contain;flex-shrink:0" crossorigin="anonymous" />
    <div style="flex:1;min-width:0">
      <div style="font-family:'Alexandria';font-weight:800;font-size:19px;color:${M}">مدرسة علي سليمان الثانوية بنين</div>
      <div style="font-size:11.5px;color:${F};font-weight:600;margin-top:2px">إدارة جنوب التعليمية — محافظة بورسعيد &nbsp;•&nbsp; بوابة الحضور والغياب</div>
    </div>
    <div style="text-align:left;flex-shrink:0;white-space:nowrap">
      <div style="font-family:'Alexandria';font-weight:800;font-size:15px;color:${M}">${O(t)}</div>
      <div style="font-size:11px;color:${F};font-weight:600;margin-top:2px">${O(n)}</div>
      ${r?`<div style="font-size:11px;color:${F};font-weight:700;margin-top:2px">${r}</div>`:``}
    </div>
  </div>
  <div style="display:flex;justify-content:space-between;font-size:10px;color:${F};font-weight:600;margin-bottom:10px">
    <span style="white-space:nowrap">المدة: ${A(e.from)} — ${A(e.to)}</span>
    <span style="white-space:nowrap">تاريخ الإصدار: ${A(new Date().toISOString().slice(0,10))}</span>
  </div>`}var B=`background:${M};color:#fff;font-weight:800;font-size:11.5px;padding:7px 6px;text-align:center;line-height:1.9`,V=`padding:6px;font-size:11.5px;font-weight:700;text-align:center;border-bottom:1px solid #e7ecf4;line-height:2`;function H(e){return`<div style="${R}height:1059px;padding:36px 40px 20px;display:flex;flex-direction:column">${e}</div>`}function U(e){let t=e.absent_days*7+e.excused+e.skipping+e.present;return t?Math.round(100*e.present/t):null}function W(e,t){return`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
    <thead><tr>
      <th style="${B};width:34px">م</th><th style="${B};text-align:right">اسم الطالب</th>
      <th style="${B};width:64px">الكود</th><th style="${B};width:56px">حضور<br/><span style="font-weight:600;font-size:9px">(أيام)</span></th>
      <th style="${B};width:56px">غياب<br/><span style="font-weight:600;font-size:9px">(أيام)</span></th>
      <th style="${B};width:52px">أذونات</th><th style="${B};width:52px">تزويغ</th>
      <th style="${B};width:64px">المواظبة</th>
    </tr></thead><tbody>${e.map((e,n)=>{let r=U(e);return`<tr style="background:${n%2?`#f7f9fd`:`#fff`}">
      <td style="${V};width:34px;color:${F}">${h(t+n+1)}</td>
      <td style="${V};text-align:right;font-weight:800">${O(e.name)}</td>
      <td style="${V};color:${F}">${O(e.code)}</td>
      <td style="${V};color:#0d7a44">${h(e.present_days)}</td>
      <td style="${V};color:#c2283b">${h(e.absent_days)}</td>
      <td style="${V};color:#b07809">${h(e.excused)}</td>
      <td style="${V};color:#7c3aed">${h(e.skipping)}</td>
      <td style="${V}">${r===null?`<span style="color:#b7c1d4">—</span>`:`<b dir="ltr" style="display:inline-block;color:${r>=85?`#0d7a44`:r>=70?`#b07809`:`#c2283b`}">${h(r)}٪</b>`}</td>
    </tr>`}).join(``)}</tbody></table>`}function G(){return`<div style="margin-top:auto;padding-top:10px;border-top:1px solid #e7ecf4;font-size:9.5px;color:${F};font-weight:600">
    ح = حاضر &nbsp;•&nbsp; غ = غائب &nbsp;•&nbsp; إ = إذن &nbsp;•&nbsp; ت = تزويغ &nbsp;•&nbsp; نسبة المواظبة = حصص الحضور من إجمالي الحصص المسجلة (يوم الغياب = ${h(7)} حصص) &nbsp;•&nbsp; - = لا توجد حصص مسجلة في المدة
  </div>`}async function K(e,t,n){let{jsPDF:r,domtoimage:i}=await E();await document.fonts.ready;let a=new r({orientation:`p`,unit:`pt`,format:`a4`,compress:!0}),o=document.createElement(`div`);o.style.cssText=`position:fixed;left:-10000px;top:0;pointer-events:none`,document.body.appendChild(o);try{for(let t=0;t<e.length;t++){o.innerHTML=e[t];let r=o.firstElementChild;await document.fonts.ready;let s=await i.toPng(r,{pixelRatio:2,bgcolor:`#ffffff`,width:D});t>0&&a.addPage(),a.addImage(s,`PNG`,24,24,571,766,void 0,`FAST`),n?.(t+1,e.length),await new Promise(e=>setTimeout(e,30)),a.setFont(`helvetica`,`bold`),a.setFontSize(9),a.setTextColor(132,148,178),a.text(`${t+1} / ${e.length}`,297.5,816,{align:`center`}),a.setDrawColor(212,175,55),a.setLineWidth(1.2),a.line(80,806,515,806)}}finally{o.remove()}a.save(t)}function q(e){let t=[],n=0;for(;n<e.students.length;){let r=t.length===0?22:30;t.push(e.students.slice(n,n+r)),n+=r}return t.length||t.push([]),t.map((t,n)=>H(z(e,`تقرير الحضور والغياب`,n===0?`عدد الطلاب: ${h(e.students.length)}`:`تابع`)+W(t,n===0?0:22+(n-1)*30)+G()))}async function J(e,t){let n=e.class&&e.class.grade>=1&&e.class.grade<=3?d(e.class.grade,e.class.section).replace(/[\u200e\u200f]/g,``):`class`;await K(q(e),`تقرير-حضور-${n}-${e.from}_${e.to}.pdf`,t)}function Y(e){let t=e=>e.reduce((e,t)=>({p:e.p+t.present,a:e.a+t.absent_days*7,e:e.e+t.excused,s:e.s+t.skipping}),{p:0,a:0,e:0,s:0}),n=e=>{let t=e.p+e.a+e.e+e.s;return t?Math.round(100*e.p/t):null},r=e=>e===null?`<span style="color:#b7c1d4">—</span>`:`<b dir="ltr" style="display:inline-block;color:${e>=85?`#0d7a44`:e>=70?`#b07809`:`#c2283b`}">${h(e)}٪</b>`,i=e.map((e,i)=>{let a=t(e.students);return`<tr style="background:${i%2?`#f7f9fd`:`#fff`}">
      <td style="${V};width:34px;color:${F}">${h(i+1)}</td>
      <td style="${V};text-align:right;font-weight:800">${e.class?O(k(e.class)):`—`}</td>
      <td style="${V};color:${F}">${h(e.students.length)}</td>
      <td style="${V};color:#0d7a44">${h(a.p)}</td>
      <td style="${V};color:#c2283b">${h(a.a)}</td>
      <td style="${V};color:#b07809">${h(a.e)}</td>
      <td style="${V};color:#7c3aed">${h(a.s)}</td>
      <td style="${V}">${r(n(a))}</td>
    </tr>`}).join(``),a=t(e.flatMap(e=>e.students));return`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
    <thead><tr>
      <th style="${B};width:34px">م</th><th style="${B};text-align:right">الفصل</th>
      <th style="${B};width:56px">الطلاب</th><th style="${B};width:64px">حضور<br/><span style="font-weight:600;font-size:9px">(حصص)</span></th>
      <th style="${B};width:64px">غياب<br/><span style="font-weight:600;font-size:9px">(حصص)</span></th>
      <th style="${B};width:56px">أذونات</th><th style="${B};width:56px">تزويغ</th>
      <th style="${B};width:64px">المواظبة</th>
    </tr></thead><tbody>${i}<tr style="background:#f3ecd7">
    <td style="${V};width:34px"></td>
    <td style="${V};text-align:right;font-weight:800;color:${M}">المدرسة كلها</td>
    <td style="${V};font-weight:800;color:${M}">${h(e.reduce((e,t)=>e+t.students.length,0))}</td>
    <td style="${V};font-weight:800;color:#0d7a44">${h(a.p)}</td>
    <td style="${V};font-weight:800;color:#c2283b">${h(a.a)}</td>
    <td style="${V};font-weight:800;color:#b07809">${h(a.e)}</td>
    <td style="${V};font-weight:800;color:#7c3aed">${h(a.s)}</td>
    <td style="${V}">${r(n(a))}</td>
  </tr></tbody></table>`}async function X(e,t){let{from:n,to:r}=e[0],i={ok:!0,from:n,to:r,class:null,students:[]},a=e.reduce((e,t)=>e+t.students.length,0);await K([H(z(i,`تقرير الحضور والغياب`,`المدرسة كلها — ${h(e.length)} فصول، ${h(a)} طالب`)+`<div style="font-family:'Alexandria';font-weight:800;font-size:13.5px;color:${M};margin-bottom:8px">ملخص الفصول</div>`+Y(e)+G()),...e.flatMap(q)],`تقرير-حضور-المدرسة-${n}_${r}.pdf`,t)}async function Z(e,t){let n=U(t),r=Object.keys(t.days||{}).sort(),i=new Set;r.forEach(e=>Object.keys(t.days[e]).forEach(e=>i.add(+e)));let a=[...i].sort((e,t)=>e-t),o=a.length?a:Array.from({length:7},(e,t)=>t+1),s=r.map((e,n)=>{let r=t.days[e];return`<tr style="background:${n%2?`#f7f9fd`:`#fff`}">
      <td style="${V};text-align:right;font-weight:700">${j(e)}</td>
      ${o.map(e=>`<td style="${V}">${r[e]?L(r[e]):`<span style="color:#c6cedd">—</span>`}</td>`).join(``)}
    </tr>`}).join(``),c=(e,t,n)=>`<div style="flex:1;background:#f7f9fd;border:1px solid #e7ecf4;border-radius:12px;padding:8px 4px;text-align:center">
       <div style="font-size:16px;font-weight:800;color:${n}">${t}</div>
       <div style="font-size:9.5px;color:${F};font-weight:700;margin-top:1px">${e}</div>
     </div>`;await K([H(z(e,`كشف حضور طالب`,``)+`
    <div style="display:flex;align-items:center;gap:10px;background:${M};color:#fff;border-radius:14px;padding:12px 16px;margin-bottom:12px">
      <div style="flex:1">
        <div style="font-family:'Alexandria';font-weight:800;font-size:16px">${O(t.name)}</div>
        <div style="font-size:10.5px;opacity:.75;font-weight:600;margin-top:2px">الكود: ${O(t.code)}${t.row_no?` &nbsp;•&nbsp; رقم الجلوس: ${h(t.row_no)}`:``}</div>
      </div>
      <div style="text-align:center">
        <div dir="ltr" style="font-size:19px;font-weight:800;color:${N}">${n===null?`—`:h(n)+`٪`}</div>
        <div style="font-size:9px;opacity:.75;font-weight:700">المواظبة</div>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin-bottom:14px">
      ${c(`أيام حضور`,h(t.present_days),`#0d7a44`)}
      ${c(`أيام غياب`,h(t.absent_days),`#c2283b`)}
      ${c(`أذونات`,h(t.excused),`#b07809`)}
      ${c(`تزويغ`,h(t.skipping),`#7c3aed`)}
    </div>
    ${r.length?`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
      <thead><tr><th style="${B};text-align:right">اليوم</th>${o.map(e=>`<th style="${B};width:${Math.floor(420/o.length)}px">${m[e-1]||h(e)}</th>`).join(``)}</tr></thead>
      <tbody>${s}</tbody></table>`:`<div style="text-align:center;color:${F};font-weight:700;padding:40px 0">لا توجد تسجيلات في هذه المدة</div>`}
    ${G()}`)],`كشف-حضور-${t.code}-${e.from}_${e.to}.pdf`)}var Q=n();function $({onExpired:e}){let[n,r]=(0,S.useState)([]),[i,d]=(0,S.useState)(`class`),[f,p]=(0,S.useState)(``),[m,v]=(0,S.useState)(g(new Date(Date.now()-2592e6))),[b,C]=(0,S.useState)(g()),[w,T]=(0,S.useState)(null),[E,D]=(0,S.useState)(``),[O,k]=(0,S.useState)(``),[A,j]=(0,S.useState)(``),M=(0,S.useCallback)(t=>t instanceof o?(e(),!0):(D(t.message),!1),[e]);(0,S.useEffect)(()=>{s().then(e=>{r(e),e.length&&p(e[0].id)}).catch(M)},[M]);let N=(0,S.useRef)(0);(0,S.useEffect)(()=>{if(!f||i===`school`)return;let e=++N.current;T(null),D(``),k(`load`),c(f,m,b).then(t=>{e===N.current&&(T(t),k(``))}).catch(t=>{e===N.current&&(k(``),M(t))})},[f,m,b,i,M]);let P=(e,t)=>j(`تجهيز صفحة ${h(e)} من ${h(t)}…`),F=async()=>{if(w&&!O){k(`class`),j(``);try{await J(w,P)}catch(e){M(e)}finally{k(``),j(``)}}},I=async e=>{if(!w||O)return;let t=w.students.find(t=>t.id===e);if(t){k(e),j(``);try{await Z(w,t)}catch(e){M(e)}finally{k(``),j(``)}}},L=async()=>{if(n.length&&!O){k(`school`),D(``),j(``);try{let e=[];for(let t=0;t<n.length;t++)j(`تحميل بيانات الفصول… ${h(t+1)} من ${h(n.length)}`),e.push(await c(n[t].id,m,b));await X(e,P)}catch(e){M(e)}finally{k(``),j(``)}}},R=n.find(e=>e.id===f),z=(e,t,n)=>(0,Q.jsxs)(`button`,{onClick:()=>d(e),className:`flex-1 !rounded-2xl !py-3 !text-[12.5px] font-extrabold flex items-center justify-center gap-1.5 transition-all ${i===e?`btn-gold`:`soft t2`}`,"aria-pressed":i===e,children:[(0,Q.jsx)(n,{className:`w-4 h-4`}),` `,t]});return(0,Q.jsxs)(`div`,{className:`space-y-4 w-full`,children:[(0,Q.jsxs)(`div`,{className:`page-head`,children:[(0,Q.jsx)(`div`,{className:`ph-title`,children:`تقارير PDF`}),(0,Q.jsx)(`div`,{className:`ph-sub`,children:`كشوف حضور جاهزة للطباعة (A4) — بتتجهز على جهازك ومفيش نسخة بتتخزن على الإنترنت`})]}),(0,Q.jsxs)(t.div,{initial:{y:14,opacity:0},animate:{y:0,opacity:1},className:`card p-4 md:p-5`,children:[(0,Q.jsxs)(`div`,{className:`grid grid-cols-3 gap-2 mb-4`,role:`radiogroup`,"aria-label":`نطاق التقرير`,children:[z(`school`,`المدرسة كلها`,a),z(`class`,`فصل واحد`,u),z(`student`,`طالب واحد`,x)]}),(0,Q.jsxs)(`div`,{className:`soft rounded-2xl p-3 mb-4`,children:[(0,Q.jsx)(`div`,{className:`text-[12px] font-extrabold t1 mb-2`,children:`المدة`}),(0,Q.jsxs)(`div`,{className:`flex flex-wrap gap-2 items-center`,children:[(0,Q.jsxs)(`label`,{className:`text-[11px] font-bold t3`,children:[`من`,(0,Q.jsx)(`input`,{type:`date`,value:m,max:b,onChange:e=>v(e.target.value),className:`input !py-2 !px-3 !text-[12px] !rounded-xl mr-1`,dir:`ltr`})]}),(0,Q.jsxs)(`label`,{className:`text-[11px] font-bold t3`,children:[`إلى`,(0,Q.jsx)(`input`,{type:`date`,value:b,min:m,max:g(),onChange:e=>C(e.target.value),className:`input !py-2 !px-3 !text-[12px] !rounded-xl mr-1`,dir:`ltr`})]}),(0,Q.jsx)(`span`,{className:`text-[10px] font-bold t3`,children:`(حد أقصى ٩٢ يوم)`})]})]}),E&&(0,Q.jsx)(`div`,{className:`bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-300 text-[13px] font-bold rounded-2xl p-3 mb-3`,children:E}),i===`school`&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`button`,{onClick:L,disabled:!n.length||O!==``,className:`btn-gold w-full lg:max-w-2xl lg:mx-auto !py-3.5 !text-[14px]`,children:[O===`school`?(0,Q.jsx)(y,{className:`w-4 h-4 animate-spin`}):(0,Q.jsx)(l,{className:`w-5 h-5`}),O===`school`?`جاري تجهيز الملف…`:`تقرير المدرسة كلها — ${h(n.length)} فصول`]}),O===`school`&&A&&(0,Q.jsx)(`div`,{className:`text-center text-[12px] font-bold t3 mt-2`,"aria-live":`polite`,children:A}),(0,Q.jsx)(`p`,{className:`text-[11px] font-bold t3 mt-3 text-center`,children:`ملف واحد فيه ملخص المدرسة + قسم لكل فصل. بياخد وقت أطول شوية لأنه بيتجهز صفحة صفحة على جهازك.`})]}),i===`class`&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`div`,{className:`mb-4`,children:(0,Q.jsx)(_,{classes:n,value:f,onChange:p,counts:Object.fromEntries(n.map(e=>[e.id,e.student_count]))})}),(0,Q.jsxs)(`button`,{onClick:F,disabled:!w||O!==``,className:`btn-gold w-full lg:max-w-2xl lg:mx-auto !py-3.5 !text-[14px]`,children:[O===`class`?(0,Q.jsx)(y,{className:`w-4 h-4 animate-spin`}):(0,Q.jsx)(l,{className:`w-5 h-5`}),O===`class`?`جاري تجهيز الملف…`:`تقرير الفصل كاملًا${R?` — ${R.name}`:``}`]}),O===`class`&&A&&(0,Q.jsx)(`div`,{className:`text-center text-[12px] font-bold t3 mt-2`,"aria-live":`polite`,children:A})]}),i===`student`&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`div`,{className:`mb-4`,children:(0,Q.jsx)(_,{classes:n,value:f,onChange:p,counts:Object.fromEntries(n.map(e=>[e.id,e.student_count]))})}),O===`load`&&(0,Q.jsx)(`div`,{className:`space-y-2 py-1`,"aria-busy":`true`,children:[0,1,2,3].map(e=>(0,Q.jsx)(`div`,{className:`skl h-[48px]`,style:{opacity:1-e*.16}},e))}),w&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`div`,{className:`h-sec`,children:[(0,Q.jsx)(u,{className:`w-4 h-4 text-navy dark:text-gold`}),` كشف طالب لوحده `,(0,Q.jsxs)(`span`,{className:`h-note`,children:[h(w.students.length),` طالب`]})]}),(0,Q.jsxs)(`div`,{className:`space-y-2`,children:[w.students.map((e,t)=>(0,Q.jsxs)(`div`,{className:`card !rounded-2xl p-3 flex items-center gap-2.5`,children:[(0,Q.jsx)(`span`,{className:`text-[11px] t3 font-bold w-5`,children:h(t+1)}),(0,Q.jsx)(`span`,{className:`font-extrabold text-[13px] t1 flex-1 truncate`,children:e.name}),(0,Q.jsxs)(`button`,{onClick:()=>I(e.id),disabled:O!==``,className:`btn-navy !py-2 !px-3 !text-[11px] !rounded-xl`,children:[O===e.id?(0,Q.jsx)(y,{className:`w-3.5 h-3.5 animate-spin`}):(0,Q.jsx)(l,{className:`w-3.5 h-3.5`}),O===e.id?`لحظة…`:`كشف PDF`]})]},e.id)),w.students.length===0&&(0,Q.jsx)(`p`,{className:`text-center text-sm font-bold t3 py-8`,children:`مفيش طلاب في الفصل ده لسه.`})]})]})]})]})]})}export{$ as default};