import {NextResponse} from "next/server";
export async function POST(req){
  const {system="You are a helpful marketing assistant.",prompt="",json=false}=await req.json();
  const key=process.env.GROQ_API_KEY;
  if(!key){
    if(json) return NextResponse.json({demo:true,text:JSON.stringify({lines:["Grand Opening Offer","Fresh. Trusted. Local.","Flat 20% Off This Week","Visit Us Today"],caption:"✨ Special offer this week! Visit us and see the difference. #LocalBusiness"})});
    return NextResponse.json({demo:true,text:"नमस्ते सर! यह एक डेमो जवाब है। असली AI जवाब के लिए .env.local में GROQ_API_KEY डालें। तब तक आप सारे फीचर्स टेस्ट कर सकते हैं 🙏"});
  }
  try{
    const r=await fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",
      headers:{"Content-Type":"application/json",Authorization:`Bearer ${key}`},
      body:JSON.stringify({model:process.env.GROQ_MODEL||"llama-3.3-70b-versatile",temperature:.7,
        messages:[{role:"system",content:system},{role:"user",content:prompt}],
        ...(json?{response_format:{type:"json_object"}}:{})})});
    const d=await r.json();
    return NextResponse.json({text:d.choices?.[0]?.message?.content||""});
  }catch(e){return NextResponse.json({error:"AI request failed"},{status:502})}
}
