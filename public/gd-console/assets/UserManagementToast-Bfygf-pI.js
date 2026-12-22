import{m as r,y as o,j as e}from"./index-BpHx9YFR.js";/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i=r("CheckCircle2",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=r("XCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);function m({message:s,variant:c,onDismiss:a}){if(!s)return null;const t=c==="success";return o.createPortal(e.jsx("div",{className:"fixed bottom-6 right-6 z-[110] max-w-sm",children:e.jsxs("div",{className:`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg ${t?"bg-green-50 border-green-200 text-green-900":"bg-red-50 border-red-200 text-red-900"}`,role:"status",children:[t?e.jsx(i,{className:"w-5 h-5 shrink-0 text-green-600"}):e.jsx(l,{className:"w-5 h-5 shrink-0 text-red-600"}),e.jsx("p",{className:"text-sm flex-1",children:s}),e.jsx("button",{type:"button",onClick:a,className:"text-xs font-semibold opacity-70 hover:opacity-100",children:"Dismiss"})]})}),document.body)}export{m as U};
