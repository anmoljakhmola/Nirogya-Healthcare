/* Nirogya website script. SERVICES and PLACES are filled in by build.js */
(()=>{
const S=__SERVICES__,P=__PLACES__,C=__CFG__;
const HI=document.documentElement.lang==='hi-IN';
/* every message the script shows, in English and Hindi */
const T=HI?{choose:'चुनें, या पता न हो तो खाली छोड़ें',cat:{'home-care':'घर पर देखभाल',physiotherapy:'फिजियोथेरेपी',investigation:'घर पर जाँच','healing-therapies':'हीलिंग थेरेपी'},villages:'चंडीगढ़: गाँव, कॉलोनी और दूसरे इलाके',sectors:'चंडीगढ़: सेक्टर',outside:'कोई और जगह',
  name:'कृपया अपना नाम लिखें',phone:'कृपया सही मोबाइल नंबर लिखें',sending:'भेजा जा रहा है…',thanks:n=>`धन्यवाद, ${n}`,more:'बस एक टैप और',
  okTxt:p=>`आपका अनुरोध हमें मिल गया है। हम आपको ${p} पर कॉल करेंगे। जल्दी हो तो अभी कॉल करें।`,failTxt:'फ़ॉर्म अभी नहीं जा सका। आपकी जानकारी WhatsApp पर तैयार है। नीचे टैप करके भेजें, या हमें कॉल करें।',
  call:n=>'कॉल करें '+n,waMsg:'WhatsApp पर संदेश भेजें',waSend:'WhatsApp पर भेजें',cb:'कॉल बैक का अनुरोध',close:'बंद करें',
  waText:d=>`नमस्ते Nirogya, मैं ${d.name} हूँ। मुझे ${d.service||'देखभाल में मदद'} चाहिए${d.place?', '+d.place+' में':''}। मेरा नंबर ${d.phone} है।${d.extra?' '+d.extra:''}`,
  area:'आपका इलाका',here:'हमारा क्लिनिक यहीं है। ',far:k=>`हमारे सेक्टर 44-C क्लिनिक से सड़क से ${k.replace('about','लगभग')}। `,reach:'नर्स, अटेंडेंट और फिजियो यहाँ आ सकते हैं।',askIn:n=>`${n} में कॉल का अनुरोध करें`,seeAll:n=>`${n} का पूरा पेज`,notList:n=>`“${n}” के लिए कॉल का अनुरोध करें`,tri:'घर पर देखभाल, फिजियोथेरेपी और जाँच आपके पास आ सकती हैं। या सेक्टर 44-C के हमारे क्लिनिक आइए।',off:'यहाँ हम नर्स, अटेंडेंट और केयरटेकर का इंतज़ाम करते हैं। सब कुछ फ़ोन पर तय होता है।',city:n=>`${n} के सेक्टर और इलाके नक्शे पर हैं। अपना इलाका चुनें।`,unk:'इस जगह का पेज अभी नहीं है। अपना नंबर दीजिए, हम कॉल करके बताएँगे कि वहाँ क्या हो सकता है।',ask:'कॉल का अनुरोध करें',offm:'नक्शे से बाहर',nopg:'पेज नहीं है',
  place:n=>n.replace(/^Sector /,'सेक्टर ')}
 :{choose:'Choose, or leave blank if unsure',cat:{'home-care':'Home care',physiotherapy:'Physiotherapy',investigation:'Tests at home','healing-therapies':'Healing therapies'},villages:'Chandigarh: villages and colonies',sectors:'Chandigarh: sectors',outside:'Somewhere else',
  name:'Please enter your name',phone:'Please enter a valid mobile number',sending:'Sending…',thanks:n=>`Thank you, ${n}`,more:'One more tap needed',
  okTxt:p=>'Your request has reached us. We will call you on '+p+'. If it is urgent, call us now.',failTxt:'We could not send the form just now. Your details are ready on WhatsApp. Tap below to send them, or call us.',
  call:n=>'Call '+n,waMsg:'Send a message on WhatsApp',waSend:'Send on WhatsApp',cb:'Request a callback',close:'Close',
  waText:d=>`Hello Nirogya, I am ${d.name}. I need ${d.service||'help with care'}${d.place?' in '+d.place:''}. My number is ${d.phone}.${d.extra?' '+d.extra:''}`,
  area:'Your area',here:'Our clinic is right here. ',far:k=>`${k[0].toUpperCase()+k.slice(1)} by road from our clinic in Sector 44-C. `,reach:'Nurses, attendants and physios can reach you here.',askIn:n=>'Ask for a call in '+n,seeAll:n=>'See all care in '+n,notList:n=>`Ask us about “${n}”`,tri:'Home care, physiotherapy and tests can come to you here. Or visit our clinic in Sector 44-C.',off:'We arrange nurses, attendants and caretakers for homes here. It is all planned with you over the phone.',city:n=>`Sectors and areas of ${n} are on the map. Pick yours.`,unk:'We do not have a page for this place yet. Leave your number and we will call to tell you what we can do there.',ask:'Ask for a call',offm:'Off the map',nopg:'No page yet',
  place:n=>n};
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,body=document.body;
const get=k=>{try{return sessionStorage.getItem(k)||''}catch{return''}},put=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}};
const dl=window.dataLayer=window.dataLayer||[];
const here={service:body.dataset.s||'',place:body.dataset.l||''};
/* ---------- measurement: Google Tag Manager, or GA4, Google Ads and Meta set in site-config.json ---------- */
const TR=C.tr||{},LB=TR.labels||{};
if(TR.ga4||TR.ads){window.gtag=function(){dl.push(arguments)};gtag('js',new Date());TR.ga4&&gtag('config',TR.ga4);TR.ads&&gtag('config',TR.ads)}
if(TR.meta&&!window.fbq){const n=window.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};window._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];fbq('init',TR.meta);fbq('track','PageView')}
const CONV={lead_form_submit:['generate_lead','form','Lead'],price_lead:['generate_lead','price','Lead'],booking_submit:['generate_lead','booking','Schedule'],call_click:['click_to_call','call','Contact'],whatsapp_click:['click_whatsapp','whatsapp','Contact']};
const track=(event,x={})=>{const d={event,page_path:location.pathname,service:x.service??here.service,place:x.place??here.place};dl.push(d);
  const c=CONV[event];
  if(window.gtag&&(TR.ga4||TR.ads)){gtag('event',c?c[0]:event,{form_type:x.form||event,service:d.service,place:d.place});const lab=c&&(LB[c[1]]||(['price','booking'].includes(c[1])?LB.form:''));if(TR.ads&&lab)gtag('event','conversion',{send_to:TR.ads+'/'+lab})}
  if(window.fbq&&TR.meta&&c)fbq('track',c[2],{content_name:d.service||undefined})};

/* ---------- where the visitor came from ---------- */
const q=new URLSearchParams(location.search);
for(const k of['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid'])if(q.get(k))put(k,q.get(k).slice(0,200));
if(!get('first'))put('first',location.pathname);if(!get('ref')&&document.referrer&&!document.referrer.includes(location.host))put('ref',document.referrer.slice(0,300));

/* ---------- forms ---------- */
const wa=t=>`https://wa.me/${C.wa}?text=${encodeURIComponent(t)}`;
function fill(f){
  const s=$('[name=service]',f),l=$('[name=place]',f);
  if(s&&s.tagName==='SELECT'&&s.options.length<3){const now=s.value;s.length=0;s.add(new Option(s.dataset.ph||T.choose,''));let g,c;const only=s.dataset.only?s.dataset.only.split(','):null;
    for(const[sl,n,cat,h]of S){if(only&&!only.includes(sl))continue;if(cat!==c){g=document.createElement('optgroup');g.label=T.cat[c=cat];s.append(g)}g.append(new Option(HI&&h?h:n,n))}s.value=now||here.service;if(s.selectedIndex<0)s.value=''}
  if(l&&l.tagName==='SELECT'&&l.options.length<3){const now=l.value;l.length=0;l.add(new Option(l.dataset.ph||T.choose,''));let g,c;
    for(const[sl,n,k]of P){if(k!==c){g=document.createElement('optgroup');c=k;g.label=typeof k==='string'?k:k?T.villages:T.sectors;l.append(g)}g.append(new Option(T.place(n),n))}l.add(new Option(T.outside,'Somewhere else'));l.value=now||here.place;if(l.selectedIndex<0)l.value=''}
  f.dataset.t=Date.now();
}
const phoneOk=v=>{const d=v.replace(/[^\d+]/g,'');return /^(\+?91|0)?[6-9]\d{9}$/.test(d)||/^\+(?!91)\d{8,14}$/.test(d)};
function err(i,m){const e=i.closest('label').querySelector('.er');i.setAttribute('aria-invalid',!!m);e.textContent=m}
async function send(f){
  const v=n=>($(`[name=${n}]`,f)?.value||'').trim(),name=$('[name=name]',f),ph=$('[name=phone]',f);
  err(name,v('name').length<2?T.name:'');err(ph,phoneOk(v('phone'))?'':T.phone);
  const bad=$('[aria-invalid=true]',f);if(bad)return bad.focus();
  const btn=$('button[type=submit]',f),was=btn.textContent;btn.disabled=true;btn.textContent=T.sending;
  const d={name:v('name'),phone:v('phone'),service:v('service'),place:v('place'),website:v('website'),ms:Date.now()-f.dataset.t,page:location.pathname,first:get('first'),ref:get('ref')};
  for(const k of['type','date','slot','mode','plan'])if(v(k))d[k]=v(k);if(HI)d.lang='hi';
  for(const k of['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid'])if(get(k))d[k]=get(k);
  const text=T.waText({...d,extra:f.dataset.wa||''});
  let ok=false;try{const r=await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d),keepalive:true});ok=r.ok}catch{}
  if(ok)track(d.type==='booking'?'booking_submit':d.type==='estimate'?'price_lead':'lead_form_submit',{service:d.service,place:d.place,form:d.type||'call'});
  const o=document.createElement('div');o.className='ok';o.tabIndex=-1;
  const h=document.createElement('h2'),p=document.createElement('p');
  h.textContent=ok?T.thanks(d.name.split(' ')[0]):T.more;
  p.textContent=ok?(f.dataset.ok||T.okTxt(d.phone)):T.failTxt;
  o.append(h,p);
  const a=document.createElement('a'),b=document.createElement('a');a.className='b';b.className='b k';
  if(ok){a.href='tel:'+C.tel;a.textContent=T.call(C.show);b.href=wa(text);b.textContent=T.waMsg}else{a.href=wa(text);a.textContent=T.waSend;b.href='tel:'+C.tel;b.textContent=T.call(C.show)}
  o.append(a,b);const fmc=f.closest('.fm');f.replaceWith(o);fmc&&$$(':scope>h2,:scope>p,:scope>.bk',fmc).forEach(x=>x.remove());f.dispatchEvent(new CustomEvent('sent'));o.focus({preventScroll:true});o.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});btn.textContent=was;
}
const wire=f=>{fill(f);f.noValidate=true;f.addEventListener('submit',e=>{e.preventDefault();send(f)});$$('input',f).forEach(i=>i.addEventListener('input',()=>i.getAttribute('aria-invalid')==='true'&&err(i,'')))};
const idle=window.requestIdleCallback||(f=>setTimeout(f,60));
const forms=$$('form.lf');idle(()=>forms.forEach(wire));

/* callback window: opens on the same page */
let dlg;const tf=forms.find(f=>!f.closest('.est,.bkg'));const tpl=tf&&tf.closest('.fm').cloneNode(true);
function openForm(pre={}){
  if(!tpl)return location.href='/contact-us/';
  dlg?.remove();dlg=document.createElement('dialog');dlg.className='dl';dlg.setAttribute('aria-label',T.cb);
  const c=tpl.cloneNode(true);c.style.position='relative';c.removeAttribute('id');
  const x=document.createElement('button');x.className='cx';x.type='button';x.setAttribute('aria-label',T.close);x.textContent='×';x.onclick=()=>dlg.close();c.prepend(x);dlg.append(c);body.append(dlg);
  const f=$('form',c);wire(f);if(pre.service)$('[name=service]',f).value=pre.service;if(pre.place){const l=$('[name=place]',f);l.value=pre.place;if(l.value!==pre.place&&l.options){l.add(new Option(pre.place,pre.place));l.value=pre.place}}
  dlg.addEventListener('click',e=>e.target===dlg&&dlg.close());dlg.showModal();$('[name=name]',f).focus();track('callback_open');
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a,[data-cb]');if(!a)return;
  if(a.hasAttribute('data-cb')){e.preventDefault();$('#menu')?.matches(':popover-open')&&$('#menu').hidePopover();return openForm({service:a.dataset.cb||here.service,place:a.dataset.pl})}
  const h=a.getAttribute('href')||'';
  if(h.startsWith('tel:'))track('call_click');else if(h.includes('wa.me'))track('whatsapp_click');
});

/* hide the bottom bar while a form is on screen */
const bar=$('.bar');if(bar&&forms.length&&'IntersectionObserver'in window){const on=new Set;const io=new IntersectionObserver(x=>{x.forEach(i=>i.isIntersecting?on.add(i.target):on.delete(i.target));bar.classList.toggle('off',on.size>0)},{threshold:.45});forms.forEach(f=>io.observe(f))}

/* ---------- city map: search, drag, pinch, tap ---------- */
const mx=$('.mx');
if(mx){
  const pane=$('.mxp',mx),mm=$('.mxm',mx),card=$('.mxc',mx),inp=$('#mxq'),list=$('#mxl');
  let svg,VB,W=1,H=1,k=1,x=0,y=0,places=[],off=[],run=0,draw=0,loading,rt,rt2,tok,hlw,pin,ex,act=-1,hits=[],typed='',still,z1=1,seq=0;
  const BX={chandigarh:[-480,-935,1080,1140],mohali:[-650,150,1180,740],panchkula:[395,-1310,960,1010]},chips=$$('.mxt2 button',mx);
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const load=()=>loading||(loading=fetch(pane.dataset.src).then(r=>r.text()).then(t=>{mm.innerHTML=t;svg=$('svg',mm);VB=svg.viewBox.baseVal;setup()}));
  if('IntersectionObserver'in window){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){load();io.disconnect()}},{rootMargin:'500px'});io.observe(pane)}else load();
  inp.addEventListener('focus',load,{once:true});
  const size=()=>{const r=pane.getBoundingClientRect();W=r.width||1;H=r.height||1},kmax=()=>Math.max(3.2,Math.min(8,VB.width/W*1.15));
  const apply=()=>{x=Math.min(0,Math.max(W-W*k,x));y=Math.min(0,Math.max(H-H*k,y));mm.style.transform=`translate3d(${x}px,${y}px,0) scale(${k})`;pane.classList.toggle('zm',k>1.02);
    const u=W*k/VB.width;pane.classList.toggle('lo',u*34<8.4);const z=Math.max(1,Math.min(2.3,.52/u));if(Math.abs(z-z1)>.04){z1=z;pin.setAttribute('transform',`scale(${z})`);rt.style.strokeWidth=15*z;rt2.style.strokeWidth=3.2*z}
    /* the drawing is a layer while it moves, and is redrawn sharp when it stops */
    pane.classList.add('mv');clearTimeout(still);still=setTimeout(()=>pane.classList.remove('mv'),180)};
  const sx=v=>(v-VB.x)/VB.width*W,sy=v=>(v-VB.y)/VB.height*H;
  const to=(k2,x2,y2,d=700)=>{const k0=k,x0=x,y0=y,id=++run,t0=performance.now();if(calm)d=0;x2=Math.min(0,Math.max(W-W*k2,x2));y2=Math.min(0,Math.max(H-H*k2,y2));
    (function f(n){if(id!==run)return;const p=d?Math.max(0,Math.min(1,(n-t0)/d)):1,e=ease(p);k=k0+(k2-k0)*e;x=x0+(x2-x0)*e;y=y0+(y2-y0)*e;apply();p<1&&requestAnimationFrame(f)})(t0);return id};
  const box=([a,b,w,h],d=900)=>{const k2=Math.max(1,Math.min(kmax(),W/(w/VB.width*W),H/(h/VB.height*H)));return to(k2,W/2-(sx(a+w/2))*k2,H/2-(sy(b+h/2))*k2,d)};
  const chip=c=>chips.forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));
  const show=(c,d)=>{chip(c);c==='all'?to(1,0,0,d):box(BX[c],d)};
  const zoomAt=(f,cx,cy,d=260)=>{const k2=Math.max(1,Math.min(kmax(),k*f)),x2=cx-(cx-x)*k2/k,y2=cy-(cy-y)*k2/k;if(!d){k=k2;x=x2;y=y2;apply()}else to(k2,x2,y2,d)};
  const road=(px,py)=>{const m=Math.round(py+(0>py?66:-66)),r=14,s=Math.sign(px)||1,u=Math.sign(m)||1;if(Math.abs(px)<30)return`M0 0V${m}`;if(Math.abs(m)<20)return`M0 0H${px}`;return`M0 0V${m-u*r}Q0 ${m} ${s*r} ${m}H${px}`};
  function setup(){size();rt=$('.rt',svg);rt2=$('.rt2',svg);tok=$('.tok',svg);hlw=$('.hlw',svg);pin=$('.pin',svg);ex=$('.ex',svg);
    places=$$('a[data-n]',svg).map(a=>{a.setAttribute('tabindex','-1');const d=a.dataset;return{a,n:d.n,x:+d.x,y:+d.y,k:d.k,f:d.f||d.n,w:+d.w,ht:+d.h,h:a.getAttribute('href'),t:!!d.w,c:a.parentNode.getAttribute('class').slice(2),s:(d.n+'|'+(d.a||'')).toLowerCase()}});
    const on=new Set(places.map(p=>p.n));off=P.filter(p=>typeof p[2]==='string'&&!on.has(p[1])).map(([sl,n,g,al])=>{const own=g===n,tri=own&&BX[sl]?sl:'',cs=g.toLowerCase();return{n,f:n,h:own?`/${sl}/`:g==='Punjab'?`/punjab/${sl}/`:`/${cs}/${sl}/`,o:1,tri,g:own||g==='Punjab'?'Punjab':g,s:(n+'|'+(al||'')).toLowerCase(),south:/patiala|sangrur|barnala|bathinda/.test(sl)}});
    off.push({n:'Chandigarh',f:'',h:'/chandigarh/',o:1,tri:'chandigarh',s:'chandigarh'});
    apply();'ResizeObserver'in window&&new ResizeObserver(()=>{size();apply()}).observe(pane);
    const st=mx.dataset.start;if(st&&st!=='all')show(st,0);
    if(inp.value.trim())suggest()}
  function note(title,txt,p){card.innerHTML='<p class="hand"></p><h3></h3><p></p><div class="mxa"><button class="b" type="button" data-cb=""></button><a class="tl"></a></div>';$('.hand',card).textContent=T.area;$('h3',card).textContent=title;$('p:not(.hand)',card).textContent=txt;
    const b=$('button',card),a=$('a',card);b.dataset.pl=p.f??p.n;b.textContent=T.ask;if(p.h){const s=title.replace(/ \(.*\)$/,'');a.href=p.h;a.textContent=T.seeAll(s)}else a.remove();
    if(!calm)card.animate([{opacity:.2,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'})}
  const setForms=v=>$$('[name=place]').forEach(s=>{if([...s.options||[]].some(o=>o.value===v))s.value=v});
  /* the route is drawn from the clinic to the place */
  function line(d){rt.setAttribute('d',d);rt2.setAttribute('d',d);rt2.classList.remove('in');const L=rt.getTotalLength(),id=++draw,t0=performance.now(),D=calm?0:Math.min(1700,600+L*.9);rt.style.strokeDasharray=L;
    return new Promise(ok=>(function f(n){if(id!==draw)return;const q=D?Math.max(0,Math.min(1,(n-t0)/D)):1,e=ease(q),pt=rt.getPointAtLength(L*e);rt.style.strokeDashoffset=L*(1-e);tok.setAttribute('transform',`translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) scale(${z1})`);tok.setAttribute('opacity',q<1||!L?1:0);q<1?requestAnimationFrame(f):(rt2.classList.add('in'),ok())})(t0))}
  function pick(p,user){if(!p)return;const me=++seq;if(user&&inp)inp.value=p.n;places.forEach(q=>q.a.classList.toggle('on',q===p));ex.setAttribute('opacity','0');
    if(p.o){hlw.setAttribute('opacity','0');
      if(p.tri){line('M0 0');show(p.tri);return note(p.n,T.city(p.n),p)}
      chip('all');to(1,0,0,800);const tx=$('text',ex),rc=$('rect',ex),nm=p.n.replace(/,.*| \(.*/,'');tx.textContent=p.south?nm+' ↓':'← '+nm;const w=Math.max(170,(nm.length+3)*(pane.classList.contains('lo')||W*1/VB.width*34<8.4?35:27));rc.setAttribute('width',w);rc.setAttribute('x',0);tx.setAttribute('x',w/2);
      const ey=p.south?838:620,exx=p.south?620:-630;ex.setAttribute('transform',`translate(${exx} ${ey})`);line(road(exx+(p.south?w/2:w),ey+(p.south?-34:0))+(p.south?`V${ey-34}`:`V${ey}`)).then(()=>me===seq&&ex.setAttribute('opacity','1'));
      note(p.n,T.off,p);if(user){setForms(p.f);track('map_pick',{place:p.n})}return}
    hlw.setAttribute('transform',`translate(${p.x} ${p.y})`);hlw.setAttribute('opacity','1');const h=hlw.firstChild,hw=p.t?p.w:34,hh=p.t?p.ht:34;h.setAttribute('x',-hw/2);h.setAttribute('y',-hh/2);h.setAttribute('width',hw);h.setAttribute('height',hh);h.setAttribute('rx',p.t?10:17);
    const done=line(road(p.x,p.y)+(p.t&&p.ht>100?'':`V${p.t?p.y+(p.y<0?1:-1)*p.ht/2:p.y}`));
    const pn=T.place(p.n);note(pn,p.k?(p.n==='Sector 44'?T.here:T.far(p.k))+T.reach:T.tri,p);$('button',card).textContent=T.askIn(pn.replace(/ \(.*\)$/,''));
    if(user){setForms(p.f);track('map_pick',{place:p.n});chip(p.c);
      /* the camera first shows the whole way, then goes in to the place */
      const w=Math.abs(p.x)+420,hh2=Math.abs(p.y)+420,want=Math.min(kmax(),VB.width/W*(W<560?.62:.74)),k1=box([Math.min(0,p.x)-210,Math.min(0,p.y)-250,w,hh2],760);
      done.then(()=>{if(run!==k1||k>=want*.86)return;const k2=Math.max(want,k);to(k2,W/2-sx(p.x)*k2,H/2-sy(p.y)*k2,900)})}}
  /* pointers */
  const pts=new Map();let moved=0,t0=0,vx=0,vy=0,lt=0;
  pane.addEventListener('pointerdown',e=>{if(e.target.closest('.mxz')||!svg)return;seq++;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});run++;if(pts.size===1){moved=0;t0=performance.now();vx=vy=0;lt=t0}if(pts.size>1||k>1.02)try{pane.setPointerCapture(e.pointerId)}catch{}});
  pane.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const r=pane.getBoundingClientRect();
    if(pts.size===2){const [a,b]=[...pts.values()],d0=Math.hypot(a.x-b.x,a.y-b.y);p.x=e.clientX;p.y=e.clientY;const [c,f]=[...pts.values()],d1=Math.hypot(c.x-f.x,c.y-f.y);if(d0>0)zoomAt(d1/d0,(c.x+f.x)/2-r.left,(c.y+f.y)/2-r.top,0);moved=99;return}
    const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
    if(k>1.02){x+=dx;y+=dy;apply();const n=performance.now(),dt=Math.max(8,n-lt);vx=dx/dt*16;vy=dy/dt*16;lt=n}});
  const end=e=>{if(!pts.delete(e.pointerId))return;
    if(e.type==='pointerup'&&!pts.size&&moved<10&&performance.now()-t0<600){const r=pane.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;let best,bd=1e9;for(const q of places){const d=Math.hypot(sx(q.x)*k+x-px,sy(q.y)*k+y-py);if(d<bd){bd=d;best=q}}if(best&&bd<Math.max(30,80*k*W/VB.width))pick(best,1)}
    else if(!pts.size&&k>1.02&&Math.abs(vx)+Math.abs(vy)>1&&!calm&&performance.now()-lt<80){const id=++run;(function f(){if(id!==run)return;x+=vx;y+=vy;vx*=.93;vy*=.93;apply();Math.abs(vx)+Math.abs(vy)>.25&&requestAnimationFrame(f)})()}};
  pane.addEventListener('pointerup',end);pane.addEventListener('pointercancel',end);
  pane.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});
  pane.addEventListener('wheel',e=>{if(!e.ctrlKey||!svg)return;e.preventDefault();const r=pane.getBoundingClientRect();zoomAt(Math.exp(-e.deltaY*.012),e.clientX-r.left,e.clientY-r.top,0)},{passive:false});
  pane.addEventListener('dblclick',e=>{const r=pane.getBoundingClientRect();zoomAt(1.8,e.clientX-r.left,e.clientY-r.top)});
  pane.addEventListener('keydown',e=>{const m={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[e.key];if(m&&k>1.02){e.preventDefault();x+=m[0];y+=m[1];apply()}else if(e.key==='+'||e.key==='=')zoomAt(1.5,W/2,H/2);else if(e.key==='-')zoomAt(1/1.5,W/2,H/2)});
  $$('.mxz button',mx).forEach(b=>b.addEventListener('click',()=>{load().then(()=>{const z=+b.dataset.z;z?zoomAt(z,W/2,H/2,320):show('all',700)})}));
  chips.forEach(b=>b.addEventListener('click',()=>load().then(()=>show(b.dataset.c))));
  /* search */
  const flat=v=>v.toLowerCase().replace(/[,().]/g,' ').replace(/\s+/g,' ').trim(),norm=v=>flat(v).replace(/^(sector|sec|s)\s*-?\s*(?=\d)/,'sector ').replace(/^(phase|ph)\s*-?\s*(?=\d)/,'phase ').replace(/^(\d+[a-z]?)$/,'sector $1');
  /* small spelling mistakes are forgiven */
  const gap=(a,b)=>{let r=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let q=r[0];r[0]=i;for(let j=1;j<=b.length;j++){const c=r[j];r[j]=Math.min(r[j]+1,r[j-1]+1,q+(a[i-1]!==b[j-1]));q=c}}return r[b.length]};
  function suggest(){const q=norm(inp.value);act=-1;typed=inp.value.trim().slice(0,60);if(!q||!places.length){list.hidden=true;hits=[];inp.setAttribute('aria-expanded','false');return}
    const all=[...places,...off],top=a=>a.sort((a,b)=>a[0]-b[0]||(a[1].o?1:0)-(b[1].o?1:0)||a[1].n.length-b[1].n.length).slice(0,7).map(h=>h[1]);
    hits=top(all.map(p=>{const n=flat(p.n);const sc=n===q||(p.tri&&n===q)?0:n.startsWith(q+' ')?1:n.startsWith(q)?1.5:n.split(' ').some(w=>w.startsWith(q))?2:n.includes(q)?3:p.s.includes(q)?4:9;return[sc,p]}).filter(h=>h[0]<9));
    if(!hits.length&&q.length>3&&!/\d/.test(q))hits=top(all.map(p=>{const n=flat(p.n);return[Math.min(gap(q,n),gap(q,n.split(' ').slice(0,q.split(' ').length).join(' '))),p]}).filter(h=>h[0]<=(q.length>6?2:1)));
    const exact=hits.some(h=>flat(h.n)===q);if(!exact&&q.length>2)hits.push({n:typed,f:typed,u:1});
    list.innerHTML='';hits.forEach((p,i)=>{const li=document.createElement('li');li.id='mxo'+i;li.setAttribute('role','option');li.innerHTML='<span></span><small></small>';li.firstChild.textContent=p.u?T.notList(p.n):p.n;li.lastChild.textContent=p.u?'':p.k||(p.o&&!p.tri?T.offm:'');if(p.u)li.className='no';li.addEventListener('pointerdown',e=>{e.preventDefault();choose(p)});list.append(li)});
    list.hidden=false;inp.setAttribute('aria-expanded','true')}
  function choose(p){inp.value=p.n;list.hidden=true;inp.setAttribute('aria-expanded','false');inp.blur();
    if(p.u){seq++;places.forEach(q=>q.a.classList.remove('on'));hlw.setAttribute('opacity','0');ex.setAttribute('opacity','0');line('M0 0');show('all',800);$$('[name=place]').forEach(s=>s.options&&s.add(new Option(p.n,p.n)));hits=[];track('map_unknown',{place:p.n});note(p.n,T.unk,p);if(innerWidth<1000)card.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});return}
    pick(p,1);const r=pane.getBoundingClientRect();if(innerWidth<1000||r.top<0||r.bottom>innerHeight)$('.mxw',mx).scrollIntoView({block:innerWidth<1000?'start':'center',behavior:calm?'auto':'smooth'})}
  inp.addEventListener('input',()=>load().then(suggest));
  inp.addEventListener('keydown',e=>{const n=hits.length;if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!n)return;e.preventDefault();act=(act+(e.key==='ArrowDown'?1:-1)+n)%n;$$('li',list).forEach((l,i)=>l.setAttribute('aria-selected',i===act));inp.setAttribute('aria-activedescendant','mxo'+act)}
    else if(e.key==='Enter'){e.preventDefault();load().then(()=>{if(!hits.length||norm(inp.value)!==norm(typed))suggest();hits.length&&choose(hits[Math.max(0,act)])})}else if(e.key==='Escape'){list.hidden=true}});
  inp.addEventListener('blur',()=>setTimeout(()=>{list.hidden=true;inp.setAttribute('aria-expanded','false')},150));
  document.addEventListener('change',e=>{if(e.target.name==='place'&&places.length){const p=places.find(q=>q.n===e.target.value);p&&pick(p,0)}});
}

/* ---------- who do you need ---------- */
const fi=$('.fi');
if(fi){const out=$('.an',fi),Tt=$('h3',out),X=$('p',out),A=$('a.tl',out),B=$('[data-cb]',out);
  const R={c:['Caretaker','elderly-care','Elderly care','केयरटेकर','बुज़ुर्गों की देखभाल'],a:['Attendant','patient-attendant','Patient attendant','अटेंडेंट','मरीज़ के अटेंडेंट'],n:['Nurse','nursing-care','Nursing care','नर्स','नर्सिंग देखभाल'],p:['Physiotherapist','physiotherapy-at-home','Physiotherapy at home','फिजियोथेरेपिस्ट','घर पर फिजियोथेरेपी'],d:['Doctor visit','doctor-visit-at-home','Doctor visit at home','डॉक्टर विज़िट','घर पर डॉक्टर विज़िट'],l:['Live-in caregiver','live-in-24-hour-care','Live-in 24-hour care','साथ रहने वाला केयरगिवर','24 घंटे साथ रहकर देखभाल'],i:['Critical-care nurse','icu-critical-care','ICU care at home','क्रिटिकल-केयर नर्स','घर पर ICU देखभाल'],s:['Stair-lifting team','staircase-mobility-assistance','Staircase mobility help','सीढ़ी चढ़ाने वाली टीम','सीढ़ियों पर मदद']};
  const F=HI?{t0:'जो लागू हो, टिक करें',x0:'हम सही व्यक्ति सुझाएँगे। एक से ज़्यादा टिक कर सकते हैं।',and:' और ',icu:'इसके लिए पहले इलाज करने वाले डॉक्टर की लिखित मंज़ूरी चाहिए। हमें कॉल करें, हम कमरा, मशीनें और नर्सिंग आपके साथ तय करेंगे।',ln:'साथ रहने वाला केयरगिवर दिन-रात रोज़ की देखभाल करता है। दवा-इलाज के काम के लिए नर्स आती है।',an:'रोज़ की देखभाल के लिए अटेंडेंट, और दवा-इलाज के काम के लिए नर्स की विज़िट। एक ही व्यक्ति से सब करवाने से यह अक्सर बेहतर रहता है।',many:'हम इनके समय ऐसे तय कर सकते हैं कि विज़िट आपस में न टकराएँ।',one:'अपना सेक्टर और समय बताइए, बाकी हम देख लेंगे।',read:n=>n+' के बारे में पढ़ें'}
   :{t0:'Tick what applies',x0:'We will suggest the right person. You can tick more than one.',and:' and ',icu:'This needs your treating doctor’s written approval first. Call us, and we will go through the room, machines and nursing with you.',ln:'A live-in caregiver handles daily care day and night. A nurse visits for the medical tasks.',an:'An attendant for daily care, with nurse visits for medical tasks. This usually works better than one person doing everything.',many:'We can plan their timings together so visits do not clash.',one:'Tell us your sector and timings, and we will take it from there.',read:n=>'Read about '+n.replace(/^[A-Z](?![A-Z])/,m=>m.toLowerCase())};
  fi.addEventListener('change',()=>{const k=$$('input:checked',fi).map(i=>i.value);const has=x=>k.includes(x);let r=k.slice();
    if(has('i'))r=r.filter(x=>x!=='n');if(has('a')||has('l'))r=r.filter(x=>x!=='c');if(has('l'))r=r.filter(x=>x!=='a');r=[...new Set(r)];r.sort((a,b)=>'ilancpds'.indexOf(a)-'ilancpds'.indexOf(b));
    if(!r.length){Tt.textContent=F.t0;X.textContent=F.x0;A.hidden=true;return}
    const n=r.map(x=>R[x][HI?3:0]);Tt.textContent=n.length>1?n.slice(0,-1).join(', ')+F.and+(HI?n.at(-1):n.at(-1).toLowerCase()):n[0];
    X.textContent=has('i')?F.icu:has('l')&&(has('n'))?F.ln:has('a')&&has('n')?F.an:r.length>1?F.many:F.one;
    A.hidden=false;A.href=(HI?'/hi':'')+__LINKS__[R[r[0]][1]];A.textContent=F.read(R[r[0]][HI?4:2]);B.dataset.cb=R[r[0]][2]});
}

/* ---------- what will it cost ---------- */
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
idle(()=>$$('.est').forEach(E=>{const D=JSON.parse(E.dataset.est),f=$('form',E),out=$('.eo',E),plan=$('[name=plan]',f),svc=$('[name=service]',f);let used;
  const val=n=>$(`input[name="${n}"]:checked`,E)?.value;
  const pre=new URLSearchParams(location.search).get('s')||E.dataset.pre;if(pre&&D.pre[pre]){const [w,t]=D.pre[pre].split(':');const i=$(`input[name="e_who"][value="${w}"]`,E);if(i)i.checked=true;if(t){const j=$(`input[name="e_test"][value="${t}"]`,E);if(j)j.checked=true}}
  function calc(){const it=D.items.find(x=>x.id===val('e_who'))||D.items[0];
    $$('[data-for]',E).forEach(g=>g.hidden=g.dataset.for!==it.kind);
    let r,n=1,txt=HI?it.hi:it.en,unit='';
    if(it.kind==='shift'){const h=val('e_hrs')||'d',d=+(val('e_days')||30);r=h==='f'?it.r.h24:it.r.h12;n=d;txt+=', '+D.hrs[h][HI?1:0]+', '+D.days[d][HI?1:0];unit=D.perDay[HI?1:0]}
    else if(it.kind==='visit'){n=+(val('e_vis')||1);r=it.r.visit;txt+=', '+(HI?`${n} विज़िट`:n===1?'1 visit':`${n} visits`);unit=D.perVisit[HI?1:0]}
    else{const t=D.tests.find(x=>x.id===(val('e_test')||D.tests[0].id));r=t.r;txt=(HI?'घर पर जाँच: ':'Test at home: ')+t.name;svc.value=t.svc}
    if(it.kind!=='test')svc.value=it.svc;
    const lo=r&&r[0],hi=r&&r[1];$('.ep',out).textContent=txt;
    if(lo){const a=inr(lo*n),b=hi&&hi!==lo?inr(hi*n):'';$('.ev',out).textContent=(HI?'लगभग ':'About ')+a+(b?' – '+b:'');
      $('.en',out).textContent=(n>1?inr(lo)+(hi&&hi!==lo?' – '+inr(hi):'')+' '+unit+'. ':'')+D.note[HI?1:0];plan.value=txt+' | shown '+a+(b?'–'+b:'')}
    else{$('.ev',out).textContent=D.onCall[HI?1:0];$('.en',out).textContent=D.noPrice[HI?1:0];plan.value=txt}
    f.dataset.wa=(HI?'प्लान: ':'Plan: ')+txt+'.'}
  E.addEventListener('change',e=>{if(e.target.closest('form'))return;calc();if(!used){used=1;track('price_calc',{service:svc.value})}});calc();
}));

/* ---------- book a slot ---------- */
$$('.bkg').forEach(B=>{const D=JSON.parse(B.dataset.bk),f=$('form',B),days=$('.bdy',B),sel=$('[name=service]',f),di=$('[name=date]',f),si=$('[name=slot]',f),mi=$('[name=mode]',f);
  const ist=new Date(Date.now()+(330+new Date().getTimezoneOffset())*6e4),hr=ist.getHours()+ist.getMinutes()/60;
  const fmt=(d,o)=>d.toLocaleDateString(HI?'hi-IN':'en-IN',o),iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  for(let i=0,n=0;n<D.ahead&&i<D.ahead+14;i++){const d=new Date(ist.getFullYear(),ist.getMonth(),ist.getDate()+i);if(D.closed.includes(d.getDay()))continue;
    if(i===0&&!D.slots.some(s=>s.from>hr+1))continue;n++;
    const l=document.createElement('label'),r=document.createElement('input');r.type='radio';r.name='b_day';r.value=iso(d);r.dataset.today=i===0?'1':'';
    const sp=document.createElement('span');sp.innerHTML='<small></small><b></b>';sp.firstChild.textContent=i===0?(HI?'आज':'Today'):i===1?(HI?'कल':'Tomorrow'):fmt(d,{weekday:'short'});sp.lastChild.textContent=fmt(d,{day:'numeric',month:'short'});l.append(r,sp);days.append(l)}
  const pre=new URLSearchParams(location.search).get('s')||B.dataset.pre;if(pre){const hit=S.find(x=>x[0]===pre);if(hit)sel.dataset.pre=hit[1]}
  /* clinic is offered first, except for services that come to the home */
  let touched=0;const mode0=()=>{if(touched)return;const n=(S.find(x=>x[1]===sel.value)||[])[0]||'',c=(S.find(x=>x[1]===sel.value)||[])[2];$(`input[name=b_mode][value="${c==='investigation'||/at-home/.test(n)?'home':'clinic'}"]`,B).checked=true};
  $$('input[name=b_mode]',B).forEach(r=>r.addEventListener('change',()=>touched=1));sel.addEventListener('change',mode0);
  function upd(){const day=$('input[name=b_day]:checked',B),today=day&&day.dataset.today;
    $$('input[name=b_slot]',B).forEach(r=>{r.disabled=!!today&&+r.dataset.from<=hr+1;if(r.disabled&&r.checked)r.checked=false});
    const on=sel.value==='Online physiotherapy';$$('input[name=b_mode]',B).forEach(r=>{const ct=(S.find(x=>x[1]===sel.value)||[])[2]==='healing-therapies'||sel.value==='Physiotherapy at our clinic';const ok=on?r.value==='online':ct?r.value==='clinic':r.value!=='online';r.closest('label').hidden=!ok;if(!ok&&r.checked)r.checked=false});
    if(!$('input[name=b_mode]:checked',B))$(`input[name=b_mode][value="${on?'online':'clinic'}"]`,B).checked=true;
    const m=$('input[name=b_mode]:checked',B).value;mi.value=m;$('.bpl',B).hidden=m!=='home';
    di.value=day?day.value:'';const s=$('input[name=b_slot]:checked',B);si.value=s?s.dataset.label:'';
    $$('.bq',B).forEach(q=>q.removeAttribute('data-err'));
    if(day&&s){const when=fmt(new Date(day.value+'T12:00:00'),{weekday:'short',day:'numeric',month:'short'})+', '+s.dataset.show;
      f.dataset.ok=HI?`${when} के लिए अनुरोध भेज दिया गया। हम WhatsApp या फ़ोन पर पक्का करेंगे। तब तक यह केवल अनुरोध है।`:`Slot requested: ${when}. We will confirm on WhatsApp or by phone. Until then, it is a request.`;
      f.dataset.wa=(HI?'मुझे यह समय चाहिए: ':'I would like ')+when+', '+$('input[name=b_mode]:checked',B).dataset.show+'.'}}
  B.addEventListener('change',upd);
  f.addEventListener('submit',e=>{upd();const miss=[!di.value&&$('.bq[data-q=day]',B),!si.value&&$('.bq[data-q=time]',B)].filter(Boolean);
    if(miss.length){e.preventDefault();e.stopImmediatePropagation();miss.forEach(q=>q.setAttribute('data-err',''));miss[0].scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})}},true);
  idle(()=>{if(sel.dataset.pre){sel.value=sel.dataset.pre;mode0()}upd()});
});

/* ---------- motion. Nothing is hidden if this does not run, and it is off for people who ask for less motion ---------- */
/* a picture that is tapped grows into the picture on the next page */
if(!calm&&'onpagereveal'in window)document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;const im=$('img',a)||a.closest('.p')&&$('.pi img',a.closest('.p'));
  $$('.sc img').forEach(i=>i.style.viewTransitionName='none');if(im&&!a.closest('.hd')){const b=im.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight)im.style.viewTransitionName='ph'}},true);
addEventListener('pageshow',e=>{if(e.persisted)$$('img').forEach(i=>{i.style.viewTransitionName=''})});
if(!calm&&'IntersectionObserver'in window&&body.animate)idle(()=>{const E='cubic-bezier(.16,.8,.24,1)',U='.sec .lead,.rv,.sv>a,.tc,.ch2>article,.cv>a,.tm>li,.jr>li,.vp,.rvx,.st,.mxs,.mxw,.mxc,.p .pt,.q,.lk4>div,.ck li',H='.sec h2';let n=0,t=0;
  const io=new IntersectionObserver(es=>{const now=performance.now();if(now-t>110)n=0;t=now;for(const e of es){if(!e.isIntersecting)continue;const el=e.target;io.unobserve(el);const d=Math.min(n++,6)*65;
    if(el.matches(H))el.animate([{clipPath:'inset(0 0 100% 0)',transform:'translateY(.7em)'},{clipPath:'inset(-10% -10% -20% -10%)',transform:'none'}],{duration:820,delay:d,easing:E,fill:'backwards'});
    else el.animate([{opacity:0,transform:'translate3d(0,34px,0) scale(.985)'},{opacity:1,transform:'none'}],{duration:780,delay:d,easing:E,fill:'backwards'})}},{rootMargin:'0px 0px -6% 0px'});
  $$(U+','+H).forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*.98&&!e.parentElement.closest(U))io.observe(e)})});

/* ---------- Google reviews ---------- */
const rvs=$$('[data-rv]');
if(rvs.length){let got;const show=()=>{if(got)return;got=1;fetch('/api/reviews').then(r=>r.status===200?r.json():null).then(d=>{if(!d||(!d.rating&&!(d.reviews||[]).length))return;
  rvs.forEach(sec=>{const box=$('.rvx',sec),sum=$('.rvs',sec);
    if(d.rating){sum.innerHTML='<b></b><span class="stars"></span><span></span>';sum.firstChild.textContent=(+d.rating).toFixed(1);sum.children[1].style.setProperty('--r',d.rating);sum.children[1].textContent='★★★★★';sum.children[1].setAttribute('aria-label',(+d.rating).toFixed(1)+(HI?' / 5':' out of 5'));sum.lastChild.textContent=d.count?(HI?`Google पर ${d.count.toLocaleString('en-IN')} रिव्यू`:`${d.count.toLocaleString('en-IN')} reviews on Google`):(HI?'Google पर रिव्यू':'Reviews on Google')}
    box.replaceChildren(...(d.reviews||[]).slice(0,3).map(x=>{const c=document.createElement('figure');c.innerHTML='<span class="stars"></span><blockquote></blockquote><figcaption><b></b><small></small></figcaption>';
      const st=c.firstChild;st.style.setProperty('--r',x.rating);st.textContent='★★★★★';st.setAttribute('aria-label',x.rating+(HI?' / 5':' out of 5'));$('blockquote',c).textContent=x.text;
      const who=$('b',c);if(x.authorUrl){const a=document.createElement('a');a.href=x.authorUrl;a.rel='nofollow noopener';a.target='_blank';a.textContent=x.author;who.append(a)}else who.textContent=x.author;$('small',c).textContent=x.when||'';return c}));
    const a=$('.rva',sec);if(d.url)a.href=d.url;sec.hidden=false})}).catch(()=>{})};
  if('IntersectionObserver'in window){const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){show();io.disconnect()}},{rootMargin:'900px'});rvs.forEach(r=>io.observe(r.parentElement||r))}else show()}

/* ---------- tags load after the page is usable: Google Tag Manager, or GA4 / Google Ads and the Meta pixel ---------- */
if(C.gtm||TR.ga4||TR.ads||TR.meta){let done;const add=src=>{const s=document.createElement('script');s.async=1;s.src=src;document.head.append(s)};
  const go=()=>{if(done)return;done=1;if(C.gtm){dl.push({'gtm.start':Date.now(),event:'gtm.js'});add('https://www.googletagmanager.com/gtm.js?id='+C.gtm)}
    if(TR.ga4||TR.ads)add('https://www.googletagmanager.com/gtag/js?id='+(TR.ga4||TR.ads));if(TR.meta)add('https://connect.facebook.net/en_US/fbevents.js')};
  ['pointerdown','keydown','scroll','touchstart'].forEach(e=>addEventListener(e,go,{once:true,passive:true}));addEventListener('load',()=>setTimeout(go,1800))}
})();
