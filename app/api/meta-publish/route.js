import {NextResponse} from "next/server";
export async function POST(req){
  const {caption=""}=await req.json();
  const id=process.env.META_PAGE_ID,tok=process.env.META_PAGE_ACCESS_TOKEN;
  if(!id||!tok) return NextResponse.json({demo:true,ok:true,message:"Demo mode: post approved (add Meta keys to publish for real)."});
  const r=await fetch(`https://graph.facebook.com/v19.0/${id}/feed`,{method:"POST",
    headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({message:caption,access_token:tok})});
  const d=await r.json();
  return NextResponse.json(r.ok?{ok:true,message:"Published to Facebook.",id:d.id}:{ok:false,message:d.error?.message||"Publish failed"},{status:r.ok?200:400});
}
