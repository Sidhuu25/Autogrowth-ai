"use client";
import {useState} from "react";
import Link from "next/link";
import {ShieldCheck,Clapperboard,MousePointerClick,X,QrCode} from "lucide-react";
const PLANS=[["Starter Pack",49,"15 Days","All core features: AI Posts, Motion Video Maker, Client Finder, Auto-Publishing & Review Guard. Up to 15 posts/videos & 30 client leads.",null],
["Growth Pro",79,"25 Days","All features + priority fast AI. Up to 35 posts/videos & 80 client leads.","Most Popular"],
["Business Autopilot",99,"30 Days","All features + Competitor Alerts. Unlimited posts/videos & 200 client leads.","Best Value"]];
export default function Home(){
  const [plan,setPlan]=useState(null),[ok,setOk]=useState(false);
  return(<>
  <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5"><b className="font-head text-xl">AutoGrowth AI</b>
    <nav className="flex gap-5 text-sm text-slate-300"><a href="#how">How it works</a><a href="#pricing">Pricing</a><Link href="/dashboard" className="rounded-lg bg-[#4F46E5] px-4 py-1.5 text-white">Dashboard</Link></nav></header>
  <main>
  <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2">
    <div><h1 className="text-4xl font-extrabold leading-tight md:text-5xl">Your Autonomous AI Marketing &amp; Sales Employee — Working 24/7.</h1>
      <p className="mt-5 max-w-lg text-slate-300">Creates promo videos, finds paying clients, replies to Google reviews, and auto-publishes to Instagram, Facebook &amp; Google Business with 1-click approval.</p>
      <Link href="/dashboard" className="mt-7 inline-block rounded-xl bg-[#4F46E5] px-6 py-3.5 font-semibold">Start With 3 Free Actions — No Password Required</Link></div>
    <div className="glass rounded-2xl p-4"><div className="grid aspect-video place-items-center rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#10B981]"><Clapperboard size={48}/></div>
      <p className="mt-3 text-sm text-slate-200">“Weekend special at Sharma Dental Clinic — free check-up with every cleaning. Book today!”</p>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-semibold">
        <button onClick={()=>setOk(true)} className="rounded-lg bg-[#10B981] py-2.5">{ok?"✅ Published!":"✅ Yes, Publish Now"}</button>
        <button onClick={()=>setOk(false)} className="rounded-lg bg-white/15 py-2.5">🔄 No, Regenerate</button></div></div>
  </section>
  <section id="how" className="mx-auto max-w-6xl px-5 py-12"><h2 className="text-3xl font-extrabold">How it works</h2>
    <div className="mt-6 grid gap-4 md:grid-cols-3">{[[ShieldCheck,"Safe 1-Click OAuth Connect","Zero passwords asked. Connect Instagram, Facebook and Google with their official login."],
      [Clapperboard,"AI Generates Motion Videos & Finds Clients","Powered by ultra-fast AI, right inside your browser."],
      [MousePointerClick,"You Click “Yes” — We Publish & Send Proposals","Nothing goes live without your approval."]].map(([I,t,d])=>
      <div key={t} className="glass rounded-2xl p-6"><I className="text-[#10B981]"/><h3 className="mt-3 text-lg font-bold">{t}</h3><p className="mt-2 text-sm text-slate-300">{d}</p></div>)}</div></section>
  <section id="pricing" className="bg-[#F8FAFC] py-14 text-slate-900"><div className="mx-auto max-w-6xl px-5">
    <p className="rounded-xl bg-[#10B981]/15 p-3 text-center font-semibold text-emerald-800">Try Your First 3 Actions Completely FREE — Then Choose a Pocket-Friendly Plan</p>
    <div className="mt-8 grid gap-5 md:grid-cols-3">{PLANS.map(p=><div key={p[0]} className={`relative rounded-2xl bg-white p-6 shadow ${p[4]?"ring-2 ring-[#F59E0B]":""}`}>
      {p[4]&&<span className="absolute -top-3 right-4 rounded-full bg-[#F59E0B] px-3 py-1 text-xs font-bold text-white">{p[4]}</span>}
      <h3 className="font-bold">{p[0]}</h3><p className="mt-2 text-4xl font-extrabold">₹{p[1]}<span className="text-base font-medium text-slate-500"> / {p[2]}</span></p>
      <p className="mt-3 min-h-[96px] text-sm text-slate-600">{p[3]}</p>
      <button onClick={()=>setPlan(p)} className="mt-4 w-full rounded-lg bg-[#4F46E5] py-3 font-semibold text-white">Choose {p[0]}</button></div>)}</div></div></section>
  </main>
  {plan&&<div className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4"><div className="relative w-full max-w-sm rounded-2xl bg-white p-6 text-slate-900">
    <button aria-label="Close" onClick={()=>setPlan(null)} className="absolute right-3 top-3"><X/></button>
    <h3 className="text-xl font-bold">{plan[0]} — ₹{plan[1]}</h3><p className="text-sm text-slate-500">{plan[2]} · Zero hidden fees · Instant activation</p>
    <div className="my-4 grid place-items-center rounded-xl border-2 border-dashed p-6 text-slate-500"><QrCode size={90}/><span className="mt-2 text-xs">Your UPI QR appears here</span></div>
    <button className="w-full rounded-lg bg-[#4F46E5] py-3 font-semibold text-white" onClick={()=>{alert("Connect Razorpay checkout here.");setPlan(null)}}>Pay ₹{plan[1]} with UPI / Razorpay</button></div></div>}
  </>);
}
