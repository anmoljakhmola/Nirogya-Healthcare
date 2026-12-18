/* Nirogya website script. SERVICES and PLACES are filled in by build.js */
(()=>{
const S=__SERVICES__,P=__PLACES__,C=__CFG__;
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,body=document.body;
const get=k=>{try{return sessionStorage.getItem(k)||''}catch{return''}},put=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}};
const dl=window.dataLayer=window.dataLayer||[];
const here={service:body.dataset.s||'',place:body.dataset.l||''};
const track=(event,x={})=>dl.push({event,page_path:location.pathname,service:x.service??here.service,place:x.place??here.place});

/* ---------- where the visitor came from ---------- */
const q=new URLSearchParams(location.search);
for(const k of['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid'])if(q.get(k))put(k,q.get(k).slice(0,200));
if(!get('first'))put('first',location.pathname);if(!get('ref')&&document.referrer&&!document.referrer.includes(location.host))put('ref',document.referrer.slice(0,300));

/* ---------- forms ---------- */
const CATN={'home-care':'Home care',physiotherapy:'Physiotherapy',investigation:'Tests at home','healing-therapies':'Healing therapies'};
const wa=t=>`https://wa.me/${C.wa}?text=${encodeURIComponent(t)}`;
function fill(f){
  const s=$('[name=service]',f),l=$('[name=place]',f);
  if(s&&s.options.length<3){const now=s.value;s.length=0;s.add(new Option('Choose, or leave blank if unsure',''));let g,c;
    for(const[sl,n,cat]of S){if(cat!==c){g=document.createElement('optgroup');g.label=CATN[c=cat];s.append(g)}g.append(new Option(n,n))}s.value=now||here.service;if(s.selectedIndex<0)s.value=''}
  if(l&&l.options.length<3){const now=l.value;l.length=0;l.add(new Option('Choose your sector or area',''));let g,c;
    for(const[sl,n,k]of P){if(k!==c){g=document.createElement('optgroup');g.label=(c=k)?'Villages, colonies and other areas':'Sectors';l.append(g)}g.append(new Option(n,n))}l.add(new Option('Outside Chandigarh','Outside Chandigarh'));l.value=now||here.place;if(l.selectedIndex<0)l.value=''}
  f.dataset.t=Date.now();
}
const phoneOk=v=>{const d=v.replace(/[^\d+]/g,'');return /^(\+?91|0)?[6-9]\d{9}$/.test(d)||/^\+(?!91)\d{8,14}$/.test(d)};
function err(i,m){const e=i.closest('label').querySelector('.er');i.setAttribute('aria-invalid',!!m);e.textContent=m}
async function send(f){
  const v=n=>($(`[name=${n}]`,f)?.value||'').trim(),name=$('[name=name]',f),ph=$('[name=phone]',f);
  err(name,v('name').length<2?'Please enter your name':'');err(ph,phoneOk(v('phone'))?'':'Please enter a valid mobile number');
  const bad=$('[aria-invalid=true]',f);if(bad)return bad.focus();
  const btn=$('button[type=submit]',f),was=btn.textContent;btn.disabled=true;btn.textContent='Sending…';
  const d={name:v('name'),phone:v('phone'),service:v('service'),place:v('place'),website:v('website'),ms:Date.now()-f.dataset.t,page:location.pathname,first:get('first'),ref:get('ref')};
  for(const k of['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid'])if(get(k))d[k]=get(k);
  const text=`Hello Nirogya, I am ${d.name}. I need ${d.service||'help with care'}${d.place?' in '+d.place:''}. My number is ${d.phone}.`;
  let ok=false;try{const r=await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d),keepalive:true});ok=r.ok}catch{}
  if(ok)track('lead_form_submit',{service:d.service,place:d.place});
  const o=document.createElement('div');o.className='ok';o.tabIndex=-1;
  const h=document.createElement('h2'),p=document.createElement('p');
  h.textContent=ok?`Thank you, ${d.name.split(' ')[0]}`:'One more tap needed';
  p.textContent=ok?'Your request has reached us. We will call you on '+d.phone+'. If it is urgent, call us now.':'We could not send the form just now. Your details are ready on WhatsApp. Tap below to send them, or call us.';
  o.append(h,p);
  const a=document.createElement('a'),b=document.createElement('a');a.className='b';b.className='b k';
  if(ok){a.href='tel:'+C.tel;a.textContent='Call '+C.show;b.href=wa(text);b.textContent='Send a message on WhatsApp'}else{a.href=wa(text);a.textContent='Send on WhatsApp';b.href='tel:'+C.tel;b.textContent='Call '+C.show}
  o.append(a,b);const fmc=f.closest('.fm');f.replaceWith(o);fmc&&$$(':scope>h2,:scope>p',fmc).forEach(x=>x.remove());o.focus({preventScroll:true});o.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});btn.textContent=was;
}
const wire=f=>{fill(f);f.noValidate=true;f.addEventListener('submit',e=>{e.preventDefault();send(f)});$$('input',f).forEach(i=>i.addEventListener('input',()=>i.getAttribute('aria-invalid')==='true'&&err(i,'')))};
const idle=window.requestIdleCallback||(f=>setTimeout(f,60));
const forms=$$('form.lf');idle(()=>forms.forEach(wire));

/* callback window: opens on the same page */
let dlg;const tpl=forms[0]&&forms[0].closest('.fm').cloneNode(true);
function openForm(pre={}){
  if(!tpl)return location.href='/contact-us/';
  dlg?.remove();dlg=document.createElement('dialog');dlg.className='dl';dlg.setAttribute('aria-label','Request a callback');
  const c=tpl.cloneNode(true);c.style.position='relative';c.removeAttribute('id');
  const x=document.createElement('button');x.className='cx';x.type='button';x.setAttribute('aria-label','Close');x.textContent='×';x.onclick=()=>dlg.close();c.prepend(x);dlg.append(c);body.append(dlg);
  const f=$('form',c);wire(f);if(pre.service)$('[name=service]',f).value=pre.service;if(pre.place)$('[name=place]',f).value=pre.place;
  dlg.addEventListener('click',e=>e.target===dlg&&dlg.close());dlg.showModal();$('[name=name]',f).focus();track('callback_open');
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a,[data-cb]');if(!a)return;
  if(a.hasAttribute('data-cb')){e.preventDefault();$('#menu')?.matches(':popover-open')&&$('#menu').hidePopover();return openForm({service:a.dataset.cb||here.service})}
  const h=a.getAttribute('href')||'';
  if(h.startsWith('tel:'))track('call_click');else if(h.includes('wa.me'))track('whatsapp_click');
});

/* hide the bottom bar while a form is on screen */
const bar=$('.bar');if(bar&&forms.length&&'IntersectionObserver'in window){const on=new Set;const io=new IntersectionObserver(x=>{x.forEach(i=>i.isIntersecting?on.add(i.target):on.delete(i.target));bar.classList.toggle('off',on.size>0)},{threshold:.45});forms.forEach(f=>io.observe(f))}

/* ---------- city map ---------- */
const mp=$('.mp[data-live]');
if(mp){
  const svg=$('svg',mp),rt=$('.rt',svg),dot=$('.dt',svg),cap=$('.cap',mp),links=$$('a[data-x]',svg);
  const road=(x,y)=>{const m=Math.round(y+(0>y?66:-66)),r=14,s=Math.sign(x)||1,u=Math.sign(m)||1;if(Math.abs(x)<30)return`M0 0V${m}`;if(Math.abs(m)<20)return`M0 0H${x}`;return`M0 0V${m-u*r}Q0 ${m} ${s*r} ${m}H${x}`};
  let t,run=0;
  const pick=(a,user)=>{links.forEach(l=>l.classList.toggle('on',l===a));const x=+a.dataset.x,y=+a.dataset.y;rt.setAttribute('d',road(x,y));
    const L=rt.getTotalLength(),id=++run;
    cap.innerHTML='';const b=document.createElement('b'),s=document.createElement('span'),k=document.createElement('a');b.textContent=a.dataset.n;s.textContent=a.dataset.d;k.href=a.getAttribute('href');k.className='tl';k.textContent='See care in '+a.dataset.n;cap.append(b,s,k);
    if(calm||!L){rt.style.strokeDasharray='';return}
    const t0=performance.now(),D=Math.min(1500,500+L*1.2);rt.style.strokeDasharray=L;
    (function f(n){if(id!==run)return;const p=Math.min(1,(n-t0)/D),e=1-Math.pow(1-p,3);rt.style.strokeDashoffset=L*(1-e);const q=rt.getPointAtLength(L*e);dot.setAttribute('transform',`translate(${q.x} ${q.y})`);p<1&&requestAnimationFrame(f)})(t0);
    if(user){clearInterval(t);t=0;$$('[name=place]').forEach(s=>{if([...s.options].some(o=>o.value===a.dataset.n))s.value=a.dataset.n})}};
  const form=mp.dataset.live==='form';
  links.forEach(a=>a.addEventListener('click',e=>{if(form&&!a.classList.contains('me')){if(!(a.classList.contains('on')&&!t)){e.preventDefault();pick(a,1)}}}));
  const show=['sector-22','sector-35','manimajra','sector-8','sector-49','sector-15','dhanas','sector-27','sector-38','industrial-area-phase-1'].map(s=>links.find(l=>l.getAttribute('href').includes('/'+s+'/'))).filter(Boolean);
  let i=0;const step=()=>pick(show[i++%show.length]);step();
  if(!calm){const io=new IntersectionObserver(([e])=>{clearInterval(t);if(e.isIntersecting&&t!==0)t=setInterval(step,3400)});t=1;io.observe(svg)}
  document.addEventListener('change',e=>{if(e.target.name==='place'){const a=links.find(l=>l.dataset.n===e.target.value);a&&pick(a,1)}});
  /* phones: sector blocks are smaller than a finger, so the first tap zooms in and the next tap picks */
  const B=svg.getAttribute('viewBox').split(' ').map(Number),tip=$('.osm',mp),tiny=()=>matchMedia('(pointer:coarse)').matches&&svg.getBoundingClientRect().width<700;
  let vb=B.slice(),zid=0,zoomed=0;
  const zb=document.createElement('button');zb.type='button';zb.className='zb';zb.textContent='Whole map';zb.hidden=true;mp.append(zb);
  const go=to=>{const from=vb.slice(),id=++zid,t0=performance.now();const f=n=>{if(id!==zid)return;const p=calm?1:Math.min(1,(n-t0)/420),e=1-Math.pow(1-p,3);vb=from.map((v,k)=>v+(to[k]-v)*e);svg.setAttribute('viewBox',vb.map(v=>v.toFixed(1)).join(' '));p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};
  const zoomAt=(x,y)=>{const w=B[2]/2.4,h=B[3]/2.4,cl=(v,a,b)=>Math.min(Math.max(v,a),b);go([cl(x-w/2,B[0],B[0]+B[2]-w),cl(y-h/2,B[1],B[1]+B[3]-h),w,h]);zoomed=1;zb.hidden=false;mp.classList.add('zm');clearInterval(t);t=0};
  zb.addEventListener('click',()=>{go(B);zoomed=0;zb.hidden=true;mp.classList.remove('zm')});
  svg.addEventListener('click',e=>{if(!tiny()||(zoomed&&e.target.closest('a')))return;e.preventDefault();e.stopPropagation();const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());zoomAt(q.x,q.y)},true);
  if(tiny()&&tip)tip.textContent='Tap the map to zoom in, then tap your sector. Dots are villages and colonies. The red mark is our clinic.';
}

/* ---------- who do you need ---------- */
const fi=$('.fi');
if(fi){const out=$('.an',fi),T=$('h3',out),X=$('p',out),A=$('a.tl',out),B=$('[data-cb]',out);
  const R={c:['Caretaker','elderly-care','Elderly care'],a:['Attendant','patient-attendant','Patient attendant'],n:['Nurse','nursing-care','Nursing care'],p:['Physiotherapist','physiotherapy-at-home','Physiotherapy at home'],d:['Doctor visit','doctor-visit-at-home','Doctor visit at home'],l:['Live-in caregiver','live-in-24-hour-care','Live-in 24-hour care'],i:['Critical-care nurse','icu-critical-care','ICU care at home'],s:['Stair-lifting team','staircase-mobility-assistance','Staircase mobility help']};
  fi.addEventListener('change',()=>{const k=$$('input:checked',fi).map(i=>i.value);const has=x=>k.includes(x);let r=k.slice();
    if(has('i'))r=r.filter(x=>x!=='n');if(has('a')||has('l'))r=r.filter(x=>x!=='c');if(has('l'))r=r.filter(x=>x!=='a');r=[...new Set(r)];r.sort((a,b)=>'ilancpds'.indexOf(a)-'ilancpds'.indexOf(b));
    if(!r.length){T.textContent='Tick what applies';X.textContent='We will suggest the right person. You can tick more than one.';A.hidden=true;return}
    const n=r.map(x=>R[x][0]);T.textContent=n.length>1?n.slice(0,-1).join(', ')+' and '+n.at(-1).toLowerCase():n[0];
    X.textContent=has('i')?'This needs your treating doctor’s written approval first. Call us, and we will go through the room, machines and nursing with you.':has('l')&&(has('n'))?'A live-in caregiver handles daily care day and night. A nurse visits for the medical tasks.':has('a')&&has('n')?'An attendant for daily care, with nurse visits for medical tasks. This usually works better than one person doing everything.':r.length>1?'We can plan their timings together so visits do not clash.':'Tell us your sector and timings, and we will take it from there.';
    A.hidden=false;A.href=__LINKS__[R[r[0]][1]];A.textContent='Read about '+R[r[0]][2].replace(/^[A-Z](?![A-Z])/,m=>m.toLowerCase());B.dataset.cb=R[r[0]][2]});
}

/* ---------- animated instruments ---------- */
const TAU=Math.PI*2;
function start(cv){
  const g=cv.getContext('2d'),o=JSON.parse(cv.dataset.art);let W,H,run=0,raf;
  const css=getComputedStyle(cv),ink=css.color,acc=css.getPropertyValue('--acc').trim()||'#F3BE22';
  const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);g.lineCap=g.lineJoin='round'};
  const ln=(pts,w=3,c=ink,a=1)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.globalAlpha=1};
  const dot=(x,y,r,c=acc,a=1)=>{g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.globalAlpha=1};
  const tx=(s,x,y,z,al='center',c=ink,a=1)=>{g.globalAlpha=a;g.fillStyle=c;g.font=`740 ${z}px Anek,AnekFb,sans-serif`;g.textAlign=al;g.fillText(s,x,y);g.globalAlpha=1};
  const grid=()=>{g.globalAlpha=.13;g.strokeStyle=ink;g.lineWidth=1;g.beginPath();for(let x=.5;x<W;x+=22){g.moveTo(x,0);g.lineTo(x,H)}for(let y=.5;y<H;y+=22){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();g.globalAlpha=1};
  const G=(x,m,s,a)=>a*Math.exp(-((x-m)**2)/(2*s*s));
  const ecg=p=>G(p,.2,.025,.14)+G(p,.36,.008,-.14)+G(p,.385,.011,1)+G(p,.415,.011,-.26)+G(p,.62,.045,.27);
  const sweep=(fn,y,h,t,sp,w=3,c=ink,x0=0,x1=W)=>{const L=x1-x0,hd=(t*sp)%L,gap=34;for(const[a,b]of[[0,hd],[hd+gap,L]]){if(b-a<2)continue;const pt=[];for(let x=a;x<=b;x+=2){const tt=x<=hd?t-(hd-x)/sp:t-(hd+L-x)/sp;pt.push([x0+x,y-fn(tt)*h])}ln(pt,w,c)}dot(x0+hd,y-fn(t)*h,w*1.7,acc)};
  const draw={
    dial(t){const R=Math.min(W,H)/2-14,x=W/2,y=H/2,an=h=>h/24*TAU-Math.PI/2,h=(t*1.15+7)%24;
      g.lineWidth=R*.16;g.globalAlpha=.16;g.strokeStyle=ink;g.lineCap='butt';g.beginPath();g.arc(x,y,R*.86,0,TAU);g.stroke();g.globalAlpha=1;
      (o.arcs||[]).forEach(([a,b])=>{g.strokeStyle=acc;g.globalAlpha=h>=a&&h<=b?1:.82;g.lineWidth=R*(h>=a&&h<=b?.21:.16);g.beginPath();g.arc(x,y,R*.86,an(a),an(b));g.stroke()});g.globalAlpha=1;g.lineCap='round';
      if(o.marks)for(let i=0;i<o.marks;i++){const m=i*24/o.marks,d=Math.abs(h-m)<.5,a=an(m);dot(x+Math.cos(a)*R*.86,y+Math.sin(a)*R*.86,R*(d?.095:.062))}
      for(let i=0;i<24;i++){const a=an(i),k=i%6?.04:.09;ln([[x+Math.cos(a)*R*.7,y+Math.sin(a)*R*.7],[x+Math.cos(a)*R*(.7-k),y+Math.sin(a)*R*(.7-k)]],i%6?1.5:3)}
      const a=an(h);ln([[x+Math.cos(a)*R*.46,y+Math.sin(a)*R*.46],[x+Math.cos(a)*R*1.0,y+Math.sin(a)*R*1.0]],4);
      const m=Math.floor(h%1*6)*10,hh=Math.floor(h);tx(`${hh%12||12}:${String(m).padStart(2,0)}`,x,y+R*.08,R*.36);tx(hh<12?'am':'pm',x,y+R*.29,R*.17,'center',ink,.8)},
    trace(t){grid();const k=o.k;
      if(k==='ecg')sweep(s=>ecg((s*1.2)%1),H*.64,H*.42,t,W/4.2,3.4);
      if(k==='monitor'){const X=W*.74,f=[[s=>ecg((s*1.25)%1),.3,.2,'HR','76',acc],[s=>{const p=(s*1.25+.75)%1;return Math.max(0,Math.sin(p*Math.PI)**3*.9+G(p,.68,.06,.22))},.59,.15,'SpO2','97',ink],[s=>Math.sin(s*1.7)*.5,.82,.13,'Resp','16',ink]];f.forEach(([fn,y,h,l,n,c])=>{sweep(fn,H*y,H*h,t,W/5,2.8,c,0,X);tx(l,X+16,H*y-H*.1,Math.min(15,H*.07),'left',c,.85);tx(n,X+16,H*y+H*.045,Math.min(40,H*.17),'left',c)})}
      if(k==='eeg')for(let i=0;i<6;i++){const a=i*1.7;sweep(s=>(Math.sin(s*9+a)*.5+Math.sin(s*17.3+a*2)*.32+Math.sin(s*4.1+a)*.4+Math.sin(s*31+a)*.12)*(.6+.5*Math.sin(s*.8+a)),H*(.13+i*.15),H*.06,t,W/5.5,2,ink)}
      if(k==='ncv'){const p=(t%2.6)/2.6;[[.34,.3],[.74,.46]].forEach(([y,l],i)=>{const f=x=>G(x,.1,.006,.7)-G(x,.115,.006,.5)+G(x,l+.05,.03,.85)-G(x,l+.14,.035,.5),n=Math.min(1,p*1.35),pt=[];for(let x=0;x<=n;x+=.004)pt.push([x*W,H*y-f(x)*H*.22]);ln(pt,3.2);dot(n*W,H*y-f(n)*H*.22,5);if(p>.5){const yy=H*(y+.14);ln([[W*.1,yy],[W*l,yy]],2.5,acc);ln([[W*.1,yy-6],[W*.1,yy+6]],2.5,acc);ln([[W*l,yy-6],[W*l,yy+6]],2.5,acc)}tx(i?'Elbow':'Wrist',W-12,H*(y-.12),15,'right',ink,.85)})}
      if(k==='pft'){const X=W*.16,Y=H*.6,w=W*.72,h=H*.48,p=Math.min(1,(t%5)/3.4),pt=[];ln([[X,H*.06],[X,H*.94]],2,ink,.6);ln([[X,Y],[X+w+18,Y]],2,ink,.6);const at=u=>{if(u<.5){const v=u*2;return[X+v*w,Y-h*(v<.12?Math.sin(v/.12*Math.PI/2):Math.pow(1-(v-.12)/.88,1.15))]}const v=(u-.5)*2;return[X+w*(1-v),Y+Math.sin(v*Math.PI)*h*.62]};for(let u=0;u<=p;u+=.006)pt.push(at(u));ln(pt,4);const e=at(p);dot(e[0],e[1],7);tx('Out',X+w*.42,Y-h*.78,16,'left',ink,.85);tx('In',X+w*.5,Y+h*.45,16,'center',ink,.85)}
      if(k==='sleep'){const s=[0,0,1,2,3,3,2,1,4,1,2,3,3,2,4,4,1,2,2,1,4,4,4,1,2,1,4,4,4,0],nm=['Awake','Light','Light','Deep','REM'],yy=[.14,.46,.6,.84,.3],X=64,w=W-X-14,p=Math.min(1,(t%9)/7);[['Awake',.14],['REM',.3],['Light',.53],['Deep',.84]].forEach(([n,y])=>{tx(n,8,H*y+5,14,'left',ink,.85);ln([[X,H*y],[W-14,H*y]],1,ink,.18)});const pt=[],n=s.length,q=p*n;for(let i=0;i<q;i++){const y=H*yy[s[i]];pt.push([X+i/n*w,y],[X+Math.min(i+1,q)/n*w,y])}ln(pt,4);const e=pt.at(-1);e&&dot(e[0],e[1],6)}},
    joint(t){const s=.5-.5*Math.cos(t*.9),sh=o.k==='shoulder',u=Math.min(W,H*1.25),L=u*.34,limb=(a,b,w,c)=>ln([a,b],w,c);let J,A,B,deg;
      if(sh){J=[W*.46,H*.4];deg=Math.round(18+s*147);const a=Math.PI/2-deg*Math.PI/180;limb([J[0]-u*.07,J[1]+u*.03],[J[0]-u*.07,H*.95],u*.13,ink);dot(J[0]-u*.07,J[1]-u*.16,u*.075,ink);B=[J[0]+Math.cos(a)*L*1.15,J[1]+Math.sin(a)*L*1.15];arc(J,L*.75,Math.PI/2,a,true);limb(J,B,u*.065,acc);dot(B[0],B[1],u*.04,acc)}
      else{J=[W*.5,H*.34];deg=Math.round(8+s*112);const a=deg*Math.PI/180;A=[J[0]-L*1.05,J[1]];B=[J[0]+Math.cos(a)*L*1.1,J[1]+Math.sin(a)*L*1.1];arc(J,L*.68,0,a,false);limb(A,J,u*.1,ink);ln([J,[J[0]+L*1.1,J[1]]],2,ink,.35);limb(J,B,u*.078,acc);const f=a+Math.PI/2*-1;limb(B,[B[0]+Math.cos(f)*u*.07,B[1]+Math.sin(f)*u*.07],u*.05,acc)}
      dot(J[0],J[1],u*.042,ink);dot(J[0],J[1],u*.018,acc);tx(deg+'°',sh?W*.8:W*.2,H*.9,Math.min(64,H*.24),'center');
      function arc(c,r,a0,a1,cc){g.strokeStyle=ink;g.lineWidth=2.5;g.globalAlpha=.8;g.beginPath();g.arc(c[0],c[1],r,a0,a1,cc);g.stroke();g.globalAlpha=1;for(let d=0;d<=150;d+=15){const a=cc?Math.PI/2-d*Math.PI/180:d*Math.PI/180;if(!cc&&d>135)break;ln([[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r],[c[0]+Math.cos(a)*(r+(d%45?6:12)),c[1]+Math.sin(a)*(r+(d%45?6:12))]],2,ink,.55)}}},
    gait(t){const v=o.speed||1,u=H*.82,ph=t*2.6*v,run=v>1.4,x=W*.5,gy=H*.9,hip=[x,gy-u*.47+Math.abs(Math.sin(ph))*u*(run?.035:.014)],lean=run?.2:.05,th=u*.23,sn=u*.23;
      const off=(t*v*W*.22)%(W*.18);for(let i=-1;i<8;i++){const X=i*W*.18-off;ln([[X,gy+6],[X+W*.08,gy+6]],4,ink,.4);ln([[X+W*.08,gy+12],[X+W*.18,gy+12]],2,acc)}
      const neck=[hip[0]+Math.sin(lean)*u*.3,hip[1]-Math.cos(lean)*u*.3];
      const leg=(p,c,w)=>{const a=Math.sin(p)*(run?.72:.44)+(run?.12:0),k=Math.max(0,Math.sin(p+Math.PI*.5+.35))*(run?1.5:.95)+.08,K=[hip[0]+Math.sin(a)*th,hip[1]+Math.cos(a)*th],F=[K[0]+Math.sin(a-k)*sn,K[1]+Math.cos(a-k)*sn];ln([hip,K,F,[F[0]+u*.055,F[1]+u*.004]],w,c);dot(K[0],K[1],w*.36,c===ink?acc:ink)};
      const arm=(p,c,w)=>{const a=Math.sin(p)*(run?.8:.42),e=run?1.5:.35,E=[neck[0]+Math.sin(a)*u*.15,neck[1]+u*.03+Math.cos(a)*u*.15];ln([[neck[0],neck[1]+u*.03],E,[E[0]+Math.sin(a+e)*u*.14,E[1]+Math.cos(a+e)*u*.14]],w,c)};
      arm(ph,acc,u*.034);leg(ph+Math.PI,acc,u*.052);ln([hip,neck],u*.075);dot(neck[0]+Math.sin(lean)*u*.09,neck[1]-u*.095,u*.062,ink);leg(ph,ink,u*.052);arm(ph+Math.PI,ink,u*.034)},
    stairs(t){const n=6,w=W*.76/n,h=H*.6/n,x0=W*.1,y0=H*.92,p=(t*.55)%n,i=Math.floor(p),f=p-i,e=f<.5?2*f*f:1-2*(1-f)**2,pt=[[0,y0],[x0,y0]];for(let k=0;k<n;k++)pt.push([x0+k*w,y0-(k+1)*h],[x0+(k+1)*w,y0-(k+1)*h]);pt.push([W,y0-n*h]);ln(pt,5);const at=q=>{q=Math.max(0,Math.min(n-.01,q));const a=Math.floor(q),b=q-a;return[x0+(q+.35)*w,y0-(a+Math.min(1,b*1.6)+ (a<n?0:0))*h-h*.6]};
      const q=i+e,c=at(q+.6),a=at(q+1.9),b=at(q-.7),z=H*.12;const P=(m,c2)=>{ln([[m[0],m[1]],[m[0],m[1]-z*1.5]],z*.42,c2);dot(m[0],m[1]-z*2.15,z*.34,c2)};P(b,ink);P(a,ink);ln([[c[0]-z*.7,c[1]-z*2],[c[0]-z*.6,c[1]-z*.6],[c[0]+z*.7,c[1]-z*.6],[c[0]+z*.8,c[1]+z*.3]],6,acc);dot(c[0]-z*.2,c[1]-z*2.2,z*.34,acc);ln([[c[0]-z*.25,c[1]-z*1.7],[c[0]-z*.1,c[1]-z*.85]],z*.4,acc);ln([[b[0],b[1]-z*1.1],[c[0]-z*.65,c[1]-z*1.3]],3);ln([[a[0],a[1]-z*1.1],[c[0]+z*.7,c[1]-z*.6]],3)},
    wave(t){const x=W/2,y=H/2,R=Math.min(W,H)*.47,k=o.k;
      if(k==='fork'||k==='field'){const f=k==='fork'?9:3.4;for(let i=-2;i<=2;i++){const pt=[];for(let a=0;a<=W;a+=3)pt.push([a,y+i*H*.13+Math.sin(a/W*TAU*f/2-t*(k==='fork'?5:1.6)+i*.5)*H*(k==='fork'?.05:.085)*(.5+.5*Math.sin(a/W*Math.PI))]);ln(pt,i?2:4.5,i?ink:acc,i?.55:1)}return}
      if(k==='seven'||k==='spine'){const n=k==='seven'?7:9;for(let i=0;i<n;i++){const Y=H*(.08+.84*i/(n-1)),X=x+(k==='spine'?Math.sin(i/n*TAU)*W*.05:0),p=.5+.5*Math.sin(t*1.5-i*.7);for(let r=1;r<4;r++){g.globalAlpha=.6*(1-r/4)*p;g.strokeStyle=ink;g.lineWidth=2;g.beginPath();g.ellipse(X,Y,(14+r*20*(.6+p))*W/420,(5+r*5)*H/300,0,0,TAU);g.stroke()}g.globalAlpha=1;dot(X,Y,5+p*5)}return}
      if(k==='spiral'){g.strokeStyle=ink;g.lineWidth=3;g.beginPath();for(let a=0;a<TAU*5;a+=.06){const r=R*a/(TAU*5),b=a-t*.8;g.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r)}g.stroke();dot(x,y,7+2*Math.sin(t*2));return}
      if(k==='calm'){const b=.5-.5*Math.cos(t*TAU/10);for(let i=6;i>0;i--){g.globalAlpha=.12+.1*(6-i);g.strokeStyle=ink;g.lineWidth=2.5;g.beginPath();g.arc(x,y,R*(.16+.84*i/6*(.45+.55*b)),0,TAU);g.stroke()}g.globalAlpha=1;dot(x,y,R*(.1+.12*b));tx(Math.sin(t*TAU/10)>0?'Breathe in':'Breathe out',x,H-6,17);return}
      for(let i=0;i<7;i++){const p=((t*.22+i/7)%1),r=R*p;g.globalAlpha=(1-p)*.9;g.strokeStyle=i%2?ink:acc;g.lineWidth=3.5*(1-p)+.8;g.beginPath();for(let a=0;a<=TAU+.05;a+=.05){const q=r+Math.sin(a*8+t*3)*7*(1-p);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.stroke()}g.globalAlpha=1;dot(x,y,9)}
  }[o.t];
  if(!draw)return;size();
  const loop=n=>{if(!run)return;g.clearRect(0,0,W,H);draw(n/1000);raf=requestAnimationFrame(loop)};
  const still=()=>{g.clearRect(0,0,W,H);draw(2.2)};
  if(calm){still();return}
  new IntersectionObserver(([e])=>{if(e.isIntersecting&&!run){run=1;raf=requestAnimationFrame(loop)}else if(!e.isIntersecting){run=0;cancelAnimationFrame(raf)}}).observe(cv);
  new ResizeObserver(()=>{const r=cv.getBoundingClientRect();if(Math.abs(r.width-W)>1||Math.abs(r.height-H)>1)size()}).observe(cv);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else if(run)raf=requestAnimationFrame(loop)});
}
const cvs=$$('canvas[data-art]');if(cvs.length)idle(()=>cvs.forEach(start));

/* ---------- Google Tag Manager: loads after the page is usable ---------- */
if(C.gtm){let done;const go=()=>{if(done)return;done=1;dl.push({'gtm.start':Date.now(),event:'gtm.js'});const s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtm.js?id='+C.gtm;document.head.append(s)};
  ['pointerdown','keydown','scroll','touchstart'].forEach(e=>addEventListener(e,go,{once:true,passive:true}));addEventListener('load',()=>setTimeout(go,1800))}
})();
