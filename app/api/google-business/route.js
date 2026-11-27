import {NextResponse} from "next/server";
export async function POST(req){
  const {type="post",text="",reviewName=""}=await req.json();
  const tok=process.env.GOOGLE_BUSINESS_ACCESS_TOKEN,loc=process.env.GOOGLE_BUSINESS_LOCATION;
  if(!tok||!loc) return NextResponse.json({demo:true,ok:true,message:`Demo mode: ${type} approved (add Google Business keys to go live).`});
  const url=type==="reply"?`https://mybusiness.googleapis.com/v4/${reviewName}/reply`:`https://mybusiness.googleapis.com/v4/${loc}/localPosts`;
  const body=type==="reply"?{comment:text}:{languageCode:"en",summary:text,topicType:"STANDARD"};
  const r=await fetch(url,{method:type==="reply"?"PUT":"POST",headers:{Authorization:`Bearer ${tok}`,"Content-Type":"application/json"},body:JSON.stringify(body)});
  return NextResponse.json({ok:r.ok,message:r.ok?"Published to Google.":"Google request failed"},{status:r.ok?200:400});
}
