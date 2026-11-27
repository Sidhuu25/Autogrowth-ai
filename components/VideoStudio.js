"use client";
import {useRef,useState} from "react";
import {Upload,Film,Loader2} from "lucide-react";
export const done=()=>window.dispatchEvent(new Event("ag:done"));
const loadImg=f=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=URL.createObjectURL(f)});
export default function VideoStudio({toast}){
  const [f,setF]=useState({name:"",cat:"",offer:"",type:"New Launch Promo"});
  const [imgs,setImgs]=useState([]),[busy,setBusy]=useState(false),[video,setVideo]=useState(null),[caption,setCaption]=useState("");
  const cv=useRef();
  async function generate(){
    if(imgs.length<3||!f.name) return toast("Add a business name and 3–5 images first.");
    setBusy(true);setVideo(null);
    const r=await fetch("/api/groq",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({json:true,
      system:'Return JSON {"lines":[4 short punchy video text overlays, max 6 words each],"caption":"social caption with hashtags"}',
      prompt:`${f.type} video for ${f.name} (${f.cat}). Offer: ${f.offer}`})}).then(r=>r.json());
    let out;try{out=JSON.parse(r.text)}catch{out={lines:[f.name,f.offer||"Visit us today"],caption:f.offer}}
    setCaption(out.caption);
    const el=await Promise.all(imgs.map(loadImg)),c=cv.current,x=c.getContext("2d");
    const W=c.width,H=c.height,per=2600,total=per*el.length,fps=30;
    const stream=c.captureStream(fps),mime=MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":"video/webm";
    const rec=new MediaRecorder(stream,{mimeType:mime}),chunks=[];rec.ondataavailable=e=>chunks.push(e.data);
    rec.onstop=()=>{setVideo(URL.createObjectURL(new Blob(chunks,{type:"video/webm"})));setBusy(false);done()};
    rec.start();const t0=performance.now();
    (function draw(){
      const t=performance.now()-t0;if(t>=total){rec.stop();return}
      const i=Math.floor(t/per),p=(t%per)/per,im=el[i],s=1+.15*p;
      const k=Math.max(W/im.width,H/im.height)*s,w=im.width*k,h=im.height*k;
      x.drawImage(im,(W-w)/2-p*30,(H-h)/2,w,h);
      const g=x.createLinearGradient(0,H*.5,0,H);g.addColorStop(0,"rgba(9,13,22,0)");g.addColorStop(1,"rgba(9,13,22,.85)");x.fillStyle=g;x.fillRect(0,0,W,H);
      const txt=out.lines[i%out.lines.length]||"";x.globalAlpha=Math.min(1,p*4);x.fillStyle="#fff";x.font="800 54px sans-serif";x.textAlign="center";
      x.fillText(txt,W/2,H-150+(1-Math.min(1,p*4))*40,W-80);x.globalAlpha=1;
      x.fillStyle="#4F46E5";x.fillRect(0,H-10,W*(t/total),10);
      requestAnimationFrame(draw);
    })();
  }
  async function publish(){
    const b=JSON.stringify({caption,text:caption});
    const [a,g]=await Promise.all(["/api/meta-publish","/api/google-business"].map(u=>fetch(u,{method:"POST",headers:{"Content-Type":"application/json"},body:b}).then(r=>r.json())));
    toast(a.message+" "+g.message);done();
  }
  const inp="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 text-sm";
  return(<div id="studio" className="grid gap-6 lg:grid-cols-2">
    <div className="space-y-3">
      <input className={inp} placeholder="Business name" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/>
      <input className={inp} placeholder="Category (e.g. Gym)" value={f.cat} onChange={e=>setF({...f,cat:e.target.value})}/>
      <input className={inp} placeholder="Offer or topic" value={f.offer} onChange={e=>setF({...f,offer:e.target.value})}/>
      <select className={inp} value={f.type} onChange={e=>setF({...f,type:e.target.value})}>
        {["Social Post","New Launch Promo","Agency/Company Overview","Brand Awareness","Quick Tutorial"].map(o=><option key={o}>{o}</option>)}</select>
      <label className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dashed border-slate-300 p-4 text-sm text-slate-600">
        <Upload size={18}/>Upload 3–5 images (logo, shop, product) — {imgs.length} selected
        <input type="file" accept="image/*" multiple hidden onChange={e=>setImgs([...e.target.files].slice(0,5))}/></label>
      <button onClick={generate} disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#4F46E5] py-3 font-semibold text-white disabled:opacity-60">
        {busy?<Loader2 className="animate-spin" size={18}/>:<Film size={18}/>}{busy?"Rendering video…":"Generate Promo Video"}</button>
    </div>
    <div className="space-y-3">
      <canvas ref={cv} width={540} height={960} className={`mx-auto aspect-[9/16] max-h-[460px] rounded-xl bg-slate-900 ${video?"hidden":""}`}/>
      {video&&<video src={video} controls className="mx-auto max-h-[460px] rounded-xl"/>}
      {video&&<>
        <p className="rounded-lg bg-slate-100 p-3 text-sm text-slate-700">{caption}</p>
        <a href={video} download="promo.webm" className="block text-center text-sm font-medium text-[#4F46E5] underline">Download video (.webm)</a>
        <div id="publish" className="grid grid-cols-2 gap-3">
          <button onClick={publish} className="rounded-lg bg-[#10B981] py-3 font-semibold text-white">✅ Yes, Publish Now</button>
          <button onClick={generate} className="rounded-lg bg-slate-200 py-3 font-semibold text-slate-800">🔄 No, Regenerate</button></div></>}
    </div></div>);
}
