// Serves the website, receives the lead form and runs the /admin page. No packages needed.
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import zlib from 'node:zlib';import crypto from 'node:crypto';
const PORT=process.env.PORT||3000,ROOT=path.resolve('dist'),DATA=process.env.DATA_DIR||'/data',FILE=path.join(DATA,'leads.json');
const PASS=process.env.ADMIN_PASSWORD||'',HOOK=process.env.NOTIFY_WEBHOOK_URL||'';
const CFG=JSON.parse(fs.readFileSync('site-config.json','utf8'));
fs.mkdirSync(DATA,{recursive:true});
/* true when leads are on permanent storage, so a new deploy does not wipe them */
const KEPT=DATA!=='/data'||fs.statSync(DATA).dev!==fs.statSync('/').dev;
let leads=[];try{leads=JSON.parse(fs.readFileSync(FILE,'utf8'))}catch(e){if(e.code!=='ENOENT'){fs.copyFileSync(FILE,FILE+'.broken-'+Date.now());console.error('leads.json could not be read; a copy was kept')}}
const save=()=>{const t=FILE+'.tmp';fs.writeFileSync(t,JSON.stringify(leads));fs.renameSync(t,FILE)};
const SEC={'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'SAMEORIGIN','Permissions-Policy':'camera=(), microphone=(), geolocation=()','Strict-Transport-Security':'max-age=15552000'};
const TYPE={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'};
/* addresses from the old website */
const OLD={'/online-physiotherapy/':'/physiotherapy/online-physiotherapy/','/landing-page/':'/physiotherapy/physiotherapy-at-home/','/partners/':'/about-us/','/about/':'/about-us/','/contact/':'/contact-us/','/investigations/':'/investigation/','/therapies/':'/healing-therapies/','/areas/':'/chandigarh/',
 '/services/nursing-care/':'/home-care/nursing-care/','/services/attendant-support/':'/home-care/patient-attendant/','/services/bed-care-management/':'/home-care/bedridden-patient-care/','/services/home-physiotherapy/':'/physiotherapy/physiotherapy-at-home/','/services/post-operative-medical-care/':'/home-care/post-hospital-care/','/services/critical-care-with-ventilator/':'/home-care/icu-critical-care/','/services/elderly-care-services/':'/home-care/elderly-care/','/services/newborn-baby-care/':'/home-care/newborn-baby-care/','/services/mother-care-after-delivery/':'/home-care/mother-care-after-delivery/',
 '/page-sitemap.xml':'/sitemap.xml','/sitemap_index.xml':'/sitemap.xml','/wp-sitemap.xml':'/sitemap.xml','/favicon.ico':'/a/favicon.png'};
const has=u=>fs.existsSync(path.join(ROOT,u,'index.html.br'));
const go=(res,to,code=301)=>{res.writeHead(code,{Location:to,'Cache-Control':'public, max-age=3600'});res.end()};
const etags=new Map;
function sendFile(req,res,f,code=200,cache){
  const brf=f.endsWith('.br'),ext=path.extname(brf?f.slice(0,-3):f);let tag=etags.get(f);
  const buf=fs.readFileSync(f);if(!tag){tag='"'+crypto.createHash('md5').update(buf).digest('hex').slice(0,16)+'"';etags.set(f,tag)}
  const h={...SEC,'Content-Type':TYPE[ext]||'application/octet-stream','Cache-Control':cache||'public, max-age=300, must-revalidate',Vary:'Accept-Encoding'};
  const ae=String(req.headers['accept-encoding']||'');let out=buf,et=tag;
  if(brf){if(/\bbr\b/.test(ae))h['Content-Encoding']='br';else{out=zlib.brotliDecompressSync(buf);if(/\bgzip\b/.test(ae)){out=zlib.gzipSync(out);h['Content-Encoding']='gzip';et='W/'+tag}}}
  else if(/svg|xml|text/.test(h['Content-Type'])&&/\bgzip\b/.test(ae)){out=zlib.gzipSync(buf);h['Content-Encoding']='gzip';et='W/'+tag}
  h.ETag=et;if(code===200&&req.headers['if-none-match']===et){res.writeHead(304,h);return res.end()}
  h['Content-Length']=out.length;res.writeHead(code,h);res.end(req.method==='HEAD'?undefined:out)}
const body=(req,max=20000)=>new Promise((ok,no)=>{let b='',n=0;req.on('data',c=>{n+=c.length;if(n>max){no(new Error('too big'));req.destroy()}else b+=c});req.on('end',()=>ok(b));req.on('error',no)});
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
  for(const k of['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid'])if(d[k])L[k]=clip(d[k],200);
  if(same)Object.assign(same,{name:L.name,service:L.service||same.service,place:L.place||same.place});else leads.unshift(L);
  try{save()}catch(e){console.error('Could not save lead:',e.message);if(!same)leads.shift();return json(res,500,{error:'Not saved'})}
  json(res,200,{ok:true});
  if(HOOK&&!same)notify(L);
}
async function notify(L,n=0){try{const r=await fetch(HOOK,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...L,time:ist(L.at)}),signal:AbortSignal.timeout(15000)});if(!r.ok)throw new Error('status '+r.status)}catch(e){console.error('Notification failed:',e.message);if(n<2)setTimeout(()=>notify(L,n+1),2e4*(n+1))}}
const ist=t=>new Date(t).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
/* ---------- admin ---------- */
const KEY=crypto.createHash('sha256').update('nirogya:'+PASS).digest();
const sign=e=>e+'.'+crypto.createHmac('sha256',KEY).update(String(e)).digest('hex');
const eq=(a,b)=>{const x=crypto.createHash('sha256').update(String(a)).digest(),y=crypto.createHash('sha256').update(String(b)).digest();return crypto.timingSafeEqual(x,y)};
const authed=r=>{const m=/(?:^|;\s*)na=([^;]+)/.exec(r.headers.cookie||'');if(!m||!PASS)return false;const e=m[1].split('.')[0];return Number(e)>Date.now()&&eq(m[1],sign(e))};
const ADMIN=fs.readFileSync(fs.existsSync('admin.html')?'admin.html':'src/admin.html','utf8');
const csv=()=>{const K=['at','status','name','phone','service','place','note','page','first','ref','utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid'];const q=v=>{let s=String(v??'');if(/^[=+\-@\t]/.test(s))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'};return'\ufeff'+[K.map(k=>k==='at'?'time':k).join(','),...leads.map(l=>K.map(k=>q(k==='at'?ist(l.at):l[k])).join(','))].join('\r\n')};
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
  if(p==='/admin/leads'&&req.method==='GET')return json(res,200,{leads,notify:!!HOOK,kept:KEPT});
  if(p==='/admin/leads.csv'){res.writeHead(200,{...SEC,'Content-Type':'text/csv; charset=utf-8','Cache-Control':'no-store','Content-Disposition':'attachment; filename="nirogya-leads.csv"'});return res.end(csv())}
  if(p==='/admin/update'&&req.method==='POST'){let d={};try{d=JSON.parse(await body(req))}catch{}const i=leads.findIndex(l=>l.id===d.id);if(i<0)return json(res,404,{error:'Not found'});
    if(d.remove)leads.splice(i,1);else{if(['New','Called','Booked','Not interested'].includes(d.status))leads[i].status=d.status;if(typeof d.note==='string')leads[i].note=clip(d.note,500)}save();return json(res,200,{ok:true})}
  if(p==='/admin/logout'&&req.method==='POST')return json(res,200,{ok:true},{'Set-Cookie':'na=; Path=/admin; Max-Age=0'});
  json(res,404,{error:'Not found'})}
/* ---------- web ---------- */
http.createServer(async(req,res)=>{try{
  const u=new URL(req.url,'http://x');let p;try{p=decodeURIComponent(u.pathname)}catch{p='/404'}
  if(p==='/healthz')return json(res,200,{ok:true});
  const host=String(req.headers.host||'');if(host.startsWith('www.'))return go(res,`${CFG.domain}${req.url}`);
  if(/\.(sslip\.io|nip\.io|traefik\.me)(:\d+)?$/.test(host))res.setHeader('X-Robots-Tag','noindex'); /* Coolify test links stay out of Google */
  if(p==='/api/lead')return req.method==='POST'?await lead(req,res):json(res,405,{error:'POST only'});
  if(p.startsWith('/admin'))return await admin(req,res,u);
  if(!['GET','HEAD'].includes(req.method))return json(res,405,{error:'Not allowed'});
  if(p.startsWith('/a/')){const n=path.basename(p),f=path.join(ROOT,'a',n),c=/^app\.|\.woff2$/.test(n)?'public, max-age=31536000, immutable':'public, max-age=604800';if(fs.existsSync(f+'.br'))return sendFile(req,res,f+'.br',200,c);if(n&&fs.existsSync(f))return sendFile(req,res,f,200,c);return json(res,404,{error:'Not found'})}
  if(/^\/(robots\.txt|sitemap[a-z-]*\.xml)$/.test(p)&&fs.existsSync(path.join(ROOT,p)))return sendFile(req,res,path.join(ROOT,p));
  const clean=p.toLowerCase().replace(/\/{2,}/g,'/').replace(/\/index\.(html?|php)$/,'/').replace(/[^/]$/,m=>m+(/\.[a-z0-9]{2,5}$/.test(p)?'':'/'));
  if(OLD[clean]||OLD[clean+'/'])return go(res,(OLD[clean]||OLD[clean+'/'])+u.search);
  if(!/^[a-z0-9/-]+$/.test(clean))return sendFile(req,res,path.join(ROOT,'404/index.html.br'),404);
  if(clean!==p&&has(clean))return go(res,clean+u.search);
  if(clean!=='/404/'&&has(clean))return sendFile(req,res,path.join(ROOT,clean,'index.html.br'));
  /* a wrong address inside a real section goes to the closest real page */
  const s=clean.split('/').filter(Boolean);for(let i=s.length-1;i>0;i--){const t='/'+s.slice(0,i).join('/')+'/';if(has(t))return go(res,t,302)}
  return sendFile(req,res,path.join(ROOT,'404/index.html.br'),404)
}catch(e){console.error(e.message);if(!res.headersSent)json(res,500,{error:'Something went wrong'});else res.end()}}).listen(PORT,'0.0.0.0',()=>console.log(`Nirogya website is running on port ${PORT}. Admin password ${PASS?'is set':'is NOT set'}. Leads are kept in ${FILE}${KEPT?'':' (NOT permanent: add a volume at /data in Coolify)'}`));
for(const s of['SIGTERM','SIGINT'])process.on(s,()=>process.exit(0));
