"use client";
import {useEffect,useState} from "react";
import {Film,Users,Star,Link2} from "lucide-react";
import VideoStudio,{done} from "@/components/VideoStudio";
const TABS=[["studio","Video Studio",Film],["finder","Client Finder",Users],["reviews","Review Guard",Star],["accounts","Accounts",Link2]];
const post=(u,b)=>fetch(u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)}).then(r=>r.json());
export default function Dash(){
  const [tab,setTab]=useState("studio"),[msg,setMsg]=useState("");
  const toast=m=>{setMsg(m);setTimeout(()=>setMsg(""),3500)};
  useEffect(()=>{window.dispatchEvent(new CustomEvent("ag:tab",{detail:tab}))},[tab]);
  return(<div className="md:flex"><nav className="fixed bottom-0 z-40 flex w-full justify-around bg-[#0F1524] py-2 md:static md:min-h-screen md:w-56 md:flex-col md:justify-start md:gap-1 md:p-4">
    <b className="mb-4 hidden font-head text-lg md:block">AutoGrowth AI</b>
    {TABS.map(([k,l,I])=><button key={k} onClick={()=>setTab(k)} className={`flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-xs md:flex-row md:gap-3 md:text-sm ${tab===k?"bg-[#4F46E5]":"text-slate-300"}`}><I size={18}/>{l}</button>)}</nav>
  <main className="flex-1 p-4 pb-28 md:p-8"><section className="rounded-2xl bg-[#F8FAFC] p-5 text-slate-900">
    <h1 className="mb-4 text-2xl font-extrabold">{TABS.find(t=>t[0]===tab)[1]}</h1>
    {tab==="studio"&&<VideoStudio toast={toast}/>}{tab==="finder"&&<Finder toast={toast}/>}{tab==="reviews"&&<Reviews toast={toast}/>}{tab==="accounts"&&<Accounts/>}</section></main>
  {msg&&<div className="fixed left-1/2 top-4 z-[70] -translate-x-1/2 rounded-lg bg-slate-900 px-4 py-2 text-sm shadow-lg">{msg}</div>}</div>);
}
function Finder({toast}){
  const [n,setN]=useState(""),[c,setC]=useState(""),[leads,setL]=useState([]),[pitch,setP]=useState(null);
  const inp="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm";
  async function find(){const d=await post("/api/google-places",{niche:n||"Dentists",city:c||"Delhi"});setL(d.leads);done()}
  async function gen(l){const d=await post("/api/groq",{system:"Write a short, friendly WhatsApp sales pitch (under 80 words) offering to build a website for this business.",prompt:`Business: ${l.name}. Rating ${l.rating}. Website: ${l.website?"yes":"none"}.`});
    setP({l,text:d.demo?`Hi ${l.name} team! We noticed you don't have a website yet. We can build a simple one for you quickly, with a free demo first. Interested?`:d.text})}
  return(<div><div className="flex flex-wrap gap-2"><input className={inp} placeholder="Niche (Dentists, Gyms…)" value={n} onChange={e=>setN(e.target.value)}/>
    <input className={inp} placeholder="City" value={c} onChange={e=>setC(e.target.value)}/><button onClick={find} className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white">Find Clients</button></div>
    <div className="mt-4 grid gap-3 md:grid-cols-2">{leads.map(l=><div key={l.name} className="rounded-xl bg-white p-4 shadow-sm"><b>{l.name}</b>
      <p className="text-sm text-slate-600">★ {l.rating} · {l.phone}</p>
      {!l.website&&<span className="mt-1 inline-block rounded-full bg-[#F59E0B]/20 px-2 py-0.5 text-xs font-bold text-amber-800">No Website</span>}
      <button onClick={()=>gen(l)} className="mt-3 block text-sm font-semibold text-[#4F46E5]">Generate &amp; Send Proposal</button></div>)}</div>
    {pitch&&<div className="mt-4 rounded-xl bg-white p-4"><p className="text-sm">{pitch.text}</p>
      <div className="mt-3 flex gap-2"><a target="_blank" rel="noreferrer" onClick={done} href={`https://wa.me/${(pitch.l.phone||"").replace(/\D/g,"")}?text=${encodeURIComponent(pitch.text)}`} className="rounded-lg bg-[#10B981] px-4 py-2 text-sm font-semibold text-white">✅ Approve &amp; Send via WhatsApp</a>
      <a onClick={done} href={`mailto:?subject=${encodeURIComponent("Website proposal")}&body=${encodeURIComponent(pitch.text)}`} className="rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold">Send via Email</a></div></div>}</div>);
}
const REV=[[5,"Priya S.","Amazing service, very professional team!","Thank you so much, Priya! We're delighted you had a great experience and look forward to seeing you again."],
[1,"Rahul K.","Waited too long and nobody replied.","Hi Rahul, we're sorry about the wait. Please contact us directly so we can make this right."]];
function Reviews({toast}){
  const [d,setD]=useState([]);
  return(<div className="space-y-3">{REV.map((r,i)=><div key={i} className="rounded-xl bg-white p-4"><p className="font-semibold">{"★".repeat(r[0])} {r[1]}</p><p className="text-sm text-slate-600">{r[2]}</p>
    <p className="mt-2 rounded-lg bg-slate-100 p-2 text-sm">{r[3]}</p>
    <button disabled={d.includes(i)} onClick={async()=>{const x=await post("/api/google-business",{type:"reply",text:r[3],reviewName:`review-${i}`});toast(x.message);setD([...d,i]);done()}} className="mt-2 rounded-lg bg-[#10B981] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{d.includes(i)?"Posted":"✅ Approve & Post Reply"}</button></div>)}</div>);
}
function Accounts(){
  const [s,setS]=useState({});const A=["Instagram Business","Facebook Page","Google Business Profile"];
  return(<div className="grid gap-3 md:grid-cols-3">{A.map(a=><div key={a} className="rounded-xl bg-white p-4"><b>{a}</b>
    <p className={`text-sm ${s[a]?"text-emerald-600":"text-slate-500"}`}>{s[a]?"Connected":"Disconnected"}</p>
    <button onClick={()=>setS({...s,[a]:!s[a]})} className="mt-3 w-full rounded-lg bg-[#4F46E5] py-2 text-sm font-semibold text-white">{s[a]?"Disconnect":`Continue with ${a.split(" ")[0]} login`}</button>
    <p className="mt-2 text-xs text-slate-500">Official OAuth only. We never ask for your password. Wire real OAuth to the buttons later.</p></div>)}</div>);
}
