import "./globals.css";
import {Plus_Jakarta_Sans,Inter} from "next/font/google";
import AiAdvisor from "@/components/AiAdvisor";
const head=Plus_Jakarta_Sans({subsets:["latin"],variable:"--font-head",weight:["600","800"]});
const body=Inter({subsets:["latin"],variable:"--font-body"});
export const metadata={title:"AutoGrowth AI – AI Social Media Auto-Poster & Local B2B Lead Finder",
description:"Automated business promo video maker, Google Business Profile automation and local B2B lead finder. Start with 3 free actions.",
openGraph:{title:"AutoGrowth AI",description:"Your autonomous AI marketing & sales employee, working 24/7.",type:"website"}};
export default function R({children}){return(<html lang="en"><body className={`${head.variable} ${body.variable}`}>{children}<AiAdvisor/></body></html>)}
