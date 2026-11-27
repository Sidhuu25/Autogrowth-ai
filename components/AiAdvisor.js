"use client";
import {useEffect,useRef,useState} from "react";
import {Bot,Volume2,VolumeX,X,Send} from "lucide-react";
const TIPS={studio:"सर, पहले बिज़नेस का नाम लिखें और 3–5 फोटो डालें, फिर 'Generate Promo Video' दबाएँ।",finder:"सर, अपना बिज़नेस प्रकार और शहर लिखें — जिन बिज़नेस की वेबसाइट नहीं है, वे आपके सबसे अच्छे क्लाइंट हो सकते हैं।",reviews:"सर, हर रिव्यू का जवाब AI ने तैयार कर दिया है — पढ़कर बस 'Approve' दबाएँ।",accounts:"सर, यहाँ सिर्फ सुरक्षित लॉगिन बटन हैं। हम आपका पासवर्ड कभी नहीं माँगते।"};
const PILLS=[["🎬 वीडियो कैसे बनाएं?","studio","स्टेप 1: बिज़नेस की जानकारी भरें। स्टेप 2: 3–5 फोटो डालें। स्टेप 3: वीडियो बनकर तैयार — सीधे आपके ब्राउज़र में।"],
["📲 डायरेक्ट पोस्ट कैसे होगा?","publish","वीडियो बनने के बाद 'Yes, Publish Now' दबाएँ। आपकी अनुमति के बिना कुछ भी पोस्ट नहीं होता।"],
["👥 फ्री में क्लाइंट्स कैसे ढूंढें?","finder","Client Finder टैब में नाम-शहर डालें। शुरुआती 3 काम बिल्कुल फ्री हैं।"],
["💎 ₹49 / ₹79 / ₹99 प्लान देखें","pricing","₹49 में 15 दिन, ₹79 में 25 दिन, ₹99 में 30 दिन — तीनों में लगभग सारे फीचर्स।"]];
export default function AiAdvisor(){
  const [open,setOpen]=useState(false),[msgs,setMsgs]=useState([]),[skipped,setSkipped]=useState(false),[voice,setVoice]=useState(false),[q,setQ]=useState(""),[wa,setWa]=useState(false);
  const voiceRef=useRef(false),endRef=useRef();voiceRef.current=voice;
  const say=(t,extra={})=>{setMsgs(m=>[...m,{t,...extra}]);setOpen(true);
    if(voiceRef.current&&"speechSynthesis" in window){const u=new SpeechSynthesisUtterance(t);u.lang="hi-IN";speechSynthesis.cancel();speechSynthesis.speak(u)}};
  useEffect(()=>{
    const h=new Date().getHours(),g=h<12?"शुभ प्रभात":h<17?"शुभ दोपहर":"शुभ संध्या";
    setMsgs([{t:`नमस्ते सर! ${g} 🙏 आपका हमारी वेबसाइट पर स्वागत है। अपने बिज़नेस को डिजिटल तरीके से आगे बढ़ाने के लिए आप बिल्कुल सही जगह आए हैं—आपकी तरह समझदार बिज़नेस ओनर्स ही आजकल स्मार्ट तरीके से आगे बढ़ रहे हैं!`},
      {t:"यह वेबसाइट आपके बिज़नेस के लिए एक डिजिटल कर्मचारी की तरह काम करती है—यह खुद वीडियो बनाती है, नए क्लाइंट्स ढूंढती है, और आपकी अनुमति से Instagram और Google पर पोस्ट भी करती है। यह 100% सुरक्षित है—हम कभी भी आपका Instagram या Google पासवर्ड नहीं मांगते, और आपके पहले 3 काम बिल्कुल फ्री हैं! इसके बाद भी हमने बिल्कुल छोटे प्लान रखे हैं ताकि आप बिना किसी डर के शुरुआत कर सकें: ₹49 में 15 दिन, ₹79 में 25 दिन, और ₹99 में पूरे 30 दिन—और खास बात यह है कि तीनों प्लान में आपको लगभग सारे फीचर्स मिलते हैं!",pills:true}]);
    setOpen(true);
    const d=()=>{setWa(true);say("बधाई हो सर! आपका काम तैयार है 🎉 रोज़-रोज़ वेबसाइट का लिंक ढूंढने की परेशानी से बचने के लिए नीचे दिए गए हरे WhatsApp बटन पर क्लिक करके इस वेबसाइट का लिंक अपने ही WhatsApp पर भेज कर सेव कर लें, ताकि आप जब चाहें 1-क्लिक में वापस आ सकें!",{wa:true})};
    const t=e=>{if(skipped||!TIPS[e.detail])return;say(TIPS[e.detail])};
    window.addEventListener("ag:done",d);window.addEventListener("ag:tab",t);
    return()=>{window.removeEventListener("ag:done",d);window.removeEventListener("ag:tab",t)};
  },[skipped]);
  useEffect(()=>{endRef.current?.scrollIntoView()},[msgs]);
  function guide([,id,txt]){
    const el=document.getElementById(id);
    if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.add("glow");setTimeout(()=>el.classList.remove("glow"),3500)}
    else if(id!=="pricing") location.href="/dashboard";
    say(txt);
  }
  async function ask(){
    if(!q.trim())return;const text=q;setQ("");setMsgs(m=>[...m,{t:text,me:true}]);
    const r=await fetch("/api/groq",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt:text,
      system:"You are the friendly business advisor of AutoGrowth AI. Always answer in warm, simple, respectful Hindi (Devanagari), max 4 sentences. Features: AI promo video maker (in browser), client finder, Google review replies, 1-click publishing to Instagram/Facebook/Google, no passwords asked, 3 free actions, plans ₹49/15 days, ₹79/25 days, ₹99/30 days."})}).then(r=>r.json());
    say(r.text||"माफ़ कीजिए सर, कृपया दोबारा कोशिश करें।");
  }
  const link=()=>`https://wa.me/?text=${encodeURIComponent("My AI Marketing & Client Finder Dashboard: "+location.origin)}`;
  if(!open) return <button aria-label="Open advisor" onClick={()=>setOpen(true)} className="fixed bottom-20 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#4F46E5] text-white shadow-lg md:bottom-6"><Bot/></button>;
  return(<aside className="fixed bottom-20 right-3 z-50 flex max-h-[75vh] w-[calc(100%-1.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl bg-white text-slate-900 shadow-2xl md:bottom-6">
    <header className="flex items-center justify-between bg-[#4F46E5] px-4 py-3 text-white"><b className="flex items-center gap-2"><Bot size={18}/>AutoGrowth सलाहकार</b>
      <span className="flex gap-3"><button aria-label="Toggle voice" onClick={()=>{setVoice(!voice);speechSynthesis?.cancel()}}>{voice?<Volume2 size={18}/>:<VolumeX size={18}/>}</button>
      <button aria-label="Minimize" onClick={()=>setOpen(false)}><X size={18}/></button></span></header>
    <div className="flex-1 space-y-2 overflow-y-auto p-3 text-sm">
      {msgs.map((m,i)=><div key={i} className={m.me?"text-right":""}><p className={`inline-block max-w-[92%] rounded-xl px-3 py-2 text-left ${m.me?"bg-[#4F46E5] text-white":"bg-slate-100"}`}>{m.t}</p>
        {m.pills&&!skipped&&<div className="mt-2 flex flex-wrap gap-2">{PILLS.map(p=><button key={p[0]} onClick={()=>guide(p)} className="rounded-full border border-[#4F46E5] px-3 py-1 text-xs text-[#4F46E5]">{p[0]}</button>)}
          <button onClick={()=>{setSkipped(true);setOpen(false)}} className="rounded-full bg-slate-200 px-3 py-1 text-xs">Skip Guide</button></div>}
        {m.wa&&<a href={link()} target="_blank" rel="noreferrer" className="mt-2 block rounded-lg bg-[#10B981] py-2 text-center font-semibold text-white">📲 Save Website Link on My WhatsApp</a>}</div>)}
      <div ref={endRef}/></div>
    <div className="flex gap-2 border-t p-2"><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&ask()} placeholder="अपना सवाल पूछें…" className="flex-1 rounded-lg border px-3 py-2 text-sm"/>
      <button onClick={ask} aria-label="Send" className="rounded-lg bg-[#4F46E5] px-3 text-white"><Send size={16}/></button></div>
  </aside>);
}
