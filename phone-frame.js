/* إطار ذكي: تحديد حدود الهاتف على الجهاز (MediaPipe) ثم رسم إطار مائل مطابق له */
(function(){
"use strict";
const V="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14",M="https://storage.googleapis.com/mediapipe-models/interactive_segmenter/magic_touch/float32/1/magic_touch.tflite";
let seg,el;
const load=()=>seg||(seg=(async()=>{const m=await import(V+"/vision_bundle.mjs"),fs=await m.FilesetResolver.forVisionTasks(V+"/wasm");
  return m.InteractiveSegmenter.createFromOptions(fs,{baseOptions:{modelAssetPath:M},outputConfidenceMasks:true,outputCategoryMask:false});})().catch(e=>{seg=null;throw e;}));
/* كيس أو غلاف: من المرشحين المتداخلين نأخذ الأصغر بشرط ألا يقل عن 40% من الأكبر (حتى لا نأخذ الكاميرا أو الملصق) */
function pick(l){
  l=l.filter(Boolean);if(!l.length)return null;const area=r=>r.w*r.h,big=l.reduce((m,r)=>area(r)>area(m)?r:m);
  return l.filter(r=>area(r)>=area(big)*.4&&Math.hypot(r.cx-big.cx,r.cy-big.cy)<big.h/3).sort((a,b)=>area(a)-area(b))[0];
}
/* أصغر مستطيل مائل يحيط بالمنطقة المتصلة بمركز الصورة */
function rect(a,W,H,px=.5,py=.5){
  const s=(py*H|0)*W+(px*W|0),flip=a[s]<.5,on=i=>(flip?1-a[i]:a[i])>.5,seen=new Uint8Array(W*H),q=[s],edge=[];let n=0;seen[s]=1;
  while(q.length){const i=q.pop(),x=i%W,y=i/W|0;n++;let b=false;
    for(const j of [x?i-1:-1,x<W-1?i+1:-1,i-W,i+W]){if(j<0||j>=W*H||!on(j)){b=true;continue;}if(!seen[j]){seen[j]=1;q.push(j);}}
    if(b)edge.push([x,y]);}
  let best;
  for(let d=-45;d<45;d++){const t=d*Math.PI/180,c=Math.cos(t),S=Math.sin(t);let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;
    for(const[x,y]of edge){const u=x*c+y*S,v=y*c-x*S;if(u<a0)a0=u;if(u>a1)a1=u;if(v<b0)b0=v;if(v>b1)b1=v;}
    const w=a1-a0+1,h=b1-b0+1;if(!best||w*h<best.w*best.h){const u=(a0+a1)/2,v=(b0+b1)/2;best={w,h,deg:d,cx:u*c-v*S,cy:u*S+v*c};}}
  const ratio=Math.max(best.w,best.h)/Math.min(best.w,best.h),area=n/(W*H),fill=n/(best.w*best.h);
  const xs=edge.map(e=>e[0]),ys=edge.map(e=>e[1]),mn=v=>v.reduce((m,x)=>Math.min(m,x),1e9),mx=v=>v.reduce((m,x)=>Math.max(m,x),-1);
  if(mn(xs)===0&&mx(xs)===W-1&&mn(ys)===0&&mx(ys)===H-1)return null;
  return ratio<1.35||ratio>2.8||area<.04||area>.95||fill<.7?null:{...best,W,H};
}
const loaded=i=>i.complete&&i.naturalWidth?Promise.resolve():i.decode();
async function detect(img){
  await loaded(img);const s=await load();let r=null;
  const found=[];
  for(const[x,y]of[[.5,.5],[.5,.35],[.5,.65],[.38,.5],[.62,.5]])
    s.segment(img,{keypoint:{x,y}},o=>{const m=o.confidenceMasks[o.confidenceMasks.length-1];found.push(rect(m.getAsFloat32Array(),m.width,m.height,x,y));});
  r=pick(found);
  return r;
}
function clear(){if(el){el.remove();el=null;}}
function show(img,r){
  clear();const k=Math.min(img.clientWidth/img.naturalWidth,img.clientHeight/img.naturalHeight),iw=img.naturalWidth*k,ih=img.naturalHeight*k,
    ox=img.offsetLeft+(img.clientWidth-iw)/2,oy=img.offsetTop+(img.clientHeight-ih)/2,sx=iw/r.W,sy=ih/r.H,pad=7,
    w=r.w*sx+pad*2,h=r.h*sy+pad*2;
  el=document.createElement("div");el.id="pframe";el.innerHTML="<b></b>";
  Object.assign(el.style,{left:ox+r.cx*sx-w/2+"px",top:oy+r.cy*sy-h/2+"px",width:w+"px",height:h+"px",borderRadius:Math.min(w,h)*.15+"px",transform:`rotate(${r.deg}deg)`});
  img.parentNode.appendChild(el);
  if(el.animate&&!matchMedia("(prefers-reduced-motion:reduce)").matches)el.animate([{transform:`rotate(${r.deg}deg) scale(1.28)`,opacity:0},{transform:`rotate(${r.deg}deg) scale(1)`,opacity:1}],{duration:650,easing:"cubic-bezier(.2,.8,.2,1)"});
}
/* قص منطقة الهاتف فقط لإرسالها للتحليل */
function crop(img,r){
  const kx=img.naturalWidth/r.W,ky=img.naturalHeight/r.H,t=r.deg*Math.PI/180,c=Math.abs(Math.cos(t)),s=Math.abs(Math.sin(t)),
    w=(r.w*c+r.h*s)*1.08*kx,h=(r.w*s+r.h*c)*1.08*ky,x=Math.max(0,r.cx*kx-w/2),y=Math.max(0,r.cy*ky-h/2),
    cw=Math.round(Math.min(w,img.naturalWidth-x)),ch=Math.round(Math.min(h,img.naturalHeight-y)),cv=document.createElement("canvas");
  cv.width=cw;cv.height=ch;cv.getContext("2d").drawImage(img,x,y,cw,ch,0,0,cw,ch);return cv.toDataURL("image/jpeg",.92);
}
window.PhoneFrame={detect,show,crop,clear,rect,pick};
})();
