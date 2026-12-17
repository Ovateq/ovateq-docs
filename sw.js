if(!self.define){let e,i={};const s=(s,n)=>(s=new URL(s+".js",n).href,i[s]||new Promise(i=>{if("document"in self){const e=document.createElement("script");e.src=s,e.onload=i,document.head.appendChild(e)}else e=s,importScripts(s),i()}).then(()=>{let e=i[s];if(!e)throw new Error(`Module ${s} didn’t register its module`);return e}));self.define=(n,o)=>{const r=e||("document"in self?document.currentScript.src:"")||location.href;if(i[r])return;let c={};const l=e=>s(e,r),d={module:{uri:r},exports:c,require:l};i[r]=Promise.all(n.map(e=>d[e]||l(e))).then(e=>(o(...e),c))}}define(["./workbox-9c191d2f"],function(e){"use strict";self.skipWaiting(),e.clientsClaim(),e.precacheAndRoute([{url:"agreements/agreements.css",revision:"67592c9f8a0b715d8a8428ac9f8ed4a0"},{url:"agreements/agreements.js",revision:"1b71d971431393714e3d581b3f12c208"},{url:"converter/libs/pdf.min.js",revision:"96de323330f8b8336f637a0051835e00"},{url:"converter/libs/jszip.min.js",revision:"b5d02b3f0bf3ae026451909419df07bb"},{url:"converter/libs/jspdf.min.js",revision:"5224faf1086ff46ffd69a46e0ce4cd13"},{url:"converter/libs/tesseract.min.js",revision:"f986aa1f194139ec6bee969f02a3c707"},{url:"converter/libs/worker.min.js",revision:"b1ab464237e687b323da236fff45ba05"},{url:"converter/TESSERACT-CORE-LICENSE.txt",revision:"fa818a259cbed7ce8bc2a22d35a464fc"},{url:"index.html",revision:"d62e0a54465e051387c983f55021d2ed"},{url:"favicon.svg",revision:"4856844fc9d009f5f2874ce55e3dbf17"},{url:"icons/icon-source.svg",revision:"a56348bfdb201212558e77d57ad9a763"},{url:"icons/icon-maskable-source.svg",revision:"68980e0dd2ca83e8e7b84a583ca3227f"},{url:"icons/icon-maskable-512.png",revision:"6d6a2a38bd74b85f0d2bfe18f0dd391e"},{url:"icons/icon-512.png",revision:"ebd85c04f39fc4717badd92429874b91"},{url:"icons/icon-192.png",revision:"5be916832925837971e56180524aa9be"},{url:"fonts/inter-var.woff2",revision:"260c81a4759baf163c025001c4f27872"},{url:"fonts/times-compatible/LiberationSerif-Regular.woff2",revision:"fedb622af1f301c4ecf1f243338318c4"},{url:"fonts/times-compatible/LiberationSerif-Bold.woff2",revision:"63bb8a9e3449c936642a81f957163063"},{url:"fonts/times-compatible/LiberationSerif-Italic.woff2",revision:"d9d8859078affac67e02ffad64ac384b"},{url:"fonts/times-compatible/LiberationSerif-BoldItalic.woff2",revision:"563d27b69c56638aa344c9c87424062d"},{url:"fonts/times-compatible/LICENSE.txt",revision:"61ef209fa4f75615f29c2cb4f4efb211"},{url:"assets/workbox-window.prod.es5-BqEJf4Xk.js",revision:null},{url:"assets/ovateq-logo-DRli4Cwg.webp",revision:null},{url:"assets/index-a8130bc38f.css",revision:"493a984f5149d6d591a3da179f77d8ce"},{url:"assets/index-cv-editor-20261102.js",revision:"feb0d8ae61ba1fe1e006597fb6fa8817"},{url:"favicon.svg",revision:"4856844fc9d009f5f2874ce55e3dbf17"},{url:"icons/icon-192.png",revision:"5be916832925837971e56180524aa9be"},{url:"icons/icon-512.png",revision:"ebd85c04f39fc4717badd92429874b91"},{url:"icons/icon-maskable-512.png",revision:"6d6a2a38bd74b85f0d2bfe18f0dd391e"},{url:"manifest.webmanifest",revision:"ee7ca5738a38ef095f39a0dafb5f8d39"},{"url":"photo-studio/MODNET-LICENSE.txt","revision":"86d3f3a95c324c9479bd8986968f4327"},{"url":"photo-studio/TRANSFORMERS-LICENSE.txt","revision":"3b83ef96387f14655fc854ddc3c6bd57"},{"url":"photo-studio/app-b69d83c3.js","revision":"9ba46797dd284e0b8e562dcc5d62d496"},{"url":"photo-studio/index.html","revision":"96abb0b54837689e3d1871b30e715cc9"},{"url":"photo-studio/models/Xenova/modnet/config.json","revision":"e2ccfbb5a13fe3258433e138f54121bd"},{"url":"photo-studio/models/Xenova/modnet/onnx/model_quantized.onnx","revision":"c94df10ce87964a91b4d88d4f8c1ab92"},{"url":"photo-studio/models/Xenova/modnet/preprocessor_config.json","revision":"b8316904518bacd465cc197a472691ff"},{"url":"photo-studio/U2NET-NOTICE.txt","revision":"d41d8cd98f00b204e9800998ecf8427e"},{"url":"photo-studio/U2NET-LICENSE.txt","revision":"86d3f3a95c324c9479bd8986968f4327"},{"url":"photo-studio/models/BritishWerewolf/U-2-Netp/config.json","revision":"340ee77004678cb1ed7db342f1b6605a"},{"url":"photo-studio/models/BritishWerewolf/U-2-Netp/preprocessor_config.json","revision":"6dfc4dc9985b1e3e714343fd9bc2b49f"},{"url":"photo-studio/models/BritishWerewolf/U-2-Netp/onnx/model.onnx","revision":"8e83ca70e441ab06c318d82300c84806"},{"url":"https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/dist/ort-wasm-simd.wasm","revision":"468fb3497372bb0b822aefdbbaee33fd"}],{}),e.registerRoute(function(c){return /converter\/(libs\/(pdf\.worker\.min\.js|tesseract-core-lstm\.wasm\.js)|lang\/eng\.traineddata\.gz)$/.test(c.url.pathname)},function(c){return caches.match(c.request).then(function(h){if(h)return h;return fetch(c.request).then(function(r){if(r&&r.ok){var cp=r.clone();caches.open("ovq-converter-ondemand-v1").then(function(k){k.put(c.request,cp)})}return r})})}),e.cleanupOutdatedCaches(),e.registerRoute(new e.NavigationRoute(e.createHandlerBoundToURL("index.html"),{denylist:[/^assets\//,/^icons\//,/^sw\.js$/]}))});
/* CV-EDITOR-CACHE-BUST-20260925 deployment handoff: once a new worker activates, refresh open app
   windows normally so they stop displaying the superseded cached shell. */
self.addEventListener("activate",event=>{event.waitUntil(self.clients.matchAll({type:"window"}).then(clients=>Promise.all(clients.map(client=>client.navigate(client.url)))))})

/* AGREEMENTS-PHASE1-20260928: refresh controlled clients after this deployment. */
self.addEventListener("activate",event=>{event.waitUntil(self.clients.matchAll({type:"window"}).then(clients=>Promise.all(clients.map(client=>client.navigate(client.url)))))})

/* AGREEMENTS-PHASE1A-20260928: single-card launcher correction. */

/* AGREEMENTS-PHASE1B-20260928: reliable dedicated Agreements document reached by the seated card. */

/* AGREEMENTS-PHASE1C-20260928: same-app hash route, Back control, working preview toggle, unbranded print title. */

/* AGREEMENTS-PHASE1D-20260928: professional template content, validation, status and version correction pass. */

/* AGREEMENTS-PHASE1E-20260928: direct in-app control; no hash route, reload or blank preview column. */

/* AGREEMENTS-PHASE1F-20260928: mount inside the existing AppShell main content element. */

/* AGREEMENTS-PHASE1H-20260928: final-touch PRO/UI/Times New Roman print protection pass. */

/* AGREEMENTS-PHASE1I-20260928: dead-action cleanup and real repository-backed PRO bridge. */

/* AGREEMENTS-PHASE1J-20260928: established main asset path, cache-busting query, browser-verified bridge. */

/* AGREEMENTS-PHASE2-BOUNDARY-20260927: lazy provider-neutral AI service; no provider configured. */

/* AGREEMENTS-PHASE2A-UI-20260928: AI entry visibility deployment refresh; redundant Agreements Home icon removed. */

/* AGREEMENTS-PHASE2B-PRINT-ISOLATION-20260928: scope Agreement print CSS; restore CV and business-document print/PDF. */

/* AGREEMENTS-PHASE2C-OFFLINE-CORE-20260928: AI postponed; no AI UI or runtime precache; manual Agreements remain fully offline. */

/* AGREEMENTS-PHASE2D-AI-COMING-SOON-20260928: local placeholder only; no provider, API or network runtime. */


/* AGREEMENTS-PHASE2E-RENTAL-PAYMENT-CLEANUP-20261006: rentals/payment full-payment lock, rental monthly charge, cleaned editor metadata. */


/* AGREEMENTS-PHASE2F-RENTAL-PAYMENT-CACHE-REPAIR-20261006: full GitHub-ready package with one-time cache/service-worker repair, rental payment cleanup retained. */


/* AGREEMENTS-PHASE2G-RENTAL-PAYMENT-FIXED-20261006: restores full agreement runtime functions and keeps rental payment cleanup. */

/* AGREEMENTS-PHASE2H-RENTAL-MATHS-20261006: rent period x monthly charge auto total, payment received and remaining balance, full payment lock. */

/* AGREEMENTS-PHASE2I-DOC-CLEANUP-20261007: review banner replaced by date line; closing disclaimer removed. */

/* AGREEMENTS-PHASE2J-AUDIT-CLEAN-20261007: readonly visual cue; legacy duplicate functions and dead CSS removed; paymentText narrative restored. */

/* AGREEMENTS-PHASE2K-SYSTEM-BATCH-20261007: slim install (OCR/PDF-worker cache on first use), offline badge, unsaved-work guards, device-id guard, meta/manifest polish. */

/* PHASE2Q4-20261102: SIMD matting, halo removal, texture-preserving retouch, crisp exports, model prewarm. */

/* PHASE2Q5-20261102: agreements print output = final document only; editor chrome hidden for every agreement type and every print route (Ctrl+P, context menu, in-app button). */

/* PHASE2Q6-20261127: receipt reprint = paper-book slip (one A5-landscape page, 2-up on A4 with cut line); single-line fields, cedi sign, issued-by line, write-in balance. */

/* PHASE2Q9B-20261130: receipt balance editor slot (numbers, prints on slip line) + live-preview shake fix (stable scrollbar gutters, constant overflow). */
/* PHASE2Q10-20261130: signature draw-pad on Branding; Documents search + status filter; year-based document numbering (INV-2026-0001, per-year counters); documents CSV export. */
/* PHASE2Q11-20261130: work saver (autosave + "Unsaved work restored" with Start over) in all six editors, on-device only; per-document "Issued by" slot frozen at save; customer optional on estimates/quotations/invoices (receipts still require a payer); Aa case chip on item descriptions; printed page 2+ of a multi-page A4 document now keeps a 14mm top margin (page 1 unchanged); dead ${eyebrowWide} text removed from the Grand Total / Balance due cells; CSS now carries a ?v= cache-buster (assets are immutable-cached) and the stale 404.html key was bumped. */
/* PHASE2Q12-20261130: seasonal flair — date-driven holiday touches on the home screen (corner ornament, one greeting line, gentle tinted particle drift), an 11-season Ghana + world calendar (Easter computed, Eid table 2026-2031, Farmers' Day = first Friday of December), and a "Seasonal flair" card under More > Preferences with On/Off master switch, Auto and preview-any-season; home screen only — editors, document sheets and printed PDFs never carry it; print CSS and reduced-motion hide the flair entirely. */
/* PHASE2Q13-20261130: descriptive file names — every screen sets document.title (“Ovateq John’s Estimate” style, first name of issuer/payer/candidate/customer where the screen obviously has one), passport-studio downloads renamed to “Ovateq Passport …”, agreements editor tabs/prints as “Ovateq Agreements”; flair revamp — hero ornament fills the hero top space (72px phone / 120px desktop), 56-particle drift on every in-app screen from the app root, logo wears a season topper (SVG santa hat at Christmas, season emoji otherwise), flair setting now reactive across instances; printed paper and saved PDFs remain completely clean. */
