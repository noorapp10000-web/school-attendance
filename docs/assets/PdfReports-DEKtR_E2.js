import{F as e,I as t,M as n,R as r,V as i,_ as a,a as o,c as s,z as c}from"./index-BQgRFDjs.js";import{t as l}from"./users-F60AXn9j.js";import{c as u,i as d,l as f,n as p,r as m,s as h}from"./data-DIcEnFN4.js";import{t as g}from"./ClassPicker-B-a9tm3y.js";var _={name:`loader-circle`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]],aliases:[`loader-2`]};_.node;var v=e(_),y=i(c(),1),b=new Map;function x(e){let t=b.get(e);return t||(t=new Promise((t,n)=>{let r=document.createElement(`script`);r.src=e,r.onload=()=>t(),r.onerror=()=>n(Error(`تعذر تحميل مكون التصدير`)),document.head.appendChild(r)}),b.set(e,t)),t}async function S(){if(await Promise.all([x(`/vendor/html2canvas.min.js`),x(`/vendor/jspdf.umd.min.js`)]),!window.jspdf?.jsPDF||!window.html2canvas)throw Error(`تعذر تجهيز مكون التصدير`);return{jsPDF:window.jspdf.jsPDF,html2canvas:window.html2canvas}}var C=794,w=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),T=e=>{let t=new Date(e+`T12:00:00`);return`${d[t.getDay()]} ${h(t.getDate())} ${p[t.getMonth()]} ${h(t.getFullYear())}`},E=e=>{let t=new Date(e+`T12:00:00`);return`${d[t.getDay()]} ${h(t.getDate())}/${h(t.getMonth()+1)}`},D=`#0e2144`,O=`#d4af37`,k=`#16243f`,A=`#8494b2`,j={p:{fg:`#0d7a44`,bg:`#e2f6ec`,t:`ح`},a:{fg:`#c2283b`,bg:`#fde7ea`,t:`غ`},e:{fg:`#b07809`,bg:`#fdf2d7`,t:`إ`},s:{fg:`#7c3aed`,bg:`#f0e8fd`,t:`ت`},x:{fg:A,bg:`#eef2f8`,t:`—`}},M=e=>{let t=j[e]||j.x;return`<span style="display:inline-block;min-width:20px;padding:1px 5px;border-radius:7px;background:${t.bg};color:${t.fg};font-weight:800;font-size:11px;text-align:center">${t.t}</span>`},N=`
  font-family:'Cairo','Alexandria',sans-serif; direction:rtl; color:${k};
  background:#fff; width:${C}px; box-sizing:border-box;
`;function P(e,t,n){let r=e.class?`${w(e.class.name)} (${u(e.class.grade,e.class.section)})`:``;return`
  <div style="display:flex;align-items:center;gap:14px;border-bottom:3px solid ${O};padding-bottom:12px;margin-bottom:6px">
    <img src="/logo-256.webp" style="width:64px;height:64px;object-fit:contain" crossorigin="anonymous" />
    <div style="flex:1">
      <div style="font-family:'Alexandria';font-weight:800;font-size:19px;color:${D}">مدرسة علي سليمان الثانوية بنين</div>
      <div style="font-size:11.5px;color:${A};font-weight:600;margin-top:2px">إدارة جنوب التعليمية — محافظة بورسعيد &nbsp;•&nbsp; بوابة الحضور والغياب</div>
    </div>
    <div style="text-align:left">
      <div style="font-family:'Alexandria';font-weight:800;font-size:15px;color:${D}">${w(t)}</div>
      <div style="font-size:11px;color:${A};font-weight:600;margin-top:2px">${w(n)}</div>
      ${r?`<div style="font-size:11px;color:${A};font-weight:700;margin-top:2px">${r}</div>`:``}
    </div>
  </div>
  <div style="display:flex;justify-content:space-between;font-size:10px;color:${A};font-weight:600;margin-bottom:10px">
    <span>المدة: ${T(e.from)} — ${T(e.to)}</span>
    <span>تاريخ الإصدار: ${T(new Date().toISOString().slice(0,10))}</span>
  </div>`}var F=`background:${D};color:#fff;font-weight:800;font-size:11.5px;padding:7px 6px;text-align:center`,I=`padding:6px;font-size:11.5px;font-weight:700;text-align:center;border-bottom:1px solid #e7ecf4`;function L(e){return`<div style="${N}height:1059px;padding:36px 40px 20px;display:flex;flex-direction:column">${e}</div>`}function R(e){let t=e.absent_days*7+e.excused+e.skipping+e.present;return t?Math.round(100*e.present/t):null}function z(e,t){return`<table style="width:100%;border-collapse:collapse;table-layout:fixed">
    <thead><tr>
      <th style="${F};width:34px">م</th><th style="${F};text-align:right">اسم الطالب</th>
      <th style="${F};width:64px">الكود</th><th style="${F};width:56px">حضور<br/><span style="font-weight:600;font-size:9px">(أيام)</span></th>
      <th style="${F};width:56px">غياب<br/><span style="font-weight:600;font-size:9px">(أيام)</span></th>
      <th style="${F};width:52px">أذونات</th><th style="${F};width:52px">تزويغ</th>
      <th style="${F};width:64px">المواظبة</th>
    </tr></thead><tbody>${e.map((e,n)=>{let r=R(e);return`<tr style="background:${n%2?`#f7f9fd`:`#fff`}">
      <td style="${I};width:34px;color:${A}">${h(t+n+1)}</td>
      <td style="${I};text-align:right;font-weight:800">${w(e.name)}</td>
      <td style="${I};color:${A}">${w(e.code)}</td>
      <td style="${I};color:#0d7a44">${h(e.present_days)}</td>
      <td style="${I};color:#c2283b">${h(e.absent_days)}</td>
      <td style="${I};color:#b07809">${h(e.excused)}</td>
      <td style="${I};color:#7c3aed">${h(e.skipping)}</td>
      <td style="${I}">${r===null?`<span style="color:#b7c1d4">—</span>`:`<b style="color:${r>=85?`#0d7a44`:r>=70?`#b07809`:`#c2283b`}">${h(r)}٪</b>`}</td>
    </tr>`}).join(``)}</tbody></table>`}function B(){return`<div style="margin-top:auto;padding-top:10px;border-top:1px solid #e7ecf4;font-size:9.5px;color:${A};font-weight:600">
    ح = حاضر &nbsp;•&nbsp; غ = غائب &nbsp;•&nbsp; إ = إذن &nbsp;•&nbsp; ت = تزويغ &nbsp;•&nbsp; نسبة المواظبة = حصص الحضور من إجمالي الحصص المسجلة (يوم الغياب = ${h(7)} حصص) &nbsp;•&nbsp; «—» = لا توجد حصص مسجلة في المدة
  </div>`}async function V(e,t){let{jsPDF:n,html2canvas:r}=await S();await document.fonts.ready;let i=new n({orientation:`p`,unit:`pt`,format:`a4`,compress:!0}),a=document.createElement(`div`);a.style.cssText=`position:fixed;left:-10000px;top:0;pointer-events:none`,document.body.appendChild(a);try{for(let t=0;t<e.length;t++){a.innerHTML=e[t];let n=a.firstElementChild;await document.fonts.ready;let o=await r(n,{scale:2,backgroundColor:`#ffffff`,useCORS:!0,logging:!1});t>0&&i.addPage(),i.addImage(o.toDataURL(`image/jpeg`,.92),`JPEG`,24,24,571,766,void 0,`FAST`),i.setFont(`helvetica`,`bold`),i.setFontSize(9),i.setTextColor(132,148,178),i.text(`${t+1} / ${e.length}`,297.5,816,{align:`center`}),i.setDrawColor(212,175,55),i.setLineWidth(1.2),i.line(80,806,515,806)}}finally{a.remove()}i.save(t)}async function H(e){let t=[],n=0;for(;n<e.students.length;){let r=t.length===0?22:30;t.push(e.students.slice(n,n+r)),n+=r}t.length||t.push([]),await V(t.map((t,n)=>L(P(e,`تقرير الحضور والغياب`,n===0?`عدد الطلاب: ${h(e.students.length)}`:`تابع`)+z(t,n===0?0:22+(n-1)*30)+B())),`تقرير-حضور-${e.class?u(e.class.grade,e.class.section).replace(/[‎‏]/g,``):`class`}-${e.from}_${e.to}.pdf`)}async function U(e,t){let n=R(t),r=Object.keys(t.days||{}).sort(),i=new Set;r.forEach(e=>Object.keys(t.days[e]).forEach(e=>i.add(+e)));let a=[...i].sort((e,t)=>e-t),o=a.length?a:Array.from({length:7},(e,t)=>t+1),s=r.map((e,n)=>{let r=t.days[e];return`<tr style="background:${n%2?`#f7f9fd`:`#fff`}">
      <td style="${I};text-align:right;font-weight:700">${E(e)}</td>
      ${o.map(e=>`<td style="${I}">${r[e]?M(r[e]):`<span style="color:#c6cedd">—</span>`}</td>`).join(``)}
    </tr>`}).join(``),c=(e,t,n)=>`<div style="flex:1;background:#f7f9fd;border:1px solid #e7ecf4;border-radius:12px;padding:8px 4px;text-align:center">
       <div style="font-size:16px;font-weight:800;color:${n}">${t}</div>
       <div style="font-size:9.5px;color:${A};font-weight:700;margin-top:1px">${e}</div>
     </div>`;await V([L(P(e,`كشف حضور طالب`,``)+`
    <div style="display:flex;align-items:center;gap:10px;background:${D};color:#fff;border-radius:14px;padding:12px 16px;margin-bottom:12px">
      <div style="flex:1">
        <div style="font-family:'Alexandria';font-weight:800;font-size:16px">${w(t.name)}</div>
        <div style="font-size:10.5px;opacity:.75;font-weight:600;margin-top:2px">الكود: ${w(t.code)}${t.row_no?` &nbsp;•&nbsp; رقم الجلوس: ${h(t.row_no)}`:``}</div>
      </div>
      <div style="text-align:center">
        <div style="font-size:19px;font-weight:800;color:${O}">${n===null?`—`:h(n)+`٪`}</div>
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
      <thead><tr><th style="${F};text-align:right">اليوم</th>${o.map(e=>`<th style="${F};width:${Math.floor(420/o.length)}px">${m[e-1]||h(e)}</th>`).join(``)}</tr></thead>
      <tbody>${s}</tbody></table>`:`<div style="text-align:center;color:${A};font-weight:700;padding:40px 0">لا توجد تسجيلات في هذه المدة</div>`}
    ${B()}`)],`كشف-حضور-${t.code}-${e.from}_${e.to}.pdf`)}var W=r();function G({onExpired:e}){let[r,i]=(0,y.useState)([]),[c,u]=(0,y.useState)(``),[d,p]=(0,y.useState)(f(new Date(Date.now()-2592e6))),[m,_]=(0,y.useState)(f()),[b,x]=(0,y.useState)(null),[S,C]=(0,y.useState)(``),[w,T]=(0,y.useState)(``),E=(0,y.useCallback)(t=>t instanceof o?(e(),!0):(C(t.message),!1),[e]);(0,y.useEffect)(()=>{s().then(e=>{i(e),e.length&&u(e[0].id)}).catch(E)},[E]);let D=(0,y.useRef)(0);(0,y.useEffect)(()=>{if(!c)return;let e=++D.current;x(null),C(``),T(`load`),a(c,d,m).then(t=>{e===D.current&&(x(t),T(``))}).catch(t=>{e===D.current&&(T(``),E(t))})},[c,d,m,E]);let O=async()=>{if(b&&!w){T(`class`);try{await H(b)}catch(e){E(e)}finally{T(``)}}},k=async e=>{if(!b||w)return;let t=b.students.find(t=>t.id===e);if(t){T(e);try{await U(b,t)}catch(e){E(e)}finally{T(``)}}},A=r.find(e=>e.id===c);return(0,W.jsxs)(`div`,{className:`space-y-4`,children:[(0,W.jsxs)(`div`,{className:`page-head`,children:[(0,W.jsx)(`div`,{className:`ph-title`,children:`تقارير PDF`}),(0,W.jsx)(`div`,{className:`ph-sub`,children:`كشوف حضور جاهزة للطباعة (A4) — بتتجهز على جهازك ومفيش نسخة بتتخزن على الإنترنت`})]}),(0,W.jsxs)(t.div,{initial:{y:14,opacity:0},animate:{y:0,opacity:1},className:`card p-4 md:p-5`,children:[(0,W.jsx)(g,{classes:r,value:c,onChange:u,counts:Object.fromEntries(r.map(e=>[e.id,e.student_count]))}),(0,W.jsxs)(`div`,{className:`soft rounded-2xl p-3 my-4`,children:[(0,W.jsx)(`div`,{className:`text-[12px] font-extrabold t1 mb-2`,children:`المدة`}),(0,W.jsxs)(`div`,{className:`flex flex-wrap gap-2 items-center`,children:[(0,W.jsxs)(`label`,{className:`text-[11px] font-bold t3`,children:[`من`,(0,W.jsx)(`input`,{type:`date`,value:d,max:m,onChange:e=>p(e.target.value),className:`input !py-2 !px-3 !text-[12px] !rounded-xl mr-1`,dir:`ltr`})]}),(0,W.jsxs)(`label`,{className:`text-[11px] font-bold t3`,children:[`إلى`,(0,W.jsx)(`input`,{type:`date`,value:m,min:d,max:f(),onChange:e=>_(e.target.value),className:`input !py-2 !px-3 !text-[12px] !rounded-xl mr-1`,dir:`ltr`})]}),(0,W.jsx)(`span`,{className:`text-[10px] font-bold t3`,children:`(حد أقصى ٩٢ يوم)`})]})]}),S&&(0,W.jsx)(`div`,{className:`bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-300 text-[13px] font-bold rounded-2xl p-3 mb-3`,children:S}),(0,W.jsxs)(`button`,{onClick:O,disabled:!b||w!==``,className:`btn-gold w-full !py-3.5 !text-[14px] mb-4`,children:[w===`class`?(0,W.jsx)(v,{className:`w-4 h-4 animate-spin`}):(0,W.jsx)(n,{className:`w-5 h-5`}),w===`class`?`جاري تجهيز الملف…`:`تقرير الفصل كاملًا${A?` — ${A.name}`:``}`]}),w===`load`&&(0,W.jsx)(`div`,{className:`space-y-2 py-1`,"aria-busy":`true`,children:[0,1,2,3].map(e=>(0,W.jsx)(`div`,{className:`skl h-[48px]`,style:{opacity:1-e*.16}},e))}),b&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`div`,{className:`h-sec`,children:[(0,W.jsx)(l,{className:`w-4 h-4 text-navy dark:text-gold`}),` كشف طالب لوحده `,(0,W.jsxs)(`span`,{className:`h-note`,children:[h(b.students.length),` طالب`]})]}),(0,W.jsxs)(`div`,{className:`space-y-2`,children:[b.students.map((e,t)=>(0,W.jsxs)(`div`,{className:`card !rounded-2xl p-3 flex items-center gap-2.5`,children:[(0,W.jsx)(`span`,{className:`text-[11px] t3 font-bold w-5`,children:h(t+1)}),(0,W.jsx)(`span`,{className:`font-extrabold text-[13px] t1 flex-1 truncate`,children:e.name}),(0,W.jsxs)(`button`,{onClick:()=>k(e.id),disabled:w!==``,className:`btn-navy !py-2 !px-3 !text-[11px] !rounded-xl`,children:[w===e.id?(0,W.jsx)(v,{className:`w-3.5 h-3.5 animate-spin`}):(0,W.jsx)(n,{className:`w-3.5 h-3.5`}),w===e.id?`لحظة…`:`كشف PDF`]})]},e.id)),b.students.length===0&&(0,W.jsx)(`p`,{className:`text-center text-sm font-bold t3 py-8`,children:`مفيش طلاب في الفصل ده لسه.`})]})]})]})]})}export{G as default};