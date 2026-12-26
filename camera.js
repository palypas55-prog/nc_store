/* كاميرا NC STORE: تعرّف على الجهاز من صورة أو رقم موديل، والقطع من منتجات المتجر فقط */
(function(){
"use strict";
/* ---------- دليل الأجهزة ----------
   السطر: الاسم=الأرقام (مفصولة بفاصلة). *5 تعني 5G و *4 تعني 4G. لإضافة جهاز أضف سطراً. */
const DB={
Samsung:`Galaxy A05=SM-A055;Galaxy A05s=SM-A057;Galaxy A06=SM-A065;Galaxy A10=SM-A105;Galaxy A10s=SM-A107;Galaxy A11=SM-A115;Galaxy A12=SM-A125,SM-A127;Galaxy A13*4=SM-A135;Galaxy A13s;Galaxy A14*4=SM-A145;Galaxy A14*5=SM-A146;Galaxy A15*4=SM-A155;Galaxy A15*5=SM-A156;Galaxy A16*4=SM-A165;Galaxy A16*5=SM-A166;Galaxy A20=SM-A205;Galaxy A20s=SM-A207;Galaxy A21s=SM-A217;Galaxy A22*4=SM-A225;Galaxy A22*5=SM-A226;Galaxy A23*4=SM-A235;Galaxy A23*5=SM-A236;Galaxy A24=SM-A245;Galaxy A25*5=SM-A256;Galaxy A30=SM-A305;Galaxy A30s=SM-A307;Galaxy A31=SM-A315;Galaxy A32*4=SM-A325;Galaxy A32*5=SM-A326;Galaxy A33*5=SM-A336;Galaxy A34*5=SM-A346;Galaxy A35*5=SM-A356;Galaxy A36*5=SM-A366;Galaxy A50=SM-A505;Galaxy A50s=SM-A507;Galaxy A51=SM-A515;Galaxy A52*4=SM-A525;Galaxy A52*5=SM-A526;Galaxy A52s*5=SM-A528;Galaxy A53*5=SM-A536;Galaxy A54*5=SM-A546;Galaxy A55*5=SM-A556;Galaxy A56*5=SM-A566;Galaxy A70=SM-A705;Galaxy A71=SM-A715;Galaxy A72=SM-A725;Galaxy A73*5=SM-A736;Galaxy M23=SM-M236;Galaxy M36=SM-M366;Galaxy S20=SM-G980,SM-G981;Galaxy S20 Ultra=SM-G988;Galaxy S21=SM-G991;Galaxy S21 Plus=SM-G996;Galaxy S21 Ultra=SM-G998;Galaxy S22=SM-S901;Galaxy S22 Plus=SM-S906;Galaxy S22 Ultra=SM-S908;Galaxy S23=SM-S911;Galaxy S23 Plus=SM-S916;Galaxy S23 Ultra=SM-S918;Galaxy S24=SM-S921;Galaxy S24 Plus=SM-S926;Galaxy S24 Ultra=SM-S928;Galaxy S25=SM-S931;Galaxy S25 Plus=SM-S936;Galaxy S25 Ultra=SM-S938;Galaxy Note 10=SM-N970;Galaxy Note 10 Plus=SM-N975;Galaxy Note 20 Ultra=SM-N985,SM-N986;Galaxy Tab A8=SM-X200,SM-X205;Galaxy Tab A9=SM-X110,SM-X115;Galaxy Tab S6 Lite=SM-P610,SM-P615`,
Apple:`iPhone 6=A1549,A1586;iPhone 7=A1660,A1778;iPhone 7 Plus=A1661,A1784;iPhone 8=A1863,A1905;iPhone 8 Plus=A1864,A1897;iPhone SE 2020=A2275,A2296;iPhone SE 2022=A2595,A2783;iPad 7=A2197,A2198,A2200;iPad 8=A2270,A2428,A2429,A2430;iPad 9=A2602,A2603,A2604,A2605;iPad 10=A2696,A2757,A2777`,
Xiaomi:`Redmi Note 10=M2101K7AG;Redmi Note 10 Pro=M2101K6G;Redmi Note 11=2201117TG;Redmi Note 12*4=23021RAA2Y;Redmi Note 13*4=23124RA7EO;Redmi Note 13 Pro*5=2312DRA50G;Redmi Note 14;Redmi 12;Redmi 13;Redmi 13C;Redmi 14C;Poco X6 Pro;Poco X7 Pro;Xiaomi 13;Xiaomi 14;Xiaomi Pad 6`,
Tecno:`Tecno Camon 20=CK6n;Tecno Camon 20 Pro*4=CK7n;Tecno Camon 20 Pro*5=CK8n;Tecno Camon 30=CL6;Tecno Spark 10=KI5q;Tecno Spark 10 Pro=KI7;Tecno Spark 20=KJ5;Tecno Spark 20 Pro=KJ6;Tecno Spark 30 Pro;Tecno Spark Go 2024=BG6;Tecno Pova 6`,
Infinix:`Infinix Hot 8=X650;Infinix Hot 9=X655;Infinix Hot 10=X682;Infinix Hot 30=X6831;Infinix Hot 30 Play;Infinix Hot 40i=X6528;Infinix Hot 50;Infinix Hot 50 Pro;Infinix Note 7=X690;Infinix Note 7 Lite=X656;Infinix Note 10=X693;Infinix Note 11S=X698;Infinix Note 30=X6833B;Infinix Note 40 Pro;Infinix Smart 7;Infinix Smart 8=X6525;Infinix Smart 9;Infinix Smart 10`,
itel:`itel P40 Plus;itel S23;itel A70`,
Huawei:`Huawei Y9 2019;Huawei Y9 Prime 2019;Huawei Nova 7i;Huawei P30 Lite;Huawei Pad X8;Huawei Pad X9`,
Honor:`Honor X5b;Honor X6b;Honor X7a;Honor X7c;Honor X8a;Honor X9b;Honor 90 Lite`,
Realme:`Realme C11 2021;Realme C21;Realme C55;Realme C67;Realme C71;Realme 8i;Realme 9i;Realme 11*5;Realme 12X*5;Realme Narzo 50i`,
OPPO:`OPPO A96;OPPO A78;OPPO A58;OPPO Reno 11`,
Vivo:`Vivo Y36;Vivo Y27;Vivo V30`,
OnePlus:`OnePlus 11;OnePlus 12;OnePlus Nord CE 3`,
Google:`Google Pixel 7;Google Pixel 8;Google Pixel 9`,
Motorola:`Motorola Moto G54;Motorola Edge 40`,
Nokia:`Nokia G21;Nokia C32`
};
let devices=null;
function catalog(){
  if(devices)return devices;
  const map=new Map();
  const add=(brand,model,variant,codes)=>{const k=brand+"|"+model+"|"+variant;const d=map.get(k)||{brand,model,variant,codes:[]};codes.forEach(c=>{if(!d.codes.includes(c))d.codes.push(c);});map.set(k,d);};
  /* أرقام iPhone الرسمية الموجودة أصلاً في محرك المتجر */
  String(NCAI.ANUM).split(";").forEach(x=>{const[n,c]=x.split(":");add("Apple",n,"",c.split(",").map(v=>"A"+v));});
  for(const brand in DB)DB[brand].split(";").forEach(row=>{const[n,c]=row.split("="),[model,g]=n.split("*");add(brand,model,g?g+"G":"",c?c.split(","):[]);});
  /* كل جهاز له قطعة في المتجر يظهر حتى لو لم يكن في الدليل */
  const known=new Set([...map.values()].map(d=>{const b=NCAI.brandOf(d.brand);return b+"|"+NCAI.modelKey(d.model,b).key;}));
  for(const x of P){
    if(x.h)continue;
    for(const m of NCAI.productModels(x.n)){
      const id=m.brand+"|"+m.key;if(known.has(id)||!/\d|^X/.test(m.key))continue;
      let name=m.seg.replace(/[\u0600-\u06FF]+/g," ").replace(/\b(iphone|ipad|samsung|galaxy|huawei|honou?r|infinix|tecno|itel|xiaomi|oppo|realme|vivo|lcd|full|amoled|oled|soft|inc|org|super|samurai|sec|s-?zone|sz|monster|itrucolor|kin|pota|hcg|new|brand|rubber|h-fix|gold|hicap|hd|z|[45]g)\b\+?/g," ").replace(/[^a-z0-9+ .]/g," ").replace(/\s+/g," ").trim().toUpperCase();
      if(!name)continue;
      const brand=m.brand==="transsion"?(/CAMON|SPARK|POVA|تكنو|tecno/i.test(name+" "+m.seg)?"Tecno":/itel|ايتل/.test(m.seg)?"itel":"Infinix"):m.brand==="huawei"&&/هونر|honou?r/i.test(x.n)?"Honor":BR[m.brand]||m.brand;
      if(m.brand==="apple")name=(m.pad?"iPad ":"iPhone ")+name;else if(m.pad)name="Pad "+name;
      known.add(id);add(brand,name,m.net,[]);
    }
  }
  return devices=[...map.values()];
}
/* منتج يذكر رمز الموديل صراحة في اسمه */
function named(text){
  const words=norm(text).split(/[^a-z0-9]+/).filter(Boolean);
  if(!words.some(w=>w.length>=4&&/\d/.test(w)&&/[a-z]/.test(w)))return[];
  return P.filter(x=>{if(x.h)return false;const t=norm(x.n).split(/[^a-z0-9]+/);return words.every(w=>t.includes(w));}).map(x=>x.id);
}
const WORDS=[[/[أإآ]/g,"ا"],[/ايفون|افون/g,"iphone "],[/ايباد/g,"ipad "],[/ابل/g,"apple "],[/سامسونج|سامسونك/g,"samsung "],[/كالاكسي|جالكسي|كلكسي/g,"galaxy "],[/شاومي/g,"xiaomi "],[/ريدمي/g,"redmi "],[/بوكو/g,"poco "],[/تكنو/g,"tecno "],[/انفنكس|انفينكس/g,"infinix "],[/ايتل/g,"itel "],[/هواوي/g,"huawei "],[/هونر/g,"honor "],[/ريلمي/g,"realme "],[/اوبو/g,"oppo "],[/فيفو/g,"vivo "],[/بكسل/g,"pixel "],[/نوكيا/g,"nokia "],[/برو/g," pro "],[/ماكس|مكس/g," max "],[/بلس/g," plus "],[/ميني/g," mini "],[/الترا/g," ultra "],[/نوت/g," note "],[/هوت/g," hot "],[/سبارك/g," spark "],[/كامون/g," camon "],[/سمارت/g," smart "],[/باد/g," pad "],[/اكس/g," x "]];
function norm(s){
  s=String(s).toLowerCase().replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  WORDS.forEach(([a,b])=>s=s.replace(a,b));
  return s.replace(/\+/g," plus ").replace(/\s+/g," ").trim();
}
const squash=s=>norm(s).replace(/[^a-z0-9]/g,"");
function suggest(text,max){
  const q=squash(text);if(q.length<2)return[];
  const words=norm(text).split(/[^a-z0-9]+/).filter(Boolean),out=[];
  const bare=squash(norm(text).replace(/^(apple|iphone|ipad|samsung|galaxy|xiaomi|redmi|poco|tecno|infinix|itel|huawei|honor|oppo|vivo|realme|oneplus|nokia|motorola|google|lenovo) +/,""));
  const whole=q;
  for(const d of catalog()){
    let score=0,code="";
    for(const c of d.codes){
      const k=squash(c);
      /* الشكل الثاني بدون اسم الشركة يُعتمد فقط إن كان الجهاز من نفس الشركة */
      const q=bare.length>=3&&bare!==whole&&norm(whole).length&&norm(text).replace(/^(iphone|ipad) /,"apple ").replace(/^galaxy /,"samsung ").replace(/^(redmi|poco) /,"xiaomi ").startsWith(d.brand.toLowerCase()+" ")?bare:whole;
      /* SM-A546E يطابق SM-A546: نفس الرمز متبوع بحرف المنطقة فقط */
      const same=q===k||(q.startsWith(k)&&/^[a-z]{1,3}(ds)?$/.test(q.slice(k.length)))||(k.startsWith("sm")&&q===k.slice(2));
      if(same){score=100;code=c;break;}
      if(q.length>=3&&(k.startsWith(q)||k.startsWith("sm"+q))&&score<60){score=60;code=c;}
      else if(q.length>=3&&/\d/.test(q)&&k.includes(q)&&score<30){score=30;code=c;}
    }
    if(score<100){
      const name=norm(d.brand+" "+d.model+(d.variant?" "+d.variant:"")),parts=name.split(/[^a-z0-9]+/);
      if(squash(d.model)===q||squash(name)===q)score=95;
      else if(words.every(w=>/^\d+$/.test(w)?parts.includes(w):parts.some(p=>p.startsWith(w)||(w.length>2&&p.includes(w))))||squash(d.model).startsWith(q))score=Math.max(score,50-parts.length);
    }
    if(score)out.push({d,score,code});
  }
  if(!out.some(o=>o.score>=95)){const ids=named(text);if(ids.length)out.push({d:{brand:"",model:text.trim().toUpperCase(),variant:"",ids},score:96,code:""});}
  return out.sort((a,b)=>b.score-a.score||a.d.model.length-b.d.model.length).slice(0,max||20);
}
const label=d=>d.model+(d.variant?" "+d.variant:"");

/* ---------- تخزين محلي: صور المستخدم داخل المتجر وسجل البحث ---------- */
let album=[],idb=null,lastId=0;
function db(){return idb||(idb=new Promise((res,rej)=>{const r=indexedDB.open("nccam",1);r.onupgradeneeded=()=>r.result.createObjectStore("pics",{keyPath:"id",autoIncrement:true});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);}));}
async function store(mode,fn){const d=await db();return new Promise((res,rej)=>{const t=d.transaction("pics",mode),r=fn(t.objectStore("pics"));t.oncomplete=()=>res(r&&r.result);t.onerror=t.onabort=()=>rej(t.error);});}
const quiet=p=>p.catch(()=>{});
function addPic(data){
  const p={id:lastId=Math.max(Date.now(),lastId+1),data};
  album.unshift(p);quiet(store("readwrite",s=>s.put(p)));
  album.splice(24).forEach(o=>quiet(store("readwrite",s=>s.delete(o.id))));
  return p;
}
function delPic(id){album=album.filter(p=>p.id!==id);quiet(store("readwrite",s=>s.delete(id)));}
/* صور الجلسات السابقة تُضاف عند وصولها دون أن تعطّل الجديدة */
function restore(){
  quiet(store("readonly",s=>s.getAll()).then(old=>{
    const have=new Set(album.map(p=>p.id));
    album=album.concat((old||[]).filter(p=>!have.has(p.id))).sort((a,b)=>b.id-a.id).slice(0,24);
    if(root&&!root.hidden&&tab==="album")drawDock();
  }));
}
const hist=()=>{try{const a=JSON.parse(localStorage.getItem("nccamh"));return Array.isArray(a)?a:[];}catch(e){return[];}};
function remember(d){try{localStorage.setItem("nccamh",JSON.stringify([d,...hist().filter(h=>h.brand!==d.brand||label(h)!==label(d))].slice(0,12)));}catch(e){}}

/* ---------- الواجهة ---------- */
const I={
x:'<path d="M5 5l14 14M19 5L5 19"/>',
bolt:'<path d="M13 2L5 13h5l-1 9 9-12h-5z"/>',
slash:'<path d="M4 4l16 16"/>',
scan:'<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M7 12h10"/>',
torch:'<path d="M7 3h10M7 6h10v3l-2.5 4v9h-5v-9L7 9zM12 14v3"/>',
glass:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
up:'<path d="M5 15l7-7 7 7"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
let root=null,stream=null,seq=0,tab="album",picked=null,cur=null,found=[],lit=false,busy=false,job=0;
const q=s=>root.querySelector(s);
function build(){
  root=document.createElement("div");root.id="nccam";root.hidden=true;root.dir="rtl";
  root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label","كاميرا التعرف على الجهاز");
  root.innerHTML=`<video playsinline autoplay muted></video><div class="frame" hidden></div>
<div class="pill"><button type="button" data-nc="frame" aria-label="إطار المسح" aria-pressed="false">${ic("scan")}</button><button type="button" data-nc="flash" class="flash off" aria-label="الفلاش" aria-pressed="false">${ic("bolt")}<span>${ic("slash")}</span></button></div>
<button type="button" class="close" data-nc="close" aria-label="إغلاق">${ic("x")}</button>
<div class="stage"><p class="msg" role="status" hidden></p>
<button type="button" class="torch" data-nc="flash">${ic("torch")}<span>إضاءة ضوء الكشاف</span></button>
<button type="button" class="shot" data-nc="shot" aria-label="التقاط صورة"><i>${ic("glass")}</i></button>
<div class="modes"><button type="button" class="on" data-nc="visual">البحث بالصورة</button><button type="button" data-nc="type">اكتب رقم الموديل للجهاز</button></div></div>
<section class="dock"><div class="hd"><div role="tablist"><button type="button" role="tab" data-nc="album">الألبوم</button><button type="button" role="tab" data-nc="history">محفوظات البحث</button></div><button type="button" class="more" data-nc="more">عرض المزيد${ic("up")}</button></div><div class="strip"></div></section>
<div class="layer" hidden></div><div class="toast" role="status" hidden></div>
<input type="file" id="nccam-gallery" accept="image/*" multiple hidden><input type="file" id="nccam-native" accept="image/*" capture="environment" hidden>`;
  document.body.appendChild(root);restore();
  root.addEventListener("click",onClick);
  root.addEventListener("input",e=>{if(e.target.id==="ncq"){picked=null;found=[];drawSuggest();}});
  root.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="ncq"){e.preventDefault();e.target.blur();}});
  root.addEventListener("change",e=>{if(e.target.type!=="file")return;const f=[...e.target.files||[]];e.target.value="";if(f.length)addFiles(f);});
}
function toast(t){const el=q(".toast");el.textContent=t;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,3200);}
function message(t){const el=q(".msg");el.textContent=t||"";el.hidden=!t;}
const track=()=>stream&&stream.getVideoTracks()[0];
function stop(){seq++;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;setLit(false);}
async function start(){
  stop();const my=seq;message("");
  const md=navigator.mediaDevices;
  if(!md||!md.getUserMedia){message("هذا المتصفح لا يعرض الكاميرا المباشرة. اضغط زر التصوير لفتح كاميرا الجهاز.");return;}
  try{
    const s=await md.getUserMedia({audio:false,video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080}}});
    if(my!==seq||root.hidden){s.getTracks().forEach(t=>t.stop());return;}
    stream=s;const v=q("video");v.muted=true;v.srcObject=s;await v.play().catch(()=>{});
  }catch(e){if(my===seq)message(e&&e.name==="NotAllowedError"?"لم يُسمح باستخدام الكاميرا. فعّل الإذن من إعدادات المتصفح، أو اضغط زر التصوير أو «عرض المزيد».":"تعذّر تشغيل الكاميرا. اضغط زر التصوير لفتح كاميرا الجهاز.");}
}
function setLit(on){lit=on;const b=q(".flash");b.classList.toggle("off",!on);b.setAttribute("aria-pressed",on);q(".torch").classList.toggle("on",on);}
async function flash(){
  const t=track(),cap=t&&t.getCapabilities?t.getCapabilities():{};
  if(!cap.torch){toast("الفلاش غير متاح من المتصفح على هذا الجهاز. شغّل إضاءة الهاتف من مركز التحكم.");return;}
  try{await t.applyConstraints({advanced:[{torch:!lit}]});setLit(!lit);}catch(e){toast("تعذّر تشغيل الفلاش");}
}
async function shot(){
  const v=q("video");
  if(!stream||!v.videoWidth){q("#nccam-native").click();return;}
  const k=Math.min(1,1600/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement("canvas");
  c.width=Math.round(v.videoWidth*k);c.height=Math.round(v.videoHeight*k);c.getContext("2d").drawImage(v,0,0,c.width,c.height);
  let data=c.toDataURL("image/jpeg",.85);if(data.length>1300000)data=c.toDataURL("image/jpeg",.65);
  const p=addPic(data);tab="album";drawDock();searchPic(p);
}
async function addFiles(files){
  let last=null,bad=0;
  for(const f of files.slice(0,12)){
    try{let d=await readImg(f,1600,.85);if(d.length>1300000)d=await readImg(f,1000,.7);last=addPic(d);tab="album";drawDock();}catch(e){bad++;}
  }
  if(root.hidden)return;
  tab="album";drawDock();
  if(bad)toast("تعذّرت قراءة "+(bad===1?"صورة":"بعض الصور"));
  if(last&&files.length===1)searchPic(last);
}
function drawDock(){
  root.querySelectorAll("[role=tab]").forEach(b=>b.setAttribute("aria-selected",b.dataset.nc===tab));
  const box=q(".strip");
  if(tab==="album"){
    const list=album.slice();
    box.className="strip";
    box.innerHTML=list.length?list.map((p,i)=>`<div class="cell"><button type="button" class="thumb" data-nc="pic" data-i="${i}" aria-label="صورة ${i+1}"><img src="${p.data}" alt=""></button><button type="button" class="rm" data-nc="rm" data-i="${i}" aria-label="حذف صورة ${i+1}">×</button></div>`).join(""):'<button type="button" class="pickalbum" data-nc="more"><b>افتح ألبوم الصور</b><small>اختر صورة جهازك ليبدأ البحث</small></button>';
    box.list=list;
  }else{
    const list=hist();box.className="strip hist";box.list=list;
    box.innerHTML=list.length?list.map((d,i)=>`<button type="button" data-nc="hist" data-i="${i}"><b dir="auto">${esc(label(d))}</b><small>${esc(d.brand)}</small></button>`).join("")+'<button type="button" data-nc="clear">مسح المحفوظات</button>':'<p>الأجهزة التي تؤكدها تُحفظ هنا</p>';
  }
}
/* ---------- النوافذ فوق الكاميرا ---------- */
function layer(kind,title,html){
  job++;busy=false;
  q(".toast").hidden=true;
  const l=q(".layer");l.hidden=false;l.className="layer "+kind;
  l.innerHTML=`<div class="card"><div class="hd"><h2>${title}</h2><button type="button" data-nc="back" aria-label="إغلاق النافذة">${ic("x")}</button></div>${html}</div>`;
}
function back(){job++;busy=false;picked=null;found=[];cur=null;q(".layer").hidden=true;q(".layer").innerHTML="";mode("visual");}
function mode(m){root.querySelectorAll(".modes button").forEach(b=>b.classList.toggle("on",b.dataset.nc===m));}
function typeBox(text){
  mode("type");picked=null;found=[];devices=null;
  layer("top","اكتب رقم الموديل للجهاز",`<input id="ncq" dir="auto" maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="SM-A546E أو iPhone A2638" aria-label="رقم الموديل أو اسم الجهاز"><div class="sug"></div>`);
  const i=q("#ncq");i.value=text||"";i.focus();drawSuggest();
}
const rows=()=>found.map((f,i)=>`<button type="button" data-nc="pick" data-i="${i}" aria-pressed="${picked===f}"><b dir="auto">${esc(label(f.d))}</b><small dir="auto">${esc(f.d.brand||"من منتجات المتجر")}${f.code?" · "+esc(f.code):""}${f.note?" · "+esc(f.note):""}</small></button>`).join("");
const confirmBtn=()=>picked?`<button type="button" class="go" data-nc="confirm">تأكيد الجهاز</button>`:"";
function drawSuggest(){
  const box=q(".sug"),i=q("#ncq");if(!box||!i)return;
  const text=i.value.trim();
  if(!picked&&!found.some(f=>f.ai)){
    found=suggest(text);
    if(found.filter(f=>f.score===100).length===1)picked=found[0];
  }
  let extra="";
  if(text.length>=2&&!found.some(f=>f.score>=95||f.ai)){
    const t=NCAI.typed(text);
    if(t&&!t.code&&/\d|\bx[sr]?\b/i.test(t.model))extra+=`<button type="button" class="alt" data-nc="own">استخدم ما كتبت: <b dir="auto">${esc(t.model+(t.variant?" "+t.variant:""))}</b></button>`;
    else if(!found.length)extra+=`<p>لا توجد نتيجة. تأكد من رقم الموديل، أو اكتب اسم الشركة معه، أو ابحث بالذكاء الاصطناعي.</p>`;
    extra+=`<button type="button" class="alt" data-nc="lookup">ابحث بالذكاء الاصطناعي</button>`;
  }
  box.innerHTML=rows()+extra+confirmBtn();
}
const BR={oneplus:"OnePlus",google:"Google",nokia:"Nokia",motorola:"Motorola",lenovo:"Lenovo",nothing:"Nothing",apple:"Apple",samsung:"Samsung",huawei:"Huawei",transsion:"Infinix",realme:"Realme",oppo:"OPPO",xiaomi:"Xiaomi",vivo:"Vivo"};
function fromAI(r){
  const brand=r.brand||r.brandHint||"",pct=Math.round((r.confidence||0)*100);
  return[{model:r.model,variant:r.variant,note:"تقدير "+pct+"%"},...(r.alternatives||[]).map(a=>({model:a.model,variant:a.variant,note:"احتمال آخر"}))]
    .filter(x=>x.model).map(x=>({d:{brand,model:x.model,variant:x.variant||""},code:"",note:x.note,ai:true}));
}
async function lookup(){
  const i=q("#ncq");if(!i||busy)return;const text=i.value.trim();if(!text)return;
  busy=true;const my=job;q(".sug").innerHTML='<p class="wait">جاري البحث عن الموديل…</p>';
  const r=await api("ai/device-recognize",{model:text});
  if(my!==job||i.value.trim()!==text)return void(busy=false);
  busy=false;picked=null;
  if(!r.ok||!r.success){found=[];q(".sug").innerHTML=`<p class="err">${esc(r.error||r.reason||"لم نتعرف على هذا الرمز. اكتب اسم الشركة مع الموديل.")}</p>`;return;}
  found=fromAI(r);q(".sug").innerHTML='<p>نتيجة الذكاء الاصطناعي، طابقها مع جهازك قبل التأكيد:</p>'+rows();
}
const manual='<button type="button" class="alt" data-nc="type">اكتب رقم الموديل للجهاز</button>';
async function searchPic(p){
  if(busy&&cur===p)return;
  cur=p;picked=null;found=[];
  if(p.result)return showResult(p.result);
  layer("sheet","البحث بالصورة",`<img class="prev" src="${p.data}" alt="صورة الجهاز"><p class="wait" role="status">جاري البحث…</p>`);
  busy=true;const my=job;
  const r=await api("ai/device-recognize",{image:p.data.split(",")[1],mimeType:"image/jpeg"});
  if(r.ok)p.result=r;
  else if(!prof){close();return;} /* انتهت الجلسة: نافذة الدخول */
  if(my!==job)return;
  busy=false;
  if(!r.ok)layer("sheet","البحث بالصورة",`<p class="err">${esc(r.error||"تعذّر البحث")}</p><button type="button" class="go" data-nc="retry">إعادة المحاولة</button>${manual}`);
  else showResult(r);
}
const tip='<p>للدقة: صوّر شاشة «الإعدادات ← حول الهاتف» من موبايل ثاني، أو ملصق العلبة حيث يظهر رقم الموديل.</p>';
/* النتيجة الواثقة تعرض قطعها فوراً مع بقية الاحتمالات للتصحيح، وغيرها يُترك للزبون */
function showResult(r){
  found=fromAI(r);
  /* رمز موديل مقروء وموجود بدليلنا أدق من تخمين الذكاء الاصطناعي */
  const hit=r.code?suggest(r.code).filter(f=>f.score===100):[];
  if(hit.length===1){
    const d=hit[0].d;
    remember({brand:d.brand,model:d.model,variant:d.variant,code:hit[0].code});if(tab==="history")drawDock();
    return products({...d,code:hit[0].code},"<p>تعرفنا عليه من رمز الموديل الظاهر بالصورة.</p>");
  }
  /* العرض المباشر فقط إذا الاسم مكتوب بالصورة، أما الشكل فيختار الزبون */
  if(r.success&&r.evidence==="text"&&r.confidence>=.8&&found.length){
    const d=found[0].d;
    remember({brand:d.brand,model:d.model,variant:d.variant,code:""});if(tab==="history")drawDock();
    const others=found.slice(1);
    products(d,`<p>قراءة من الصورة (${Math.round((r.confidence||0)*100)}%)، تأكد أنه جهازك قبل الطلب.</p>`,
      others.length?`<p>ليس جهازك؟</p><div class="sug">${others.map((f,i)=>`<button type="button" data-nc="pick-other" data-i="${i+1}"><b dir="auto">${esc(label(f.d))}</b></button>`).join("")}</div>`:"");
  }else{
    found.forEach(f=>f.note="احتمال");
    layer("sheet","البحث بالصورة",found.length?`<p>الشكل وحده ما يكفي للجزم. إذا جهازك هنا فاختره:</p><div class="sug">${rows()}</div>${tip}${manual}`:`<p class="err">${esc(r.reason||"لم نتعرف على الجهاز. صوّر ظهر الهاتف كاملاً بإضاءة جيدة.")}</p>${tip}${manual}`);
  }
}
function choose(i){
  picked=found[i];
  if(!q("#ncq"))return confirmDevice(picked.d,picked.code); /* من نتيجة الصورة: اختيار مباشر */
  const s=q(".sug");s.innerHTML=rows()+confirmBtn();
  const i2=q("#ncq");if(i2)i2.blur();
  s.querySelector(".go").scrollIntoView({block:"nearest"});
}
function products(d,note,extra){
  const r=d.ids?{exact:d.ids.map(i=>PM[i]).filter(Boolean),check:[]}:NCAI.device(d.brand,d.model,d.variant);
  const card=`<p class="dev" dir="auto">${esc([d.brand,d.code].filter(Boolean).join(" · "))}</p>`;
  const list=(t,l)=>l.length?`<h3>${t}</h3>`+l.map(x=>`<button type="button" class="prod" data-nc="prod" data-id="${x.id}"><img src="${NCAI.src(x)}" alt=""><span><b>${esc(x.n)}</b><em>${NCAI.priceHTML(x)}${x.s===0?" (غير متوفر)":""}</em></span></button>`).join(""):"";
  layer("sheet",`<span dir="auto">${esc(label(d))}</span>`,`${card}${note||""}<div class="plist">${r.exact.length||r.check.length?list("المنتجات المتوافقة مع جهازك",r.exact)+list("تأكد من نسخة جهازك (4G أو 5G) قبل الطلب",r.check):"<p>لا توجد قطع متوافقة مع هذا الموديل في المتجر حالياً. تأكد من رقم الموديل.</p>"}</div>${extra||""}<button type="button" class="alt" data-nc="type">جهاز آخر</button>`);
}
function confirmDevice(d,code){
  const clean={brand:d.brand||BR[brandGuess(d.model)]||"",model:d.model,variant:d.variant||"",code:code||d.codes&&d.codes[0]||"",ids:d.ids};
  remember(clean);if(tab==="history")drawDock();products(clean);
}
const brandGuess=m=>{const t=NCAI.typed(m);return t&&t.brand;};
function onClick(e){
  const b=e.target.closest("[data-nc]");if(!b||b.disabled)return;
  const c=b.dataset.nc,i=+b.dataset.i;
  if(c==="close")close();
  else if(c==="flash")flash();
  else if(c==="frame"){const f=q(".frame");f.hidden=!f.hidden;b.setAttribute("aria-pressed",!f.hidden);}
  else if(c==="shot")shot();
  else if(c==="visual")back();
  else if(c==="type")typeBox();
  else if(c==="back")back();
  else if(c==="more")q("#nccam-gallery").click();
  else if(c==="album"||c==="history"){tab=c;drawDock();}
  else if(c==="pic")searchPic(q(".strip").list[i]);
  else if(c==="retry"&&cur)searchPic(cur);
  else if(c==="pick-other")confirmDevice(found[i].d);
  else if(c==="hist")products(q(".strip").list[i]);
  else if(c==="clear"){try{localStorage.removeItem("nccamh");}catch(x){}drawDock();}
  else if(c==="pick")choose(i);
  else if(c==="confirm"&&picked)confirmDevice(picked.d,picked.code);
  else if(c==="own"){const t=NCAI.typed(q("#ncq").value.trim());found=[{d:{brand:/tecno|تكنو/i.test(q("#ncq").value)?"Tecno":/itel|ايتل/i.test(q("#ncq").value)?"itel":BR[t.brand],model:t.model,variant:t.variant},code:""}];choose(0);}
  else if(c==="lookup")lookup();
  else if(c==="rm"){delPic(q(".strip").list[i].id);drawDock();}
  else if(c==="prod"){const id=b.dataset.id;close();NCAI.detail(id);}
}
let opener=null,overflow="";
function open(){
  /* الميزة لأصحاب الحسابات فقط */
  if(!prof&&!tok){authOpen("login");return;}
  if(!root)build();if(!root.hidden)return;
  opener=document.activeElement;if(opener&&opener.blur)opener.blur();
  overflow=document.body.style.overflow;document.body.style.overflow="hidden";
  root.hidden=false;tab="album";back();q(".frame").hidden=true;drawDock();start();
}
function close(){
  if(!root||root.hidden)return;
  back();stop();q("video").srcObject=null;root.hidden=true;document.body.style.overflow=overflow;
  if(opener&&opener.focus&&opener.id!=="q")opener.focus({preventScroll:true});
}
document.addEventListener("click",e=>{if(e.target.closest("[data-dvopen]"))open();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&root&&!root.hidden){q(".layer").hidden?close():back();}});
document.addEventListener("visibilitychange",()=>{if(!root||root.hidden)return;document.hidden?stop():start();});
addEventListener("pagehide",close);
window.NCCam={open,close,suggest};
})();
