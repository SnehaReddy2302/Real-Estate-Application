"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Building2, MapPin, ShieldCheck } from "lucide-react";

type Property={id:string;slug:string;title:string;description:string;price:number;monthlyRent?:number;transactionType:string;locality:string;city:string;pinCode:string;bhk?:number;bathrooms?:number;carpetArea?:number;verified:boolean;amenities:string[];images:string[]};

function PropertyDetails(){
  const {slug}=useParams<{slug:string}>();
  const [property,setProperty]=useState<Property|null>(null);
  const [sent,setSent]=useState(false);
  useEffect(()=>{fetch(`${process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000"}/api/properties/${slug}`).then(r=>r.json()).then(d=>setProperty(d.data??null))},[slug]);
  const submit=async(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();const form=new FormData(e.currentTarget);const r=await fetch(`${process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000"}/api/enquiries`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({propertyId:property?.id,name:form.get("name"),phone:form.get("phone"),message:form.get("message")})});if(r.ok)setSent(true)};
  if(!property)return <main className="grid min-h-screen place-items-center"><p>Loading property...</p></main>;
  const price=property.transactionType==="RENT"?`₹${((property.monthlyRent??0)/1000).toFixed(0)}K / month`:property.price>=10000000?`₹${(property.price/10000000).toFixed(2)} Cr`:`₹${(property.price/100000).toFixed(1)} L`;
  return <main className="min-h-screen bg-[#f7f9fb]">  <header className="bg-[#171815] text-white nav-shadow"><div className="container flex h-20 items-center justify-between"><Link href="/" className="flex items-center gap-2"><span className="grid h-10 w-10 place-items-center border border-[#b8a16a] text-[#d6c79d]"><Building2/></span><span className="text-lg font-bold tracking-[.12em]">ESTATEHUB ELITE</span></Link></div></header>
    <div className="container py-8"><div className="grid gap-8 lg:grid-cols-[1fr_380px]"><section><img src={property.images[0]} alt={property.title} className="h-[420px] w-full rounded-2xl object-cover"/><div className="mt-6 rounded-2xl bg-white p-6 card-shadow"><div className="flex items-start justify-between"><div><p className="text-2xl font-bold text-[#087f5b]">{price}</p><h1 className="mt-2 text-3xl font-bold">{property.title}</h1><p className="mt-2 flex gap-1 text-slate-500"><MapPin size={17}/>{property.locality}, {property.city} {property.pinCode}</p></div>{property.verified&&<span className="inline-flex gap-1 rounded-full bg-emerald-50 px-3 py-2 text-sm font-bold text-[#087f5b]"><ShieldCheck size={18}/>Verified</span>}</div><div className="mt-6 grid grid-cols-3 gap-3 border-y py-5 text-center"><div><p className="font-bold">{property.bhk??"-"} BHK</p><p className="text-sm text-slate-500">Configuration</p></div><div><p className="font-bold">{property.bathrooms} Baths</p><p className="text-sm text-slate-500">Bathrooms</p></div><div><p className="font-bold">{property.carpetArea} sq.ft</p><p className="text-sm text-slate-500">Carpet area</p></div></div><h2 className="mt-6 text-xl font-bold">About this property</h2><p className="mt-3 leading-7 text-slate-600">{property.description}</p><h2 className="mt-7 text-xl font-bold">Amenities</h2><div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">{property.amenities.map(a=><span key={a} className="rounded-lg bg-slate-50 px-4 py-3 text-sm">{a}</span>)}</div></div></section>
      <aside className="h-fit rounded-2xl bg-white p-6 card-shadow lg:sticky lg:top-28"><h2 className="text-xl font-bold">Interested in this property?</h2>{sent?<div className="mt-5 rounded-lg bg-emerald-50 p-4 text-sm font-semibold text-[#087f5b]">Your enquiry has been sent successfully.</div>:<form onSubmit={submit} className="mt-5 space-y-3"><input name="name" required placeholder="Your name" className="h-12 w-full rounded-lg border px-4 outline-none"/><input name="phone" required placeholder="Phone number" className="h-12 w-full rounded-lg border px-4 outline-none"/><textarea name="message" defaultValue="I am interested in this property. Please contact me." required className="min-h-24 w-full rounded-lg border p-4 outline-none"/><button className="h-12 w-full rounded-lg bg-[#087f5b] font-bold text-white">Send Enquiry</button></form>}<button className="mt-3 h-12 w-full rounded-lg border border-[#087f5b] font-bold text-[#087f5b]">Schedule a Visit</button></aside>
    </div></div>
  </main>
}

export default function PropertyPage() {
  return (
    <Suspense fallback={<main className="grid min-h-screen place-items-center">Loading property...</main>}>
      <PropertyDetails />
    </Suspense>
  );
}
