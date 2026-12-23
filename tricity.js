// Where Mohali and Panchkula places sit on the Tricity map.
// Sector order and town positions follow OpenStreetMap (ODbL), December 2026. A few townships are placed by their neighbours.
// The map is a simple guide. It is not to scale, so no distances are taken from it.
// Mohali follows the same street grid as Chandigarh. Rows of sectors, left to right on the map.
const ROW={8:[57,58,59,60,61,62,63,64,65],9:[null,73,72,71,70,69,68,67,66],10:[null,74,75,76,77,78,79,80,81,82],11:[92,91,90,89,88,87,86,85,84,83]};
const DY=44;                                   // room for the strip of phases on the Chandigarh border
const cell=(i,j)=>[18+(i-5)*87,-16+(j-6)*132+DY];
const corner=(i,j)=>[18+(i-4.5)*87,-16+(j-5.5)*132+DY];
const W=79,H=123,h=(H-4)/2;
export const M={},OTHER=[];                    // M: slug -> [x,y,w,h,big,small]; OTHER: sectors without a page of their own
const SEC=new Set(['65','66','67','68','69','70','71','76','77','78','79','80','82','85','88','89','91']);
const PH={60:['phase-3b1','phase-3b2'],59:['phase-4','phase-5'],62:['phase-8'],64:['phase-10']};
const lab=p=>p.replace('phase-','').toUpperCase();
for(const[j,r]of Object.entries(ROW))r.forEach((n,i)=>{if(!n)return;const[x,y]=cell(i,+j);
  if(PH[n]){const a=PH[n];if(a.length>1)a.forEach((p,k)=>M[p]=[x,y+(k?1:-1)*(h/2+1),W,h-1,lab(p),'Phase']);else M[a[0]]=[x,y,W,H,lab(a[0]),'Phase']}
  else if(n===61)M['phase-7']=[x,y+h/2+1,W,h-1,'7','Phase'];
  else if(n===63)M['phase-9']=[x,y+h/2+1,W,h-1,'9','Phase'];
  else if(n===65){M['phase-11']=[x,y-h/2-1,W,h-1,'11','Phase'];M['sector-65']=[x,y+h/2+1,W,h-1,'65','']}
  else if(SEC.has(String(n)))M['sector-'+n]=[x,y,W,H,String(n),''];
  else OTHER.push([n,x,y,W,H])});
export const UPPER={'sector-61':[cell(4,8)[0],cell(4,8)[1]-h/2-1,W,h-1],'sector-63':[cell(6,8)[0],cell(6,8)[1]-h/2-1,W,h-1]}; // the Chandigarh side of two shared sectors
// phases that share a sector with Chandigarh sit in a strip on the border
[['phase-6',0],['phase-1',1],['phase-2',2],['phase-3a',3]].forEach(([p,i])=>{const[x]=cell(i,7);M[p]=[x,199,W,36,lab(p),'Ph']});
// dots, with a name on the bigger ones: [x,y,label,side]
const D=(x,y,t,s)=>[Math.round(x),Math.round(y),t||'',s||'r'];
export const DOT={'shahi-majra':D(...corner(0,8)),mataur:D(...corner(3,9)),sohana:D(...corner(4,10)),balongi:D(-505,262),
 'tdi-city':D(-500,470,'TDI City','t'),landran:D(-300,902,'Landran','r'),'it-city':D(560,560,'IT City','r'),aerocity:D(585,330,'Aerocity','r'),
 'sunny-enclave-kharar':D(-565,565),kharar:D(-585,700,'Kharar','r'),kurali:D(-600,860,'Kurali','r'),
 nayagaon:D(-390,-885,'Nayagaon','r'),'new-chandigarh':D(-560,-1010,'New Chandigarh','r'),
 zirakpur:D(880,-130,'Zirakpur','r'),baltana:D(800,-255,'Baltana','l'),'peer-muchalla':D(975,-400,'Peer Muchalla','r'),
 'dera-bassi':D(1010,120,'Dera Bassi','r'),banur:D(780,650,'Banur','r'),lalru:D(1030,400,'Lalru','r')};
// Panchkula: its own small sectors, set out in rows in the order they lie on the ground
const PG=[[null,null,null,1,22,23],[null,null,6,2,3],[null,7,5,4,null,null,null,25],[18,8,9,10,11,12,21,24],[17,16,15,14,'12a',20,null,26],[null,null,null,null,19,null,null,27],[null,null,null,null,null,null,null,28]];
const pc=(i,j)=>[610+i*87,-1040+j*100],NOPG=new Set([1,3,5,22]);
export const PK={},PKO=[];PG.forEach((r,j)=>r.forEach((n,i)=>{if(!n)return;const[x,y]=pc(i,j);NOPG.has(n)?PKO.push([n,x,y,79,92]):PK['sector-'+n]=[x,y,79,92,String(n).toUpperCase(),'']}));
PK['mdc-sector-5']=[...pc(-2,0),79,92,'5','MDC'];PK['mdc-sector-4']=[...pc(-1,0),79,92,'4','MDC'];PK['mdc-sector-6']=[...pc(-2,1),79,92,'6','MDC'];
export const PDOT={saketri:D(375,-1140,'Saketri','l'),'old-panchkula':D(740,-1010),chandimandir:D(1115,-1120,'Chandimandir','r'),'amravati-enclave':D(1065,-1165,'Amravati Enclave','r'),
 surajpur:D(1015,-1207),pinjore:D(965,-1249,'Pinjore','r'),kalka:D(910,-1292,'Kalka','r'),ramgarh:D(1219,-335,'Ramgarh','r'),barwala:D(1165,-215,'Barwala','r'),'raipur-rani':D(1195,-275,'Raipur Rani','r')};
