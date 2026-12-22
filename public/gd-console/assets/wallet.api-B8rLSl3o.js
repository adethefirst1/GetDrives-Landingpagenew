import{c as r,J as s,v as l,x as d,w as o}from"./index-d7_6Hm-m.js";/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=r("Receipt",[["path",{d:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z",key:"wqdwcb"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",key:"1h4pet"}],["path",{d:"M12 17V7",key:"pyj7ub"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=r("Wallet",[["path",{d:"M21 12V7H5a2 2 0 0 1 0-4h14v4",key:"195gfw"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h16v-5",key:"195n9w"}],["path",{d:"M18 12a2 2 0 0 0 0 4h4v-4Z",key:"vllfpd"}]]);function i(e){return{amount:e.amount,additional_info:e.additional_info||void 0}}async function y(e){const t=await s(e.user_identifier),a=await l(`/user_wallet/${t}`,{method:"GET",contentType:!1,label:"admin/user_wallet"}),n=o(a.details);return n?{...a,details:n}:a}function m(e){d("Wallet status changes")}function w(e){d("Driver settlement")}function h(e,t){return l(`/debit_wallet/${e}`,{method:"POST",body:i(t),contentType:!0,label:"admin/debit_wallet"})}function _(e,t){return l(`/credit_wallet/${e}`,{method:"POST",body:i(t),contentType:!0,label:"admin/credit_wallet"})}async function p(e,t){const a=await s(e.user_identifier);return l(`/wallet_transaction/${a}`,{method:"GET",contentType:!1,query:{limit:(t==null?void 0:t.limit)??10,offset:(t==null?void 0:t.offset)??0},label:"admin/wallet_transaction"})}function b(e){return l(`/payment_by_tx_ref/${e}`,{method:"GET",contentType:!1,label:"admin/payment_by_tx_ref"})}export{u as R,f as W,b as a,_ as b,m as c,h as d,y as e,w as f,p as g};
