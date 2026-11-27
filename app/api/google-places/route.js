import {NextResponse} from "next/server";
export async function POST(req){
  const {niche="Dentists",city="Delhi"}=await req.json();
  const key=process.env.GOOGLE_PLACES_API_KEY;
  if(!key){
    const n=["Smile","Care","Prime","Royal","Bright","City"];
    return NextResponse.json({demo:true,leads:n.map((x,i)=>({name:`${x} ${niche.replace(/s$/,"")} ${city}`,rating:(3.8+i*.2).toFixed(1),website:i%2===0?null:"has-site",phone:`+91 98${100000+i*7311}`}))});
  }
  const r=await fetch("https://places.googleapis.com/v1/places:searchText",{method:"POST",
    headers:{"Content-Type":"application/json","X-Goog-Api-Key":key,"X-Goog-FieldMask":"places.displayName,places.rating,places.websiteUri,places.nationalPhoneNumber"},
    body:JSON.stringify({textQuery:`${niche} in ${city}`})});
  const d=await r.json();
  return NextResponse.json({leads:(d.places||[]).map(p=>({name:p.displayName?.text,rating:p.rating||"–",website:p.websiteUri||null,phone:p.nationalPhoneNumber||"–"}))});
}
