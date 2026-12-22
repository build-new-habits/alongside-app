/**
 * tools/chromium-screen-top.mjs
 * 21 Dec 2026 v1
 *
 * SCREEN-TOP, the real-browser half of verify-screen-top. On a phone-sized
 * page: opens each screen, scrolls down, presses each button in turn, and
 * where that brings a new screen says how far down it opened. BAD is a new
 * screen not at the top. SAMEH is a big change under the same heading that
 * stayed where it was: read those (opening a panel in place is right).
 *
 * Needs Chromium and Playwright, so it is not in the verify-* loop. From the
 * repository root: TIERS=personal,free node tools/chromium-screen-top.mjs
 * Optional: ROUTES=settings,your-week. Exits 1 on any BAD.
 */
import { createServer } from "node:http"; import { readFileSync, existsSync, statSync } from "node:fs"; import { join, extname } from "node:path"; import { createRequire } from "node:module"; import { dirname } from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."); let chromium; for (const b of ["/opt/npm-tools/node_modules/","/usr/lib/node_modules/","/usr/local/lib/node_modules/"]) { for (const n of ["playwright","playwright-core"]) { try { ({chromium}=createRequire(b)(n)); break; } catch {} } if (chromium) break; }
const T={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".png":"image/png",".svg":"image/svg+xml",".woff2":"font/woff2"};
const srv=createServer((q,s)=>{const p=decodeURIComponent(q.url.split("?")[0]);const f=join(ROOT,p==="/"?"index.html":p);if(!existsSync(f)||statSync(f).isDirectory()){s.writeHead(404);s.end();return;}s.writeHead(200,{"content-type":T[extname(f)]||"application/octet-stream"});s.end(readFileSync(f));});
await new Promise(r=>srv.listen(0,"127.0.0.1",r)); const BASE=`http://127.0.0.1:${srv.address().port}/index.html`;
const b=await chromium.launch({executablePath:existsSync("/opt/pw-browsers/chromium/chrome-linux/chrome")?"/opt/pw-browsers/chromium/chrome-linux/chrome":"/opt/pw-browsers/chromium"});
const seed=async(page,tier)=>page.evaluate(async tier=>{const s=window.store;const {POLICY_VERSION}=await import("./js/data/consent-version.js");const {HURT_AND_ACHE_VERSION}=await import("./js/exercise-card.js");
 s.set("consent",{...(s.get("consent")||{}),given:true,ageConfirmed:true,version:POLICY_VERSION,policyVersion:POLICY_VERSION,date:new Date().toISOString()});
 s.set("onboardingComplete",true);s.set("name","Graeme");s.set("tier",tier);s.set("safetyAckLog",Array.from({length:5},()=>({at:new Date().toISOString(),textVersion:HURT_AND_ACHE_VERSION,surface:"fixture"})));},tier);
const routes=(process.env.ROUTES||"settings,help,my-move,arc-setup,your-week,prescribed,progress,library,noticing,plan-import,plan-share,plan-link-send,path,build-session,change-today,practices,classes,in-step,upgrade,know-what,privacy,today").split(",");
const out=[];
for(const tier of (process.env.TIERS||"personal").split(",")){
 const ctx=await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true,serviceWorkers:"block"});const page=await ctx.newPage();
 await page.goto(BASE);await page.waitForTimeout(1200);await seed(page,tier);
 const saved=await page.evaluate(()=>JSON.stringify({...localStorage}));
 const open=async r=>{await page.evaluate(async([r,saved])=>{const {router}=await import("./js/router.js");if(r==="path")router.pathStart={door:"stronger"};await router.navigate(r);},[r,saved]);await page.waitForTimeout(350);};
 const info=()=>page.evaluate(async()=>{const {router}=await import("./js/router.js");const h=document.querySelector("#main-content h1");return{v:router.currentView,h:(h?.textContent||"").trim(),y:Math.round(scrollY),max:document.documentElement.scrollHeight-innerHeight,w:document.querySelector("#main-content").innerText,top:h?Math.round(h.getBoundingClientRect().top):null}});
 for(const r of routes){ await open(r); const a0=await info(); if(a0.v!==r){out.push([tier,r,"-> landed on",a0.v]);continue;}
  const n=await page.evaluate(()=>[...document.querySelectorAll("#main-content button, #main-content a[href^='#']")].length);
  for(let i=0;i<Math.min(n,45);i++){ await open("today"); await open(r);
   const lab=await page.evaluate(i=>{const e=[...document.querySelectorAll("#main-content button, #main-content a[href^='#']")][i];if(!e||e.disabled||!e.offsetParent||/delete|reset|download/i.test(e.textContent))return null;scrollTo({top:1e6,behavior:"instant"});const y=scrollY;const rc=e.getBoundingClientRect();if(rc.top<60)scrollTo({top:Math.max(0,scrollY+rc.top-300),behavior:"instant"});window.__y=Math.round(scrollY);const l=(e.getAttribute("aria-label")||e.textContent).replace(/\s+/g," ").trim().slice(0,45);e.click();return l+" @"+window.__y;},i);
   if(!lab)continue; await page.waitForTimeout(700); const a=await info(); const w=await page.evaluate(()=>document.querySelector("#main-content").innerText);const W=new Set(w.split(/\s+/)),O=new Set((a0.w||"").split(/\s+/));const sim=[...W].filter(x=>O.has(x)).length/Math.max(1,W.size);if(a.v===r&&a.h===a0.h){if(sim<.55&&a.y>4)out.push(["SAMEH",tier,r,"["+lab+"]","sim="+sim.toFixed(2),"y="+a.y,"«"+a.h.slice(0,30)+"»"]);}else out.push([a.y>4?"BAD":"ok",tier,r,"["+lab+"]","=>",a.v,"«"+a.h.slice(0,40)+"»","y="+a.y,"h1top="+a.top]);
  } }
 await ctx.close(); }
for(const o of out) console.log(o.join(" ")); console.log("BAD",out.filter(o=>o[0]==="BAD").length,"ok",out.filter(o=>o[0]==="ok").length);
await b.close();srv.close();
process.exit(out.some(o => o[0] === "BAD") ? 1 : 0);
