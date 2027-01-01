import{c as l,a as k,u as j,r as u,U as C,b as N,h as f,j as e,L as v}from"./index-dJS1jwpt.js";import{R as A}from"./refresh-cw-BvTRdmzd.js";/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=l("Car",[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=l("CheckCircle",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=l("MapPinned",[["path",{d:"M18 8c0 4.5-6 9-6 9s-6-4.5-6-9a6 6 0 0 1 12 0",key:"yrbn30"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M8.835 14H5a1 1 0 0 0-.9.7l-2 6c-.1.1-.1.2-.1.3 0 .6.4 1 1 1h18c.6 0 1-.4 1-1 0-.1 0-.2-.1-.3l-2-6a1 1 0 0 0-.9-.7h-3.835",key:"112zkj"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=l("Shield",[["path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10",key:"1irkt0"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=l("Truck",[["path",{d:"M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11",key:"hs4xqm"}],["path",{d:"M14 9h4l4 4v4c0 .6-.4 1-1 1h-2",key:"11fp61"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=l("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=l("Wifi",[["path",{d:"M5 13a10 10 0 0 1 14 0",key:"6v8j51"}],["path",{d:"M8.5 16.5a5 5 0 0 1 7 0",key:"sej527"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["line",{x1:"12",x2:"12.01",y1:"20",y2:"20",key:"of4bc4"}]]);function h(s){if(typeof s=="number")return Number.isFinite(s)?s:null;if(typeof s=="string"){const t=s.trim();if(!/^-?\d+(\.\d+)?$/.test(t))return null;const a=Number(t);return Number.isFinite(a)?a:null}return null}function E(s){try{const t=h(s);if(t!==null)return t;if(s===null||typeof s!="object"||Array.isArray(s))return null;const a=s;for(const i of["count","total"])if(Object.prototype.hasOwnProperty.call(a,i)){const o=h(a[i]);if(o!==null)return o}const c=Object.values(a).map(h).filter(i=>i!==null);return c.length===1?c[0]:null}catch{return null}}async function n(s){const{details:t}=await k(s,{});return E(t)}const P=()=>n("/rider/count"),U=()=>n("/driver/count"),H=()=>n("/active/driver/count"),I=()=>n("/approved/driver/count"),O=()=>n("/interstate/driver/count"),F=()=>n("/approved/vehicle/count"),V=()=>n("/disabled/account/count"),z=()=>n("/staff/count"),$=()=>n("/admin/count"),T=[{id:"riders",label:"Passengers",group:"A",icon:C,load:P},{id:"drivers",label:"Drivers",group:"A",icon:M,load:U},{id:"active-drivers",label:"Drivers active and online now",group:"A",icon:q,load:H},{id:"approved-drivers",label:"Approved drivers",group:"A",icon:w,load:I},{id:"interstate-drivers",label:"Interstate available drivers",group:"A",icon:D,load:O},{id:"vehicles",label:"Approved and active vehicles",group:"A",icon:R,load:F},{id:"disabled",label:"Disabled accounts",group:"A",icon:N,load:V},{id:"staff",label:"Staff",group:"D",icon:L,load:z},{id:"admins",label:"Admins",group:"E",icon:S,load:$}],m={status:"loading"};function W({card:s,state:t,onRetry:a}){const c=s.icon;return e.jsxs("div",{className:"gd-stat-card","aria-busy":t.status==="loading",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2 mb-3",children:[e.jsx("p",{className:"gd-label min-w-0 leading-snug",children:s.label}),e.jsx("div",{className:"gd-icon-circle-sm",children:e.jsx(c,{className:"w-4 h-4"})})]}),t.status==="loading"?e.jsx("div",{className:"h-9 w-20 rounded bg-gray-200 animate-pulse","aria-label":"Loading"}):t.status==="error"?e.jsxs("div",{className:"flex items-center justify-between gap-2 min-h-9",role:"alert",children:[e.jsx("span",{className:"text-sm text-red-600",children:"Could not load"}),e.jsx("button",{type:"button",onClick:a,className:"gd-btn-secondary !px-3 !py-1 !text-xs","aria-label":`Retry ${s.label}`,children:"Retry"})]}):e.jsx("p",{className:"text-2xl font-bold text-brand sm:text-3xl",children:t.value===null?"-":t.value.toLocaleString()})]})}function B(){const{role:s}=j(),t=u.useMemo(()=>T.filter(r=>f(r.group,s)),[s]),[a,c]=u.useState({}),i=u.useRef(null),o=u.useCallback(async r=>{c(d=>({...d,...Object.fromEntries(r.map(p=>[p.id,m]))}));const x=await Promise.allSettled(r.map(async d=>d.load()));c(d=>{const p={...d};return x.forEach((y,b)=>{p[r[b].id]=y.status==="fulfilled"?{status:"ready",value:y.value}:{status:"error"}}),p})},[]);u.useEffect(()=>{i.current!==t&&(i.current=t,o(t))},[t,o]);const g=t.some(r=>(a[r.id]??m).status==="loading");return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"mb-6 lg:mb-8 flex flex-wrap items-start justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"gd-page-title hidden lg:block",children:"Dashboard"}),e.jsx("p",{className:"gd-page-subtitle mt-1",children:"A live snapshot of your platform."})]}),t.length>0?e.jsxs("button",{type:"button",className:"gd-btn-secondary",disabled:g,onClick:()=>void o(t),children:[e.jsx(A,{className:`w-4 h-4 ${g?"animate-spin":""}`}),"Refresh"]}):null]}),t.length>0?e.jsx("section",{className:"grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4",children:t.map(r=>e.jsx(W,{card:r,state:a[r.id]??m,onRetry:()=>void o([r])},r.id))}):e.jsx("div",{className:"gd-card p-6 text-sm text-gd-muted",children:"No dashboard counts are available for your role."}),f("A",s)?e.jsxs("section",{className:"mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2",children:[e.jsx(v,{to:"/unapproved-drivers",className:"gd-card p-4 text-sm font-semibold text-gd-text hover:bg-gray-50",children:"Unapproved drivers"}),e.jsx(v,{to:"/notifications",className:"gd-card p-4 text-sm font-semibold text-gd-text hover:bg-gray-50",children:"Send notifications"})]}):null]})}export{B as default};
