/* مساعد NC الذكي: محرك بحث محلي + واجهة المساعد. يعتمد فقط على منتجات المتجر (P). */
(function(){
"use strict";
/* ---------- المحرك (للتوسعة: أضف مرادفات هنا) ---------- */
const SYN={iphone:"ايفون",ifon:"ايفون",ايفن:"ايفون",افون:"ايفون",ابل:"ايفون",battery:"بطاريه",باتري:"بطاريه",screen:"شاشه",lcd:"شاشه",display:"شاشه",
برو:"pro",ماكس:"max",مكس:"max",بلس:"plus",ميني:"mini",اكس:"x",منفذ:"شحن",شاحن:"شحن",flex:"فلات",سماعه:"سماعه",earpiece:"سماعه",
سامسونك:"سامسونج",samsung:"سامسونج",هواوي:"هواوي",huawei:"هواوي",infinix:"انفنكس"};
const STOP=new Set("اريد ابي ابغي عندكم عدكم اكو هل كم سعر بكم شلون لو سمحت من في على الى مال حق تبع for the".split(" "));
function toks(s){
  return sNorm(s).replace(/[\u064B-\u065F\u0640]/g,"").replace(/pro\s*max|برو\s*ماكس/g," pro max ").replace(/xs?\s*max/g,m=>m.startsWith("xs")?" xs max ":" x max ")
    .replace(/(\d)([a-z\u0600-\u06FF])/g,"$1 $2").replace(/([a-z\u0600-\u06FF])(\d)/g,"$1 $2")
    .split(/[^a-z0-9\u0600-\u06FF]+/).filter(Boolean)
    .map(w=>{w=w.replace(/^(لل|وال|بال|ال)(?=.{3})/,"");return SYN[w]||TYPES.find(t=>near(w,t))||w;}).filter(w=>!STOP.has(w));
}
function near(a,b){ // فرق حرف واحد (أو تبديل حرفين متجاورين)
  if(Math.abs(a.length-b.length)>1||a.length<3)return false;
  let i=0;while(i<a.length&&a[i]===b[i])i++;
  return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
}
const isNum=w=>/^\d+$/.test(w),TYPES=["بطاريه","شاشه","فلات","سماعه"];
function search(query){
  const ws=toks(query);if(!ws.length)return{list:[],exact:false};
  const out=[];
  for(const x of P){
    const nt=toks(x.n),all=nt.concat(toks(CATS[x.c]||""));
    let score=0,hit=0,strict=0,bad=false;
    ws.forEach((w,i)=>{
      if(all.includes(w)){score+=10;hit++;strict++;}
      else if(isNum(w)){if(i===ws.length-1&&all.some(t=>t.startsWith(w))){score+=6;hit++;strict++;}else bad=true;}
      else if(all.some(t=>t.startsWith(w)||(w.length>2&&t.includes(w)))){score+=7;hit++;strict++;}
      else if(!isNum(w)&&all.some(t=>near(w,t))){score+=5;hit++;}
      else if(TYPES.includes(w))bad=true;
    });
    if(bad||hit/ws.length<0.6)continue;
    const exact=strict===ws.length;
    if(exact)score+=100;
    if(nt.join(" ")===ws.join(" "))score+=200;
    out.push({x,score:score-nt.length*.1,exact});
  }
  out.sort((a,b)=>b.score-a.score);
  return{list:out.map(o=>o.x),exact:out.some(o=>o.exact)};
}

/* ---------- مطابقة صارمة: الجهاز ← قطع المتجر ---------- */
const BRANDS=[["apple",/ايفون|ايباد|ابل|iphone|ipad|apple/],["samsung",/سامسونج|سامسونك|samsung|galaxy/],["huawei",/هواوي|هونر|huawei|honou?r/],["infinix",/انفنكس|infinix/],["tecno",/تكنو|tecno/],["itel",/ايتل|itel/],["realme",/ريلمي|realme/],["oppo",/اوبو|oppo/],["xiaomi",/شاومي|ريدمي|بوكو|xiaomi|redmi|poco/],["vivo",/فيفو|vivo/]];
/* أكواد سامسونج المستعملة بأسماء المتجر */
const CODES={A022:"A02",A025:"A02S",A035:"A03",A037:"A03S",A042:"A04E",A127:"A12",A145:"A14",A325:"A32"};
const low=s=>String(s).toLowerCase().replace(/[أإآ]/g,"ا");
const brandOf=s=>{const b=BRANDS.find(([,re])=>re.test(low(s)));return b?b[0]:"";};
const isPad=s=>/ايباد|باد |ipad|\bpad\b|\btab\b/.test(low(s));
function modelKey(seg,brand){
  let s=low(seg).toUpperCase().replace(/\([^)]*\)/g," ").replace(/W\s*\/\s*F/g," ");
  const net=(s.match(/\b([45])G\b/)||[])[0]||"";
  s=s.replace(/\b[45]G\b/g," ").replace(/\b20(1|2)\d\b/g," ").replace(/[\u0600-\u06FF]+/g," ")
    .replace(/\b(IPHONE|IPAD|GALAXY|APPLE|SAMSUNG|HUAWEI|HONOU?R|INFINIX|TECNO|REALME|OPPO|XIAOMI|VIVO|PAD|TAB|LCD|FULL|AMOLED|OLED|SOFT|INC|ORG|SUPER|SAMURAI|SEC|S-?ZONE|SZ|MONSTER|ITRUCOLOR|KIN|POTA|BOOTA|HCG|NEW|BRAND|RUBBER|H-FIX|GOLD|HICAP|GENERATION|GEN)\b/g," ")
    .replace(/\bHD\+|\+HD\b/g," ").replace(/\bZ\s*$/," ").replace(/(\d)(ST|ND|RD|TH)\b/g,"$1").replace(/\+/g," PLUS ").replace(/\s+/g," ").trim();
  if(!/^(infinix|tecno|itel)$/.test(brand))s=s.replace(/\bHD\b/g," "); // SMART 8 HD موديل مستقل عن SMART 8
  if(brand==="samsung"){s=s.replace(/^(A\d{3})\s*[FP]?$/,(m,c)=>CODES[c]||m);}
  const label=s.replace(/\//g," ").replace(/\s+/g," ").trim();
  s=s.replace(/[^A-Z0-9.]/g,"");
  if(brand==="apple")s=s.replace(/^(\d+)G$/,"$1").replace(/^XG$/,"X").replace(/^([78])P$/,"$1PLUS").replace(/^XMAX$/,"XSMAX");
  return{key:s,net,label};
}
/* السلسلة تحدد الشركة حتى لو كان اسم المنتج خاطئاً */
const bySeries=(b,s)=>!/^(infinix|tecno|itel)?$/.test(b)?b:/\b(spark|camon|pova|pop)\b/i.test(s)?"tecno":/\b(hot|note|smart|zero)\b/i.test(s)&&b!=="itel"?"infinix":b;
function productModels(n){
  const clean=String(n).replace(/\([^)]*\)/g," ").replace(/W\s*\/\s*F/gi," ");
  let brand=brandOf(clean),pad=isPad(clean);const nameNet=(clean.match(/\b[45]G\b/i)||[""])[0].toUpperCase();
  return clean.split("/").map(seg=>{const b=bySeries(brandOf(seg)||brand,seg);brand=b;const m=modelKey(seg,b);return{brand:b,pad,key:m.key,net:m.net,nameNet};}).filter(m=>m.brand&&m.key);
}
/* exact: نفس الموديل والنسخة. check: نفس الموديل لكن القطعة محددة بنسخة 4G/5G والنسخة غير معروفة */
function device(brand,model,variant){
  const b=bySeries(brandOf(brand)||brandOf(model),model);if(!b)return{exact:[],check:[]};
  const d=modelKey(model,b),net=(variant||d.net||"").toUpperCase(),pad=isPad(model+" ");
  const rank=search(model).list,exact=[],check=[];
  for(const x of P){
    if(x.h||!d.key)continue;
    const hits=productModels(x.n).filter(m=>m.brand===b&&m.pad===pad&&m.key===d.key);
    if(!hits.length||hits.every(m=>m.net&&net&&m.net!==net))continue;
    (hits.some(m=>!m.net||m.net===net)?exact:check).push(x);
  }
  const pos=x=>{const i=rank.indexOf(x);return i<0?999:i;};
  exact.sort((x,y)=>pos(x)-pos(y));
  return{exact,check};
}

/* ---------- ما يكتبه الزبون ← جهاز ---------- */
/* أرقام Apple من صفحة الدعم الرسمية support.apple.com/108044 */
const ANUM="iPhone 17e:3575,3635,3634;iPhone 17 Pro Max:3257,3525,3527,3526;iPhone 17 Pro:3256,3522,3524,3523;iPhone 17:3258,3519,3521,3520;iPhone Air:3260,3516,3518,3517;iPhone 16e:3212,3408,3410,3409;iPhone 16 Pro Max:3084,3295,3297,3296;iPhone 16 Pro:3083,3292,3294,3293;iPhone 16 Plus:3082,3289,3291,3290;iPhone 16:3081,3286,3288,3287;iPhone 15 Pro Max:2849,3105,3108,3106;iPhone 15 Pro:2848,3101,3104,3102;iPhone 15 Plus:2847,3093,3096,3094;iPhone 15:2846,3089,3092,3090;iPhone 14 Pro Max:2651,2893,2896,2895,2894;iPhone 14 Pro:2650,2889,2892,2891,2890;iPhone 14 Plus:2632,2885,2888,2887,2886;iPhone 14:2649,2881,2884,2883,2882;iPhone 13 Pro Max:2484,2641,2644,2645,2643;iPhone 13 Pro:2483,2636,2639,2640,2638;iPhone 13:2482,2631,2634,2635,2633;iPhone 13 mini:2481,2626,2629,2630,2628;iPhone 12 Pro Max:2342,2410,2412,2411;iPhone 12 Pro:2341,2406,2408,2407;iPhone 12:2172,2402,2404,2403;iPhone 12 mini:2176,2398,2400,2399;iPhone 11 Pro:2160,2217,2215;iPhone 11 Pro Max:2161,2220,2218;iPhone 11:2111,2223,2221;iPhone XS:1920,2097,2098,2099,2100;iPhone XS Max:1921,2101,2102,2103,2104;iPhone XR:1984,2105,2106,2107,2108;iPhone X:1865,1901,1902";
const AR=[[/برو/g," pro "],[/ماكس|مكس/g," max "],[/بلس/g," plus "],[/ميني/g," mini "],[/الترا/g," ultra "],[/نوت/g," note "],[/هوت/g," hot "],[/سمارت/g," smart "],[/اكس/g," x "]];
/* رموز شائعة؛ ما ليس هنا يُبحث عنه بالذكاء الاصطناعي */
const SM="A015:A01 A022:A02 A025:A02s A035:A03 A037:A03s A042:A04e A045:A04 A047:A04s A055:A05 A057:A05s A065:A06 A105:A10 A107:A10s A115:A11 A125:A12 A127:A12 A135:A13:4G A137:A13:4G A136:A13:5G A145:A14:4G A146:A14:5G A155:A15:4G A156:A15:5G A165:A16:4G A166:A16:5G A205:A20 A207:A20s A217:A21s A225:A22:4G A226:A22:5G A235:A23:4G A236:A23:5G A245:A24:4G A256:A25:5G A305:A30 A307:A30s A315:A31 A325:A32:4G A326:A32:5G A336:A33:5G A346:A34:5G A356:A35:5G A505:A50 A507:A50s A515:A51 A525:A52:4G A526:A52:5G A528:A52s:5G A536:A53:5G A546:A54:5G A556:A55:5G A705:A70 A715:A71 A725:A72 A736:A73:5G M127:M12 M236:M23:5G G970:S10e G973:S10 G975:S10+ G980:S20 G981:S20:5G G985:S20+ G988:S20_Ultra G780:S20_FE G991:S21 G996:S21+ G998:S21_Ultra G990:S21_FE S901:S22 S906:S22+ S908:S22_Ultra S711:S23_FE S911:S23 S916:S23+ S918:S23_Ultra S721:S24_FE S921:S24 S926:S24+ S928:S24_Ultra S931:S25 S936:S25+ S938:S25_Ultra N960:Note_9 N970:Note_10 N975:Note_10+ N980:Note_20 N981:Note_20:5G N985:Note_20_Ultra N986:Note_20_Ultra:5G";
const EXTRA=[["RMX5303","Realme","C71"],["X690","Infinix","Note 7"],["X690B","Infinix","Note 7"],["X656","Infinix","Note 7 Lite"],["CK6","Tecno","Camon 20"],["CK6n","Tecno","Camon 20"],["CK7n","Tecno","Camon 20 Pro"],["CK8n","Tecno","Camon 20 Pro","5G"],["CK9n","Tecno","Camon 20 Premier","5G"],["2312DRA50C","Xiaomi","Redmi Note 13 Pro","5G"],["2312DRA50G","Xiaomi","Redmi Note 13 Pro","5G"],["2312DRA50I","Xiaomi","Redmi Note 13 Pro","5G"]];
const MAKE=[["Apple",/ايفون|ايباد|iphone|ipad/],["Samsung",/سامسونج|سامسونك|samsung/],["Honor",/هونر|honou?r/],["Huawei",/هواوي|huawei/],["Infinix",/انفنكس|infinix/],["Tecno",/تكنو|tecno/],["iTel",/ايتل|itel/],["Realme",/ريلمي|realme/],["OPPO",/اوبو|oppo/],["Xiaomi",/شاومي|ريدمي|بوكو|xiaomi|redmi|poco/],["Vivo",/فيفو|vivo/]];
const makeOf=s=>(MAKE.find(([,re])=>re.test(low(s)))||[""])[0];
const squash=t=>{t=String(t).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));t=low(t);[[/ايفون/g,"iphone"],[/ايباد/g,"ipad"],[/سامسونج|سامسونك/g,"samsung"],[/هواوي/g,"huawei"],[/هونر/g,"honor"],[/انفنكس/g,"infinix"],[/تكنو/g,"tecno"],[/ايتل/g,"itel"],[/ريلمي/g,"realme"],[/اوبو/g,"oppo"],[/شاومي/g,"xiaomi"],[/ريدمي/g,"redmi"],[/بوكو/g,"poco"],[/فيفو/g,"vivo"],[/بلس/g,"plus"],[/\+/g,"plus"],...AR].forEach(([re,v])=>t=t.replace(re,v));return t.replace(/[^a-z0-9]/g,"");};
const pretty=m=>m.replace(/(\d)(PRO|MAX|PLUS|MINI)/g,"$1 $2").replace(/\b(XS|X)(MAX)\b/g,"$1 $2");
function index(){
  const out=[],seen=new Set();
  const add=(brand,model,variant,code)=>{const k=(brand+model+variant+code).toLowerCase().replace(/[^a-z0-9]/g,"");if(!seen.has(k)){seen.add(k);out.push({brand,model,variant,code});}};
  ANUM.split(";").forEach(x=>{const[m,n]=x.split(":");n.split(",").forEach(c=>add("Apple",m,"","A"+c));});
  SM.split(" ").forEach(x=>{const[c,m,v]=x.split(":");add("Samsung","Galaxy "+m.replace(/_/g," "),v||"","SM-"+c);});
  EXTRA.forEach(([c,b,m,v])=>add(b,m,v||"",c));
  /* كل موديلات قطع المتجر */
  for(const x of P){
    if(x.h)continue;let make="";
    for(const seg of String(x.n).replace(/\([^)]*\)/g," ").replace(/W\s*\/\s*F/gi," ").split("/")){
      make=makeOf(seg)||make;const b=brandOf(make||seg);if(!b||!make)continue;
      const m=modelKey(seg,b);let l=pretty(m.label);
      if(!/\d|^X[RS]?\b/.test(l)||l.length<2)continue;
      if(b==="apple")l=(isPad(x.n)?"iPad ":"iPhone ")+l.replace(/^(\d+)G$/,"$1");
      add(make,l,m.net,"");
    }
  }
  return out;
}
/* اقتراحات فورية: بالرمز أو بالاسم */
function suggest(text){
  let q=squash(text);if(q.length<2)return[];
  q=q.replace(/^(?:apple)?(?:iphone|ipad)(a\d{4})$/,"$1").replace(/^samsung(?=sm)/,"");
  const hits=[];
  for(const d of index()){
    const code=squash(d.code),name=squash(d.model),full=squash(d.brand)+name;
    let r=-1;
    if(code&&code===q)r=0;else if(name===q||full===q)r=1;else if(code&&(code.startsWith(q)||(q.startsWith(code)&&code.length>3)))r=2;
    else if(name.startsWith(q)||full.startsWith(q))r=3;else if((full+code).includes(q))r=4;
    if(r>=0)hits.push([r,full.length,d]);
  }
  hits.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const seen=new Set(),out=[];
  for(const[r,,d]of hits){const k=squash(d.brand+d.model+d.variant)+(r<3?d.code:"");const n=squash(d.brand+d.model+d.variant);if(seen.has(n))continue;seen.add(n);seen.add(k);out.push({...d,exact:r<=1});if(out.length>=8)break;}
  return out;
}

/* ---------- الواجهة ---------- */
let uid=0,aiOn=false;
fetch("/api/health").then(r=>r.json()).then(j=>{aiOn=!!j.ai&&j.ai!=="none";}).catch(()=>{});
function bot(size){const g="ncg"+(++uid);return `<svg class="ncbot" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${g}" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".65" stop-color="#e3f1f6"/><stop offset="1" stop-color="#9fc3d4"/></radialGradient><linearGradient id="${g}b" x2="1" y2="1"><stop stop-color="#22c3b6"/><stop offset="1" stop-color="#1d5fbf"/></linearGradient></defs><ellipse cx="32" cy="60" rx="17" ry="3" fill="#10284022"/><path d="M32 12V6" stroke="#1d5fbf" stroke-width="3"/><circle cx="32" cy="5" r="4" fill="url(#${g}b)"/><rect x="4" y="25" width="10" height="17" rx="5" fill="url(#${g}b)"/><rect x="50" y="25" width="10" height="17" rx="5" fill="url(#${g}b)"/><rect x="9" y="11" width="46" height="42" rx="19" fill="url(#${g})"/><rect x="15" y="21" width="34" height="21" rx="10.5" fill="#10284a"/><g class="nceyes" fill="#4ff0e0"><ellipse cx="24.5" cy="30" rx="3.5" ry="4.5"/><ellipse cx="39.5" cy="30" rx="3.5" ry="4.5"/></g><path d="M27 37q5 3 10 0" stroke="#4ff0e0" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M22 52h20l-3 7H25z" fill="url(#${g}b)"/></svg>`;}

const status=document.createElement("div");
status.id="ncstatus";status.hidden=true;status.setAttribute("role","status");
$("#grid").before(status);
function loading(on){
  status.hidden=!on;
  if(on)status.innerHTML=`${bot(44)}<span>جاري البحث الذكي<i>.</i><i>.</i><i>.</i></span>`;
  $("#grid").classList.toggle("nc-wait",on);
}
function emptyHTML(){return `<div class="ncnone">${bot(84)}<h3>مساعد NC الذكي</h3><p><b>لم نعثر على نتائج مطابقة 🔍</b></p><p>على ماذا تبحث؟ هل تريد أن أساعدك في إيجاده؟</p><form class="ncform" data-ncopen><input enterkeyhint="send" maxlength="120" placeholder="اكتب اسم المنتج أو الموديل…" aria-label="اسم المنتج أو الموديل"><button type="submit">مساعدة الذكاء الاصطناعي</button></form></div>`;}

const priceHTML=x=>prof&&x.p!=null?fmt(x.p):"🔒 السعر بعد تسجيل الدخول";
const src=x=>x.m?`/api/img/${x.id}?v=${x.m}`:PHOTO[x.c]||"nc-mark.png";
const variant=x=>(x.n.match(/\(([^)]+)\)/)||[])[1]||"";

function detail(id){
  const x=PM[id];if(!x)return;
  if($("#q"))$("#q").blur();
  const btn=!(prof&&x.p!=null)?`<button class="main" data-needreg>سجّل الدخول لرؤية السعر</button>`:x.s===0?`<button class="main" disabled>غير متوفر</button>`:`<button class="main" data-a="${x.id}">أضف للسلة</button>`;
  $("#panel").innerHTML=`<div class="ph">تفاصيل المنتج<button class="x" data-close aria-label="إغلاق">×</button></div><div class="pb ncdetail"><img src="${src(x)}" alt="${esc(x.n)}"><h2>${esc(x.n)}</h2><dl><dt>النوع</dt><dd>${esc(CATS[x.c]||"")}</dd>${variant(x)?`<dt>الفئة</dt><dd>${esc(variant(x))}</dd>`:""}${x.w?`<dt>الضمان</dt><dd>${fmtW(x.w)}</dd>`:""}<dt>التوفر</dt><dd>${x.s===0?"غير متوفر":"متوفر"}</dd></dl><div class="price">${priceHTML(x)}</div>${btn}</div>`;
  $("#ov").classList.add("show");
}

/* ---------- المحادثة ---------- */
let asked=[];
function say(html,me){
  const log=$("#nclog");if(!log)return null;
  const d=document.createElement("div");d.className="ncmsg"+(me?" me":"");d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d;
}
const cards=l=>l.slice(0,5).map(x=>`<button class="nccard" data-ncp="${x.id}"><img src="${src(x)}" alt=""><span><b>${esc(x.n)}</b><small>${esc(CATS[x.c]||"")}</small><em>${priceHTML(x)}${x.s===0?" (غير متوفر)":""}</em></span></button>`).join("");
function chat(first){
  asked=[];busy=false;if($("#q"))$("#q").blur();
  $("#panel").innerHTML=`<div class="ph ncph">${bot(40)}<span>مساعد NC الذكي<small>${aiOn?"مدعوم بالذكاء الاصطناعي":"بحث ذكي داخل منتجات المتجر"}</small></span><button class="x" data-close aria-label="إغلاق">×</button></div><div id="nclog" aria-live="polite"></div><form class="ncform" data-ncsend><input maxlength="120" enterkeyhint="send" placeholder="اكتب اسم المنتج أو الموديل…" aria-label="رسالتك"><button type="submit">إرسال</button></form>`;
  $("#ov").classList.add("show");
  say("هلا بيك 👋 شنو المنتج اللي تدور عليه؟ اكتب اسمه أو موديل جهازك.");
  if(first)ask(first);
}
let busy=false;
/* نتائج المتجر تظهر فوراً دائماً؛ الذكاء الاصطناعي يحسّنها فقط إذا رد خلال 6 ثوانٍ */
async function ask(text){
  if(busy)return;busy=true;
  let wait,log;
  try{
    say(esc(text),true);asked.push(text);
    log=$("#nclog");wait=say("");
    let r=search(text);
    if(!r.list.length&&asked.length>1)r=search(asked.slice(-2).join(" "));
    const show=(msg,list,more)=>{if(!log||!log.isConnected)return;wait.innerHTML=esc(msg)+cards(list)+(more?`<div class="ncdots"><i>.</i><i>.</i><i>.</i></div>`:"");wait.scrollIntoView({block:"nearest"});};
    const msg=r.list.length?(r.exact?"لقيت هاي المنتجات:":"ما لقيت تطابق تام، بس هاي أقرب النتائج:"):"ما لقيته بعد. اكتبلي نوع القطعة (بطارية، شاشة…) وموديل الجهاز بالضبط، مثل: بطارية آيفون 13 برو.";
    show(msg,r.list,aiOn);
    if(aiOn){
      const a=await Promise.race([api("ai/search",{q:asked.slice(-4).join("\n")}),new Promise(f=>setTimeout(f,6000,{ok:false}))]);
      const list=a.ok&&Array.isArray(a.ids)?a.ids.map(i=>PM[i]).filter(Boolean):[];
      if(a.ok&&a.reply)show(a.reply,list.length?list:r.list);else show(msg,r.list);
    }
  }catch(e){console.error(e);if(wait)wait.textContent="صار خلل، اكتب طلبك مرة ثانية.";}
  finally{busy=false;}
}

document.addEventListener("submit",e=>{
  const f=e.target,open=f.hasAttribute("data-ncopen");
  if(!open&&!f.hasAttribute("data-ncsend"))return;
  e.preventDefault();
  const i=f.querySelector("input"),v=i.value.trim();
  if(open)chat(v||$("#q").value.trim());
  else if(v&&!busy){i.value="";ask(v);}
});
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-ncp]");
  if(c)return detail(c.dataset.ncp);
  const card=e.target.closest("#grid .p");
  if(card&&!e.target.closest("button"))detail(card.dataset.pid);
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches&&e.target.matches("#grid .p"))detail(e.target.dataset.pid);});
/* إبقاء مربع الكتابة فوق كيبورد الآيفون */
const vv=window.visualViewport;
function fit(){$("#panel").style.bottom=$("#nclog")&&vv?Math.max(0,innerHeight-vv.height-vv.offsetTop)+"px":"";}
if(vv){vv.addEventListener("resize",fit);vv.addEventListener("scroll",fit);}
new MutationObserver(fit).observe($("#panel"),{childList:true});

window.NCAI={search,loading,emptyHTML,device,suggest};
})();
