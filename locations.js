// Every place in Chandigarh that gets its own pages.
// Coordinates: OpenStreetMap contributors. km = road distance from the Sector 44-C clinic (OSRM / OpenStreetMap).
// home: kothi = independent houses | mixed = govt quarters + houses | flats = CHB flats and societies
//       village = village lanes | campus = institutional | works = industrial / transport
const S = [
 [1,76.8010,30.7560,7.8,'campus','north',['Capitol Complex','Sukhna Lake','Rock Garden']],
 [2,76.79137,30.76379,8.8,'kothi','north',['Uttar Marg','Leisure Valley']],
 [3,76.79616,30.75829,8.1,'kothi','north',['Bougainvillea Garden','Punjab Bhawan','Haryana Bhawan']],
 [4,76.80141,30.75186,7.0,'kothi','north',['Leisure Valley side','Jan Marg']],
 [5,76.80678,30.74556,7.4,'kothi','north',['Sukhna Lake side','Uttar Marg']],
 [6,76.81245,30.73903,8.8,'kothi','north',['Raj Bhawan','Chandigarh Golf Club side']],
 [7,76.80428,30.73587,6.6,'kothi','north',['Madhya Marg SCO market','Sector 7 inner market']],
 [8,76.79945,30.74170,6.5,'kothi','north',['Sector 8 inner market','Madhya Marg','DAV Public School']],
 [9,76.79393,30.74740,6.2,'kothi','north',['UT Secretariat','Carmel Convent School','Sector 9 SCO market']],
 [10,76.78896,30.75419,7.4,'kothi','north',['Government Museum and Art Gallery','DAV College','Leisure Valley']],
 [11,76.78450,30.75987,8.0,'kothi','north',['Government colleges, Sector 11','Sector 11 market']],
 [12,76.77750,30.76500,9.2,'campus','north',['PGIMER','Punjab Engineering College']],
 [14,76.76800,30.75950,7.5,'campus','north',['Panjab University','Botanical Garden']],
 [15,76.77265,30.75299,7.0,'mixed','north',['Patel Market','Rehri Market, Sector 15']],
 [16,76.77752,30.74676,5.9,'kothi','north',['Rose Garden','GMSH-16','Cricket Stadium']],
 [17,76.78259,30.74007,5.0,'campus','central',['City Centre plaza','ISBT-17']],
 [18,76.78825,30.73450,5.0,'kothi','central',['Tagore Theatre','Sector 18 market']],
 [19,76.79306,30.72830,5.2,'mixed','central',['Sadar Bazaar','Palika Bazaar','Le Corbusier Centre']],
 [20,76.78158,30.72118,4.3,'mixed','central',['Sector 20 market','Dakshin Marg']],
 [21,76.77654,30.72690,3.9,'mixed','central',['Sector 21 market','Himalaya Marg']],
 [22,76.77135,30.73343,3.6,'mixed','central',['Shastri Market','Aroma Chowk','Kiran Cinema']],
 [23,76.76620,30.73992,4.4,'mixed','central',["Children's Traffic Park",'Bal Bhawan']],
 [24,76.76173,30.74578,5.1,'mixed','central',['Sector 24 market']],
 [25,76.75673,30.75165,6.7,'campus','central',['Panjab University south campus','Dental College']],
 [26,76.80911,30.73001,7.7,'mixed','central',['Grain Market','Transport Chowk','Sacred Heart School'],['Sector 26 East']],
 [27,76.79842,30.72275,6.1,'kothi','central',['Press Club','Bhavan Vidyalaya']],
 [28,76.80372,30.71719,7.0,'kothi','central',['Himachal Bhawan','Madhya Marg side']],
 [29,76.79242,30.71026,5.5,'mixed','central',['The Tribune office','Tribune Chowk']],
 [30,76.78697,30.71568,5.1,'mixed','central',['CSIO campus','Sector 30 market']],
 [31,76.78109,30.70288,4.3,'mixed','south',['Japanese Garden','Purv Marg']],
 [32,76.77529,30.70839,3.4,'mixed','south',['GMCH-32','SD College']],
 [33,76.77014,30.71413,2.6,'kothi','south',['Terraced Garden']],
 [34,76.76521,30.71992,2.6,'mixed','south',['Sub-City Centre','Exhibition Ground','Piccadily Square']],
 [35,76.75989,30.72612,2.4,'kothi','south',['Sector 35 market','Himalaya Marg hotels']],
 [36,76.75491,30.73247,3.1,'kothi','south',['Garden of Fragrance','MCM DAV College','ISKCON Temple']],
 [37,76.75034,30.73853,4.2,'mixed','south',['Sector 37 market','Batra Cinema']],
 [38,76.74577,30.74468,4.9,'mixed','south',['Vivek High School','Sector 38 market']],
 [39,76.73028,30.74374,6.6,'flats','south',['Vegetable market, Sector 39','Jiri Mandi Chowk']],
 [40,76.73540,30.73798,4.9,'mixed','south',['Delhi Public School','Sector 40 market']],
 [41,76.73780,30.73254,4.1,'mixed','south',['Sector 41 market','Badheri side']],
 [42,76.74315,30.72608,1.8,'mixed','south',['Sports Complex and Hockey Stadium','Garden of Palms','Government College for Girls']],
 [43,76.74879,30.71909,0.8,'mixed','south',['ISBT-43','District Courts','Judicial Academy']],
 [44,76.75411,30.71290,0.4,'mixed','south',['Our clinic, SCO 269, Sector 44-C','Sector 44 market']],
 [45,76.75693,30.70659,1.3,'mixed','south',['Sector 45 market','Burail side']],
 [46,76.76423,30.70140,3.7,'mixed','south',['Government College, Sector 46','Sector 46 market']],
 [47,76.76905,30.69581,3.8,'flats','south',['Sector 47 market','Purv Marg side']],
 [48,76.75732,30.68794,4.0,'flats','south',['Group housing societies, Sector 48','Vikas Marg side']],
 [49,76.75214,30.69403,2.9,'flats','south',['Valley of Animals','Group housing societies, Sector 49']],
 [50,76.74775,30.70000,2.2,'flats','south',['Government College of Commerce','Group housing societies, Sector 50']],
 [51,76.74276,30.70562,2.1,'flats','south',['Model Jail side','Group housing societies, Sector 51']],
 [52,76.73725,30.71217,2.2,'flats','south',['Kajheri side','Vikas Marg']],
 [53,76.73215,30.71924,4.4,'flats','south',['Garden of Springs','Vikas Marg']],
 [54,76.72627,30.72443,4.6,'flats','south',['Mohali Phase 2 border']],
 [55,76.72283,30.73008,4.4,'flats','south',['CHB flats, Sector 55','Palsora side']],
 [56,76.71890,30.73665,5.4,'flats','south',['CHB flats, Sector 56','Mohali Phase 6 border'],['Sector 56 West']],
 [61,76.72604,30.70505,3.5,'flats','south',['CHB flats, Sector 61','Mohali Phase 7 border']],
 [63,76.73648,30.69297,3.6,'flats','south',['CHB flats, Sector 63','Mohali Phase 9 and 10 side']],
].map(([n,lon,lat,km,home,region,near,also=[]])=>({slug:'sector-'+n,name:'Sector '+n,tile:String(n),kind:'sector',lon,lat,km,home,region,near,also}));

const V = [
 ['sector-38-west','Sector 38 West','38W',76.73849,30.74872,5.7,'flats','south',['CHB flats, Sector 38 West'],[],'sector'],
 ['manimajra','Manimajra (Sector 13)','MM',76.8345,30.7170,11.7,'village','east',['Manimajra main market','Manimajra Fort side'],['Sector 13','Pipliwala Town','Mariwala Town','Shastri Nagar','Subhash Nagar'],'town'],
 ['modern-housing-complex','Modern Housing Complex, Manimajra','',76.8405,30.7085,12.1,'flats','east',['Housing Board Chowk','Panchkula border'],['MHC Manimajra'],'colony'],
 ['indira-colony-manimajra','Indira Colony, Manimajra','',76.8290,30.7130,11.5,'village','east',['Manimajra'],[],'colony'],
 ['kishangarh','Kishangarh','',76.82821,30.73443,12.3,'village','east',['IT Park side','Sukhna Lake side'],[],'village'],
 ['bhagwanpura','Bhagwanpura','',76.8330,30.7375,12.6,'village','east',['Kishangarh','IT Park side'],[],'village'],
 ['it-park','IT Park, Chandigarh','IT',76.8430,30.7285,13.3,'works','east',['Rajiv Gandhi Chandigarh Technology Park','DLF City Centre'],['Rajiv Gandhi Chandigarh Technology Park'],'zone'],
 ['bapu-dham-colony','Bapu Dham Colony','',76.81803,30.71878,9.7,'village','east',['Sector 26 East','Transport Area side'],[],'colony'],
 ['transport-area','Transport Area, Sector 26','',76.8150,30.7260,8.2,'works','east',['Transport Chowk','Grain Market side'],[],'zone'],
 ['industrial-area-phase-1','Industrial Area Phase 1','I-1',76.8030,30.7085,7.9,'works','east',['Elante Mall','Centra Mall'],['Business and Industrial Park I'],'zone'],
 ['industrial-area-phase-2','Industrial Area Phase 2','I-2',76.7900,30.6990,6.5,'works','east',['Ram Darbar side','Tribune Chowk side'],['Business and Industrial Park II'],'zone'],
 ['industrial-area-phase-3','Industrial Area Phase 3','I-3',76.8200,30.6900,10.1,'works','east',['Mauli Jagran side'],['Business and Industrial Park III'],'zone'],
 ['ram-darbar','Ram Darbar','',76.7880,30.6950,6.4,'village','east',['ESIC Hospital, Ram Darbar','Industrial Area Phase 2'],['Ramdarbar','Karsan'],'colony'],
 ['railway-colony','Railway Colony','',76.8215,30.7035,10.7,'works','east',['Chandigarh Junction railway station'],[],'colony'],
 ['daria','Daria','',76.81428,30.69838,10.3,'village','east',['Railway station side','Industrial Area side'],['Dariya'],'village'],
 ['mauli-jagran','Mauli Jagran','',76.82596,30.69190,10.9,'village','east',['Vikas Nagar','Panchkula border'],['Vikas Nagar','Mauli Complex'],'village'],
 ['raipur-kalan','Raipur Kalan','',76.82236,30.68676,10.6,'village','east',['Mauli Jagran side'],[],'village'],
 ['makhan-majra','Makhan Majra','',76.81876,30.68286,10.6,'village','east',['Raipur Kalan'],[],'village'],
 ['raipur-khurd','Raipur Khurd','',76.81173,30.67741,10.3,'village','east',['Airport road side','Zirakpur border'],[],'village'],
 ['behlana','Behlana','',76.79941,30.67795,11.1,'village','east',['Airport road side'],['Bahlana'],'village'],
 ['hallomajra','Hallomajra','',76.79514,30.68670,7.4,'village','east',['Hallomajra Chowk','Ambala road'],['Hallo Majra','Deep Complex'],'village'],
 ['burail','Burail','',76.76087,30.70796,1.7,'village','south',['Sector 45'],['Burail Village'],'village'],
 ['faidan','Faidan (Nizampur)','',76.7650,30.6900,3.7,'village','south',['Sector 47 and 48 side'],['Faidan Burail','Nizampur Burail'],'village'],
 ['bairmajra','Bair Majra','',76.7730,30.6925,5.5,'village','south',['Sector 47 side','Purv Marg'],['Bairmajra'],'village'],
 ['attawa','Attawa','',76.75025,30.72663,2.1,'village','south',['Sector 42','Himalaya Marg side'],['Atawa'],'village'],
 ['buterla','Buterla','',76.73975,30.73222,4.3,'village','south',['Sector 41'],['Butrela'],'village'],
 ['badheri','Badheri','',76.73493,30.73195,4.5,'village','south',['Sector 41'],[],'village'],
 ['kajheri','Kajheri','',76.73727,30.71503,2.7,'village','south',['Sector 52','ISBT-43 side'],[],'village'],
 ['palsora','Palsora','',76.72661,30.73154,4.2,'village','south',['Sector 55 and 56 side'],['Palsaura'],'village'],
 ['maloya','Maloya','',76.71713,30.75315,7.3,'village','west',['Maloya small flats','Mullanpur road side'],['Sector 39 West','Maloya Colony'],'village'],
 ['dadu-majra','Dadu Majra','',76.72644,30.75235,7.0,'village','west',['Dadu Majra Colony','Sector 38 West side'],['Daddu Majra','Dadu Majra Colony'],'village'],
 ['dhanas','Dhanas','',76.75515,30.76900,8.8,'village','west',['Panjab University side','Milk Colony'],['Sector 14 West','Milk Colony','Dhanas EWS flats'],'village'],
 ['sarangpur','Sarangpur','',76.75760,30.78087,9.9,'village','north',['Mullanpur road side'],['Sector 12 West'],'village'],
 ['khuda-lahora','Khuda Lahora','',76.77184,30.77582,9.9,'village','north',['PGI side','Khuda Jassu'],['Khudda Lahora','Lahora'],'village'],
 ['khuda-jassu','Khuda Jassu','',76.77207,30.77351,9.9,'village','north',['PGI side','Khuda Lahora'],['Khudda Jassu'],'village'],
 ['khuda-ali-sher','Khuda Ali Sher','',76.81203,30.77506,11.8,'village','north',['Kansal side','Northern foothills'],['Khuda Alisher'],'village'],
 ['kaimbwala','Kaimbwala','',76.82606,30.75847,9.5,'village','north',['Sukhna Lake side','Northern foothills'],['Kambwala'],'village'],
 ['kumbra','Kumbra (Mohali border)','',76.7270,30.6880,4.5,'village','south',['Sector 68, Mohali side'],[],'village'],
 ['dhakoli','Dhakoli (Zirakpur side)','',76.8430,30.6650,15.5,'flats','east',['Gurudwara Baoli Sahib','Zirakpur-Panchkula road'],[],'town'],
].map(([slug,name,tile,lon,lat,km,home,region,near,also,kind])=>({slug,name,tile,kind,lon,lat,km,home,region,near,also}));

export const HOSPITALS = [
 ['PGIMER, Sector 12',76.7763,30.7640],['GMSH, Sector 16',76.78095,30.75081],['GMCH, Sector 32',76.78069,30.70911],
 ['Civil Hospital, Sector 22',76.77166,30.73243],['Civil Hospital, Manimajra',76.84242,30.71285],['Fortis Hospital, Mohali',76.73108,30.69480],
 ['Max Hospital, Mohali',76.71419,30.73996],['Ivy Hospital, Sector 71 Mohali',76.70832,30.70663],['Civil Hospital, Sector 6 Panchkula',76.85568,30.70485],
 ['Mukat Hospital, Sector 34',76.77034,30.72284],['ESIC Hospital, Ram Darbar',76.78796,30.69674],
];
export const CLINIC = {lon:76.75164,lat:30.71337};
const D=(a,b)=>{const x=(a.lon-b.lon)*95.7,y=(a.lat-b.lat)*110.9;return Math.hypot(x,y)};
export const LOCATIONS=[...S,...V];
const TH=36.2*Math.PI/180;
for(const l of LOCATIONS){
  const dx=(l.lon-CLINIC.lon)*95.7, dy=(l.lat-CLINIC.lat)*110.9;
  l.x=+(dx*Math.sin(TH)-dy*Math.cos(TH)).toFixed(3);   // map right
  l.y=+(-(dx*Math.cos(TH)+dy*Math.sin(TH))).toFixed(3); // map down
  l.hosp=HOSPITALS.map(([n,lon,lat])=>[n,D(l,{lon,lat})]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(([n,d])=>[n,d<0.75?'under 1 km':'about '+Math.round(d)+' km']);
}
for(const l of LOCATIONS) l.nb=LOCATIONS.filter(o=>o!==l).map(o=>[o.slug,D(l,o)]).sort((a,b)=>a[1]-b[1]).slice(0,8).map(a=>a[0]);
export const bySlug=Object.fromEntries(LOCATIONS.map(l=>[l.slug,l]));
