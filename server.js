// Serves the website, receives the lead form and runs the /admin panel. No packages needed.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import zlib from 'node:zlib';import crypto from 'node:crypto';import {spawn} from 'node:child_process';
const ENV=process.env,PORT=ENV.PORT||3000,DATA=ENV.DATA_DIR||'/data',FILE=path.join(DATA,'leads.json'),BASE_DIST=path.resolve('dist');
const PASS=ENV.ADMIN_PASSWORD||'',HOOK=ENV.NOTIFY_WEBHOOK_URL||'';
/* instant alerts: Telegram bot and/or WhatsApp (CallMeBot). Each is off until its settings are added in Coolify */
const TG_TOKEN=(ENV.TELEGRAM_BOT_TOKEN||'').trim(),TG_CHATS=(ENV.TELEGRAM_CHAT_ID||'').split(',').map(x=>x.trim()).filter(Boolean);
const WA_ALERTS=(ENV.WHATSAPP_ALERTS||'').split(',').map(x=>x.trim().split(':')).filter(a=>a.length===2&&a[0]&&a[1]).map(([ph,key])=>({ph:ph.replace(/[^\d]/g,''),key:key.trim()}));
const TG_API=ENV.TELEGRAM_API||'https://api.telegram.org',CMB_API=ENV.CALLMEBOT_API||'https://api.callmebot.com',PLACES_API=ENV.PLACES_API||'https://places.googleapis.com';
/* Google reviews: live from the Places API when both are set, otherwise the reviews typed into the settings */
const G_KEY=(ENV.GOOGLE_PLACES_API_KEY||'').trim(),G_PLACE=(ENV.GOOGLE_PLACE_ID||'').trim();
fs.mkdirSync(DATA,{recursive:true});
/* true when leads and edits are on permanent storage, so a new deploy does not wipe them */
const KEPT=DATA!=='/data'||fs.statSync(DATA).dev!==fs.statSync('/').dev;
const readJ=(f,d)=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch{return d}};
const writeJ=(f,o)=>{const t=f+'.tmp';fs.writeFileSync(t,JSON.stringify(o));fs.renameSync(t,f)};
let leads=[];try{leads=JSON.parse(fs.readFileSync(FILE,'utf8'))}catch(e){if(e.code!=='ENOENT'){fs.copyFileSync(FILE,FILE+'.broken-'+Date.now());console.error('leads.json could not be read; a copy was kept')}}
const save=()=>writeJ(FILE,leads);

/* ---------- edits from the admin panel: draft (being worked on) and published (live) ---------- */
const PUB=path.join(DATA,'cms.json'),DRAFT=path.join(DATA,'cms-draft.json'),HIST=path.join(DATA,'cms-history'),UPL=path.join(DATA,'uploads'),UPLIDX=path.join(UPL,'index.json');
fs.mkdirSync(HIST,{recursive:true});fs.mkdirSync(UPL,{recursive:true});
let PUBC=readJ(PUB,{}),DRAFTC=readJ(DRAFT,null)||structuredClone(PUBC);
const BASECFG=JSON.parse(fs.readFileSync('site-config.json','utf8'));
const SETTABLE=['domain','brand','phone','phone_display','whatsapp','email','address_line','city','pin','clinic_hours','homecare_hours','clinic_hours_hi','homecare_hours_hi','facebook','instagram','google_listing','patients_served','caregivers','gtm_id','google_site_verification','google_indexed_services','google_indexed_other_cities','tracking','prices','booking','reviews'];
let CFG,MAIN_HOST,REDIR;
const normP=p=>{let x=String(p).trim().replace(/^https?:\/\/[^/]+/i,'').toLowerCase();if(!x.startsWith('/'))x='/'+x;x=x.split(/[?#]/)[0].replace(/\/{2,}/g,'/');if(!/\.[a-z0-9]{2,5}$/.test(x)&&!x.endsWith('/'))x+='/';return x};
const DOMAIN_OK=/^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)+$/;
function applyPub(){CFG={...BASECFG};for(const k of SETTABLE){const v=(PUBC.settings||{})[k];if(v!==undefined&&v!==null&&v!==''&&(k!=='domain'||DOMAIN_OK.test(v)))CFG[k]=v}
  try{MAIN_HOST=new URL(CFG.domain).host}catch{MAIN_HOST=''}
  REDIR=new Map((PUBC.redirects||[]).filter(r=>r&&r.from&&r.to).map(r=>[normP(r.from),{to:r.to,code:r.code===302?302:301}]));rv={at:0,data:null,fail:0}}
let rv={at:0,data:null,fail:0};
applyPub();

/* ---------- rebuilding the pages after Publish: built beside the live pages, then swapped in at once ---------- */
/* the last built pages are kept on the permanent storage, so after a restart they are served at once while a fresh copy is built */
let ROOT=BASE_DIST,BUILD={state:'idle'},queued=false;
{const kept=fs.readdirSync(DATA).filter(d=>/^site-[a-z0-9]+$/.test(d)&&fs.existsSync(path.join(DATA,d,'_ok'))).sort().reverse();
 if(Object.keys(PUBC).length&&kept[0])ROOT=path.join(DATA,kept[0]);
 for(const d of fs.readdirSync(DATA))if(/^site-[a-z0-9]+$/.test(d)&&path.join(DATA,d)!==ROOT)fs.rmSync(path.join(DATA,d),{recursive:true,force:true})}
function rebuild(why){
  if(BUILD.state==='building'){queued=true;return}
  const out=path.join(DATA,'site-'+Date.now().toString(36)),t0=Date.now();BUILD={state:'building',started:t0,why};let log='';
  const ch=spawn(process.execPath,['build.js'],{env:{...ENV,OUT_DIR:out,CMS_FILE:PUB},stdio:['ignore','pipe','pipe']});
  ch.stdout.on('data',d=>log+=d);ch.stderr.on('data',d=>log+=d);
  ch.on('close',code=>{
    if(code===0&&fs.existsSync(path.join(out,'index.html.br'))){fs.writeFileSync(path.join(out,'_ok'),'');const old=ROOT;ROOT=out;etags.clear();BUILD={state:'done',started:t0,finished:Date.now(),ms:Date.now()-t0,msg:log.trim().split('\n').pop()};console.log('Pages rebuilt:',BUILD.msg);
      if(old!==BASE_DIST)setTimeout(()=>fs.rmSync(old,{recursive:true,force:true}),60000)}
    else{fs.rmSync(out,{recursive:true,force:true});BUILD={state:'failed',started:t0,finished:Date.now(),msg:log.slice(-1500)};console.error('Rebuild failed:',log.slice(-800))}
    if(queued){queued=false;rebuild('more changes')}})}
if(Object.keys(PUBC).length)rebuild('start');

const SEC={'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'SAMEORIGIN','Permissions-Policy':'camera=(), microphone=(), geolocation=()','Strict-Transport-Security':'max-age=15552000'};
const TYPE={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.json':'application/json'};
/* addresses from the old website */
const OLD={'/online-physiotherapy/':'/physiotherapy/online-physiotherapy/','/landing-page/':'/physiotherapy/physiotherapy-at-home/','/partners/':'/about-us/','/about/':'/about-us/','/contact/':'/contact-us/','/investigations/':'/investigation/','/therapies/':'/healing-therapies/',
 '/services/nursing-care/':'/home-care/nursing-care/','/services/attendant-support/':'/home-care/patient-attendant/','/services/bed-care-management/':'/home-care/bedridden-patient-care/','/services/home-physiotherapy/':'/physiotherapy/physiotherapy-at-home/','/services/post-operative-medical-care/':'/home-care/post-hospital-care/','/services/critical-care-with-ventilator/':'/home-care/icu-critical-care/','/services/elderly-care-services/':'/home-care/elderly-care/','/services/newborn-baby-care/':'/home-care/newborn-baby-care/','/services/mother-care-after-delivery/':'/home-care/mother-care-after-delivery/',
 '/page-sitemap.xml':'/sitemap.xml','/sitemap_index.xml':'/sitemap.xml','/wp-sitemap.xml':'/sitemap.xml','/favicon.ico':'/a/favicon.png'};
const has=u=>fs.existsSync(path.join(ROOT,u,'index.html.br'));
const go=(res,to,code=301)=>{res.writeHead(code,{Location:to,'Cache-Control':code===301?'public, max-age=3600':'no-store'});res.end()};
const etags=new Map;
function sendFile(req,res,f,code=200,cache){
  const brf=f.endsWith('.br'),ext=path.extname(brf?f.slice(0,-3):f);let tag=etags.get(f);
  const buf=fs.readFileSync(f);if(!tag){tag='"'+crypto.createHash('md5').update(buf).digest('hex').slice(0,16)+'"';etags.set(f,tag)}
  const h={...SEC,'Content-Type':TYPE[ext]||'application/octet-stream','Cache-Control':cache||'public, max-age=300, must-revalidate',Vary:'Accept-Encoding'};
  const ae=String(req.headers['accept-encoding']||'');let out=buf,et=tag;
  if(brf){if(/\bbr\b/.test(ae))h['Content-Encoding']='br';else{out=zlib.brotliDecompressSync(buf);if(/\bgzip\b/.test(ae)){out=zlib.gzipSync(out);h['Content-Encoding']='gzip';et='W/'+tag}}}
  else if(/svg|xml|text|json/.test(h['Content-Type'])&&/\bgzip\b/.test(ae)){out=zlib.gzipSync(buf);h['Content-Encoding']='gzip';et='W/'+tag}
  h.ETag=et;if(code===200&&req.headers['if-none-match']===et){res.writeHead(304,h);return res.end()}
  h['Content-Length']=out.length;res.writeHead(code,h);res.end(req.method==='HEAD'?undefined:out)}
const body=(req,max=20000)=>new Promise((ok,no)=>{let b='',n=0;req.setEncoding('utf8');req.on('data',c=>{n+=Buffer.byteLength(c);if(n>max){no(new Error('too big'));req.destroy()}else b+=c});req.on('end',()=>ok(b));req.on('error',no)});
const rawBody=(req,max)=>new Promise((ok,no)=>{const a=[];let n=0;req.on('data',c=>{n+=c.length;if(n>max){no(new Error('too big'));req.destroy()}else a.push(c)});req.on('end',()=>ok(Buffer.concat(a)));req.on('error',no)});
const json=(res,c,o,h={})=>{res.writeHead(c,{...SEC,'Content-Type':'application/json','Cache-Control':'no-store',...h});res.end(JSON.stringify(o))};
const ipOf=r=>String(r.headers['x-forwarded-for']||'').split(',').at(-1).trim()||r.socket.remoteAddress;
const hits=new Map;const limited=(k,max,ms)=>{const n=Date.now(),a=(hits.get(k)||[]).filter(t=>n-t<ms);a.push(n);hits.set(k,a);if(hits.size>5000)hits.clear();return a.length>max};

/* ---------- leads ---------- */
const clip=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n);
async function lead(req,res){
  if(limited('l'+ipOf(req),8,6e5))return json(res,429,{error:'Please call us instead'});
  let d;try{d=JSON.parse(await body(req))}catch{return json(res,400,{error:'Bad request'})}
  if(!d||typeof d!=='object')return json(res,400,{error:'Bad request'});
  if(d.website||Number(d.ms)<1200)return json(res,200,{ok:true});
  const ph=clip(d.phone,24).replace(/[^\d+]/g,''),name=clip(d.name,80);
  if(name.length<2||!(/^(\+?91|0)?[6-9]\d{9}$/.test(ph)||/^\+(?!91)\d{8,14}$/.test(ph)))return json(res,400,{error:'Name or phone missing'});
  const phone=ph.startsWith('+')&&!ph.startsWith('+91')?ph:'+91'+ph.slice(-10),now=Date.now();
  const same=leads.find(l=>l.phone===phone&&now-l.at<3e5);
  const L={id:crypto.randomBytes(6).toString('hex'),at:now,status:'New',note:'',name,phone,service:clip(d.service,80),place:clip(d.place,80),page:clip(d.page,200),first:clip(d.first,200),ref:clip(d.ref,300)};
  /* extra details from the booking page and the price estimator */
  const type=['booking','estimate'].includes(d.type)?d.type:'call';if(type!=='call')L.type=type;
  if(type==='booking'){if(/^\d{4}-\d{2}-\d{2}$/.test(d.date))L.date=d.date;L.slot=clip(d.slot,60);if(['home','clinic','online'].includes(d.mode))L.mode=d.mode}
  if(d.plan)L.plan=clip(d.plan,220);if(d.lang==='hi')L.lang='hi';
  for(const k of['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid'])if(d[k])L[k]=clip(d[k],200);
  if(same){Object.assign(same,{name:L.name,service:L.service||same.service,place:L.place||same.place});for(const k of['type','date','slot','mode','plan','lang'])if(L[k])same[k]=L[k]}else leads.unshift(L);
  try{save()}catch(e){console.error('Could not save lead:',e.message);if(!same)leads.shift();return json(res,500,{error:'Not saved'})}
  json(res,200,{ok:true});
  if(!same)alertAll(L);else if(L.type==='booking')alertAll({...same,update:true});
}
/* ---------- instant alerts ---------- */
const DAY=d=>{try{return new Date(d+'T12:00:00+05:30').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',timeZone:'Asia/Kolkata'})}catch{return d}};
function fromWhere(l){if(l.gclid||l.gbraid||l.wbraid)return'Google Ads'+(l.utm_campaign?' ('+l.utm_campaign+')':'');if(l.fbclid)return'Facebook or Instagram ad';if(l.utm_source)return l.utm_source+(l.utm_campaign?' ('+l.utm_campaign+')':'');if(/google\./.test(l.ref))return'Google search';if(l.ref)return l.ref.replace(/^https?:\/\//,'').split('/')[0];return'Typed the address or a saved link'}
function message(L,test){
  if(test)return 'Test alert from the Nirogya website.\nIf you can read this, new enquiries will reach this chat the moment they arrive.';
  const t=L.type==='booking'?'New booking request':L.type==='estimate'?'New price enquiry':'New enquiry';
  return [`${L.update?'Updated booking':t} – Nirogya`,`Name: ${L.name}`,`Phone: ${L.phone}`,`Need: ${L.service||'Not chosen'}`,`Area: ${L.place||'Not chosen'}`,
    L.type==='booking'?`Wants: ${L.date?DAY(L.date):'any day'}, ${L.slot||'any time'}${L.mode?', '+({home:'home visit',clinic:'at the clinic',online:'online'})[L.mode]:''}`:'',
    L.plan?`Plan: ${L.plan}`:'',L.lang==='hi'?'Language: Hindi':'',`Came from: ${fromWhere(L)}`,`Page: ${L.page||'/'}`,`Time: ${ist(L.at)}`,`WhatsApp: https://wa.me/${L.phone.replace(/\D/g,'')}`].filter(Boolean).join('\n')}
async function tries(f,label,n=0){try{await f()}catch(e){console.error(label+' alert failed:',e.message);if(n<2)setTimeout(()=>tries(f,label,n+1),2e4*(n+1));else throw e}}
const ok=async r=>{if(!r.ok)throw new Error('status '+r.status+' '+(await r.text().catch(()=>'')).slice(0,160));return r};
const sendTG=text=>Promise.all(TG_CHATS.map(c=>fetch(`${TG_API}/bot${TG_TOKEN}/sendMessage`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({chat_id:c,text,disable_web_page_preview:true}),signal:AbortSignal.timeout(15000)}).then(ok)));
const sendWA=text=>Promise.all(WA_ALERTS.map(w=>fetch(`${CMB_API}/whatsapp.php?phone=%2B${w.ph}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(w.key)}`,{signal:AbortSignal.timeout(20000)}).then(ok)));
function alertAll(L){const text=message(L);
  if(TG_TOKEN&&TG_CHATS.length)tries(()=>sendTG(text),'Telegram').catch(()=>{});
  if(WA_ALERTS.length)tries(()=>sendWA(text),'WhatsApp').catch(()=>{});
  if(HOOK&&!L.update)notify(L)}
/* ---------- Google reviews ---------- */
async function reviews(){
  const now=Date.now();
  if(G_KEY&&G_PLACE){
    if(rv.data&&now-rv.at<6*36e5)return rv.data;
    if(rv.fail&&now-rv.fail<6e5)return rv.data||manual();
    try{const r=await ok(await fetch(`${PLACES_API}/v1/places/${encodeURIComponent(G_PLACE)}?languageCode=en`,{headers:{'X-Goog-Api-Key':G_KEY,'X-Goog-FieldMask':'rating,userRatingCount,reviews,googleMapsUri'},signal:AbortSignal.timeout(12000)}));
      const g=await r.json(),min=(CFG.reviews&&CFG.reviews.min_stars)||4;
      rv={at:now,fail:0,data:{source:'google',rating:g.rating||null,count:g.userRatingCount||0,url:g.googleMapsUri||CFG.google_listing,
        reviews:(g.reviews||[]).filter(x=>x.rating>=min&&x.text&&x.text.text).slice(0,6).map(x=>({author:clip(x.authorAttribution?.displayName,80),authorUrl:clip(x.authorAttribution?.uri,300),rating:x.rating,text:clip(x.text.text,700),when:clip(x.relativePublishTimeDescription,40)}))}};
      return rv.data}catch(e){console.error('Google reviews could not be loaded:',e.message);rv.fail=now;return rv.data||manual()}}
  return manual()}
function manual(){const m=CFG.reviews||{},list=(m.list||[]).filter(x=>x&&x.author&&x.text&&x.rating);if(!m.rating&&!list.length)return null;
  return{source:'manual',rating:m.rating||null,count:m.count||0,url:m.url||CFG.google_listing,reviews:list.slice(0,6).map(x=>({author:clip(x.author,80),rating:Math.max(1,Math.min(5,Math.round(x.rating))),text:clip(x.text,700),when:clip(x.when||'',40)}))}}
async function notify(L,n=0){try{const r=await fetch(HOOK,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...L,time:ist(L.at)}),signal:AbortSignal.timeout(15000)});if(!r.ok)throw new Error('status '+r.status)}catch(e){console.error('Notification failed:',e.message);if(n<2)setTimeout(()=>notify(L,n+1),2e4*(n+1))}}
const ist=t=>new Date(t).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});

/* ---------- admin: login ---------- */
const KEY=crypto.createHash('sha256').update('nirogya:'+PASS).digest();
const sign=e=>e+'.'+crypto.createHmac('sha256',KEY).update(String(e)).digest('hex');
const eq=(a,b)=>{const x=crypto.createHash('sha256').update(String(a)).digest(),y=crypto.createHash('sha256').update(String(b)).digest();return crypto.timingSafeEqual(x,y)};
const authed=r=>{const m=/(?:^|;\s*)na=([^;]+)/.exec(r.headers.cookie||'');if(!m||!PASS)return false;const e=m[1].split('.')[0];return Number(e)>Date.now()&&eq(m[1],sign(e))};
const ADMIN=fs.readFileSync(fs.existsSync('admin.html')?'admin.html':'src/admin.html','utf8');
const csv=()=>{const K=['at','status','type','name','phone','service','place','date','slot','mode','plan','lang','note','page','first','ref','utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid'];const q=v=>{let s=String(v??'');if(/^[=+\-@\t]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'};return'\ufeff'+[K.map(k=>k==='at'?'time':k).join(','),...leads.map(l=>K.map(k=>q(k==='at'?ist(l.at):l[k])).join(','))].join('\r\n')};

/* ---------- admin: saving edits ---------- */
const SECTIONS=['seo','templates','content','posts','redirects','settings','robots_extra'];
const BAD=new Set(['__proto__','constructor','prototype']);
/* keeps only plain text, numbers, true/false, lists and objects, with a size limit for every piece of text */
function tidy(v,d=0){if(d>9)return undefined;if(v===null)return null;const t=typeof v;
  if(t==='string')return v.slice(0,400000);if(t==='number')return Number.isFinite(v)?v:undefined;if(t==='boolean')return v;
  if(Array.isArray(v))return v.slice(0,3000).map(x=>tidy(x,d+1)).filter(x=>x!==undefined);
  if(t==='object'){const o={};for(const[k,x]of Object.entries(v).slice(0,5000)){if(BAD.has(k)||k.length>600)continue;const y=tidy(x,d+1);if(y!==undefined&&y!==null)o[k]=y}return o}return undefined}
function setPath(obj,p,val){let o=obj;for(let i=0;i<p.length-1;i++){const k=p[i];if(o[k]===null||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={};o=o[k]}
  const last=p.at(-1);if(val===null||val===undefined)delete o[last];else o[last]=val;
  /* remove empty branches left behind */
  for(let i=p.length-1;i>0;i--){let q=obj;for(let j=0;j<i;j++)q=q[p[j]];if(q&&typeof q==='object'&&!Array.isArray(q)&&!Object.keys(q).length){let pa=obj;for(let j=0;j<i-1;j++)pa=pa[p[j]];delete pa[p[i-1]]}else break}}
const LABEL={seo:'Page SEO',templates:'Area page patterns',content:'Page content',posts:'Blog',redirects:'Redirects',settings:'Settings',robots_extra:'robots.txt'};
function changes(){const out=[],A=DRAFTC,B=PUBC,J=x=>JSON.stringify(x??null);
  for(const s of SECTIONS){if(J(A[s])===J(B[s]))continue;
    if(['seo','posts','templates','settings'].includes(s)){const ks=new Set([...Object.keys(A[s]||{}),...Object.keys(B[s]||{})]);
      for(const k of ks)if(J((A[s]||{})[k])!==J((B[s]||{})[k]))out.push(LABEL[s]+': '+(s==='posts'?((A[s]||{})[k]||(B[s]||{})[k]||{}).title||k:k))}
    else if(s==='content'){const a=A.content||{},b=B.content||{};for(const k of new Set([...Object.keys(a),...Object.keys(b)])){if(J(a[k])===J(b[k]))continue;
      if(k==='services'){for(const sl of new Set([...Object.keys(a.services||{}),...Object.keys(b.services||{})]))if(J((a.services||{})[sl])!==J((b.services||{})[sl]))out.push('Content: '+sl)}else out.push('Content: '+k)}}
    else out.push(LABEL[s])}
  return out}
const saveDraft=()=>writeJ(DRAFT,DRAFTC);
const state=()=>({changes:changes(),build:BUILD,kept:KEPT,published:fs.existsSync(PUB)?fs.statSync(PUB).mtimeMs:0});
function backups(){return fs.readdirSync(HIST).filter(f=>/^\d+\.json$/.test(f)).sort().reverse().map(f=>({file:f,at:Number(f.slice(0,-5)),size:fs.statSync(path.join(HIST,f)).size}))}
const IMG=[['webp',b=>b.slice(0,4).toString()==='RIFF'&&b.slice(8,12).toString()==='WEBP'],['jpg',b=>b[0]===0xff&&b[1]===0xd8&&b[2]===0xff],['png',b=>b.slice(0,8).equals(Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]))]];
const slugF=s=>String(s||'image').toLowerCase().replace(/\.[a-z0-9]+$/,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'image';

async function admin(req,res,u){
  const p=u.pathname.replace(/\/$/,'');
  if(p==='/admin'){res.writeHead(200,{...SEC,'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex'});return res.end(ADMIN)}
  if(p==='/admin/login'&&req.method==='POST'){
    if(!PASS)return json(res,503,{error:'ADMIN_PASSWORD is not set in Coolify yet.'});
    if(limited('a'+ipOf(req),8,9e5))return json(res,429,{error:'Too many tries. Wait 15 minutes.'});
    let d={};try{d=JSON.parse(await body(req))}catch{}
    if(!eq(d.password||'',PASS))return json(res,401,{error:'Wrong password'});
    const e=Date.now()+30*864e5;return json(res,200,{ok:true},{'Set-Cookie':`na=${sign(e)}; Path=/admin; HttpOnly; SameSite=Strict; Max-Age=2592000${req.headers['x-forwarded-proto']==='https'?'; Secure':''}`})}
  if(!authed(req))return json(res,401,{error:'Please log in'});
  /* changes must come from the panel itself, not from another website */
  if(req.method==='POST'&&req.headers['x-admin']!=='1')return json(res,403,{error:'Not allowed'});
  if(p==='/admin/leads'&&req.method==='GET')return json(res,200,{leads,notify:!!HOOK,kept:KEPT,alerts:{telegram:!!(TG_TOKEN&&TG_CHATS.length),whatsapp:WA_ALERTS.length>0,sheet:!!HOOK},reviews:G_KEY&&G_PLACE?'google':(manual()?'manual':'off')});
  if(p==='/admin/test-alert'&&req.method==='POST'){const text=message(null,true),out={};
    if(TG_TOKEN&&TG_CHATS.length)out.telegram=await sendTG(text).then(()=>'sent',e=>'failed: '+e.message);else out.telegram='not set up';
    if(WA_ALERTS.length)out.whatsapp=await sendWA(text).then(()=>'sent',e=>'failed: '+e.message);else out.whatsapp='not set up';
    return json(res,200,out)}
  if(p==='/admin/leads.csv'){res.writeHead(200,{...SEC,'Content-Type':'text/csv; charset=utf-8','Cache-Control':'no-store','Content-Disposition':'attachment; filename="nirogya-leads.csv"'});return res.end(csv())}
  if(p==='/admin/update'&&req.method==='POST'){let d={};try{d=JSON.parse(await body(req))}catch{}const i=leads.findIndex(l=>l.id===d.id);if(i<0)return json(res,404,{error:'Not found'});
    if(d.remove)leads.splice(i,1);else{if(['New','Called','Booked','Not interested'].includes(d.status))leads[i].status=d.status;if(typeof d.note==='string')leads[i].note=clip(d.note,500)}save();return json(res,200,{ok:true})}
  if(p==='/admin/logout'&&req.method==='POST')return json(res,200,{ok:true},{'Set-Cookie':'na=; Path=/admin; Max-Age=0'});
  /* ---- website editing ---- */
  if(p==='/admin/cms'&&req.method==='GET')return json(res,200,{draft:DRAFTC,cfg:Object.fromEntries(SETTABLE.map(k=>[k,BASECFG[k]])),...state()});
  if(p==='/admin/state'&&req.method==='GET')return json(res,200,state());
  if(p==='/admin/set'&&req.method==='POST'){let d;try{d=JSON.parse(await body(req,2e6))}catch(e){return json(res,400,{error:e.message==='too big'?'That is too long to save (over 2 MB).':'Bad request'})}
    const pa=Array.isArray(d.path)?d.path.map(String):[];if(!pa.length||pa.length>5||!SECTIONS.includes(pa[0])||pa.some(k=>BAD.has(k)||!k||k.length>600))return json(res,400,{error:'Bad path'});
    setPath(DRAFTC,pa,tidy(d.value));try{saveDraft()}catch(e){return json(res,500,{error:'Could not save: '+e.message})}return json(res,200,{ok:true,...state()})}
  if(p==='/admin/publish'&&req.method==='POST'){
    if(Object.keys(PUBC).length)writeJ(path.join(HIST,Date.now()+'.json'),PUBC);
    PUBC=structuredClone(DRAFTC);writeJ(PUB,PUBC);applyPub();rebuild('publish');
    for(const b of backups().slice(30))fs.rmSync(path.join(HIST,b.file),{force:true});
    return json(res,200,{ok:true,...state()})}
  if(p==='/admin/discard'&&req.method==='POST'){DRAFTC=structuredClone(PUBC);saveDraft();return json(res,200,{ok:true,draft:DRAFTC,...state()})}
  if(p==='/admin/rebuild'&&req.method==='POST'){rebuild('by hand');return json(res,200,state())}
  if(p==='/admin/pages'||p==='/admin/content'){const f=path.join(ROOT,p==='/admin/pages'?'_pages.json':'_content.json');if(!fs.existsSync(f))return json(res,404,{error:'Not ready yet'});return sendFile(req,res,f,200,'no-store')}
  if(p==='/admin/backups'&&req.method==='GET')return json(res,200,{backups:backups()});
  if(p==='/admin/restore'&&req.method==='POST'){let d={};try{d=JSON.parse(await body(req))}catch{}if(!/^\d+\.json$/.test(d.file||''))return json(res,400,{error:'Bad file'});
    const o=readJ(path.join(HIST,d.file),null);if(!o)return json(res,404,{error:'Not found'});DRAFTC=tidy(o)||{};saveDraft();return json(res,200,{ok:true,draft:DRAFTC,...state()})}
  if(p==='/admin/export'){res.writeHead(200,{...SEC,'Content-Type':'application/json','Cache-Control':'no-store','Content-Disposition':`attachment; filename="nirogya-website-edits-${new Date().toISOString().slice(0,10)}.json"`});return res.end(JSON.stringify(DRAFTC,null,1))}
  if(p==='/admin/import'&&req.method==='POST'){let d;try{d=JSON.parse(await body(req,5e6))}catch{return json(res,400,{error:'That file is not a website edits file.'})}
    if(!d||typeof d!=='object'||Array.isArray(d)||Object.keys(d).some(k=>!SECTIONS.includes(k)))return json(res,400,{error:'That file is not a website edits file.'});DRAFTC=tidy(d)||{};saveDraft();return json(res,200,{ok:true,draft:DRAFTC,...state()})}
  /* ---- images ---- */
  if(p==='/admin/upload'&&req.method==='POST'){let b;try{b=await rawBody(req,8e6)}catch{return json(res,413,{error:'Image is too big (over 8 MB).'})}
    const t=IMG.find(([,f])=>f(b));if(!t)return json(res,400,{error:'Please choose a JPG, PNG or WebP image.'});
    const file=`${slugF(u.searchParams.get('name'))}-${crypto.createHash('sha1').update(b).digest('hex').slice(0,8)}.${t[0]}`;fs.writeFileSync(path.join(UPL,file),b);
    const idx=readJ(UPLIDX,[]).filter(x=>x.file!==file);const w=Math.min(9999,+u.searchParams.get('w')||0),h=Math.min(9999,+u.searchParams.get('h')||0);idx.unshift({file,url:'/u/'+file,w,h,size:b.length,at:Date.now()});writeJ(UPLIDX,idx);
    return json(res,200,{url:'/u/'+file,w,h})}
  if(p==='/admin/uploads'&&req.method==='GET')return json(res,200,{files:readJ(UPLIDX,[]).filter(x=>fs.existsSync(path.join(UPL,x.file)))});
  if(p==='/admin/upload-delete'&&req.method==='POST'){let d={};try{d=JSON.parse(await body(req))}catch{}if(!/^[a-z0-9-]+\.(webp|jpg|png)$/.test(d.file||''))return json(res,400,{error:'Bad file'});
    fs.rmSync(path.join(UPL,d.file),{force:true});writeJ(UPLIDX,readJ(UPLIDX,[]).filter(x=>x.file!==d.file));return json(res,200,{ok:true})}
  json(res,404,{error:'Not found'})}

/* ---------- web ---------- */
http.createServer(async(req,res)=>{try{
  const u=new URL(req.url,'http://x');let p;try{p=decodeURIComponent(u.pathname)}catch{p='/404'}
  if(p==='/healthz')return json(res,200,{ok:true});
  const host=String(req.headers.host||'');
  /* www.anything goes to the same address without www, so a second domain or a test domain keeps working */
  if(host.startsWith('www.'))return go(res,`https://${host.slice(4).replace(/:\d+$/,'')}${req.url}`);
  /* only the main domain is shown to Google; test links and other domains are not */
  if(host.replace(/:\d+$/,'')!==MAIN_HOST)res.setHeader('X-Robots-Tag','noindex');
  if(p==='/api/lead')return req.method==='POST'?await lead(req,res):json(res,405,{error:'POST only'});
  if(p==='/api/reviews'){const d=await reviews();if(!d){res.writeHead(204,{...SEC,'Cache-Control':'public, max-age=600'});return res.end()}return json(res,200,d,{'Cache-Control':'public, max-age=1800'})}
  if(p.startsWith('/admin'))return await admin(req,res,u);
  if(!['GET','HEAD'].includes(req.method))return json(res,405,{error:'Not allowed'});
  if(p.startsWith('/a/')){const n=path.basename(p),f=path.join(ROOT,'a',n),c=/^app\.|\.woff2$/.test(n)?'public, max-age=31536000, immutable':'public, max-age=604800';if(fs.existsSync(f+'.br'))return sendFile(req,res,f+'.br',200,c);if(n&&fs.existsSync(f))return sendFile(req,res,f,200,c);return json(res,404,{error:'Not found'})}
  /* images uploaded in the admin panel */
  if(p.startsWith('/u/')){const n=path.basename(p);if(/^[a-z0-9-]+\.(webp|jpg|png)$/.test(n)&&fs.existsSync(path.join(UPL,n)))return sendFile(req,res,path.join(UPL,n),200,'public, max-age=31536000, immutable');return json(res,404,{error:'Not found'})}
  if(/^\/(robots\.txt|sitemap[a-z-]*\.xml)$/.test(p)&&fs.existsSync(path.join(ROOT,p)))return sendFile(req,res,path.join(ROOT,p));
  const clean=p.toLowerCase().replace(/\/{2,}/g,'/').replace(/\/index\.(html?|php)$/,'/').replace(/[^/]$/,m=>m+(/\.[a-z0-9]{2,5}$/.test(p)?'':'/'));
  /* redirects added in the admin panel come first, then the old website's addresses */
  const rd=REDIR.get(clean);if(rd)return go(res,rd.to+(rd.to.includes('?')?'':u.search),rd.code);
  /* a therapy the clinic no longer offers: all its pages go to the therapies page */
  {const m=clean.match(/^(\/hi)?\/healing-therapies\/clinical-hypnotherapy\//);if(m)return go(res,(m[1]||'')+'/healing-therapies/')}
  if(OLD[clean]||OLD[clean+'/'])return go(res,(OLD[clean]||OLD[clean+'/'])+u.search);
  if(!/^[a-z0-9/-]+$/.test(clean))return sendFile(req,res,path.join(ROOT,'404/index.html.br'),404);
  if(clean!==p&&has(clean))return go(res,clean+u.search);
  if(clean!=='/404/'&&has(clean))return sendFile(req,res,path.join(ROOT,clean,'index.html.br'));
  /* a wrong address inside a real section goes to the closest real page */
  const s=clean.split('/').filter(Boolean);for(let i=s.length-1;i>0;i--){const t='/'+s.slice(0,i).join('/')+'/';if(has(t))return go(res,t,302)}
  return sendFile(req,res,path.join(ROOT,'404/index.html.br'),404)
}catch(e){console.error(e.message);if(!res.headersSent)json(res,500,{error:'Something went wrong'});else res.end()}}).listen(PORT,'0.0.0.0',()=>console.log(`Nirogya website is running on port ${PORT}. Admin password ${PASS?'is set':'is NOT set'}. Alerts: Telegram ${TG_TOKEN&&TG_CHATS.length?'on':'off'}, WhatsApp ${WA_ALERTS.length?'on':'off'}, sheet ${HOOK?'on':'off'}. Reviews: ${G_KEY&&G_PLACE?'live from Google':manual()?'from the settings':'off'}. Website edits: ${Object.keys(PUBC).length?'applying the published edits':'none yet'}. Leads and edits are kept in ${DATA}${KEPT?'':' (NOT permanent: add a volume at /data in Coolify)'}`));
for(const s of['SIGTERM','SIGINT'])process.on(s,()=>process.exit(0));
