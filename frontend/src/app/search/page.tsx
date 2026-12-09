"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Building2, Heart, MapPin, SlidersHorizontal } from "lucide-react";

type Property = { id:string;slug:string;title:string;category:string;transactionType:string;price:number;monthlyRent?:number;locality:string;city:string;bhk?:number;bathrooms?:number;carpetArea?:number;verified:boolean;images:string[] };

function SearchResults() {
  const params=useSearchParams();
  const [items,setItems]=useState<Property[]>([]);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{
    const query=new URLSearchParams();
    ["city","locality","transactionType","category","bhk","minPrice","maxPrice"].forEach(k=>{const v=params.get(k);if(v)query.set(k,v)});
    fetch(`${process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000"}/api/properties?${query}`)
      .then(r=>r.json()).then(d=>setItems(d.data?.items??[])).finally(()=>setLoading(false));
  },[params]);

  const price=(p:Property)=>p.transactionType==="RENT"?`₹${((p.monthlyRent??0)/1000).toFixed(0)}K/month`:p.price>=10000000?`₹${(p.price/10000000).toFixed(2)} Cr`:`₹${(p.price/100000).toFixed(1)} L`;

  return <main className="min-h-screen bg-[#f7f9fb]">
    <header className="bg-[#171815] text-white nav-shadow"><div className="container flex h-20 items-center justify-between"><Link href="/" className="flex items-center gap-2"><span className="grid h-10 w-10 place-items-center border border-[#b8a16a] text-[#d6c79d]"><Building2/></span><span className="text-lg font-bold tracking-[.12em]">ESTATEHUB ELITE</span></Link><Link href="/post-property" className="rounded-sm bg-[#b8a16a] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white">Post Property</Link></div></header>
    <div className="container py-8">
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-xl border bg-white p-5"><div className="flex items-center gap-2 font-bold"><SlidersHorizontal size={18}/> Filters</div>
          <form className="mt-5 space-y-4">
            <label className="block text-sm font-semibold">City<input name="city" defaultValue={params.get("city")??""} className="mt-2 h-11 w-full rounded-lg border px-3"/></label>
            <label className="block text-sm font-semibold">Transaction<select name="transactionType" defaultValue={params.get("transactionType")??""} className="mt-2 h-11 w-full rounded-lg border px-3"><option value="">All</option><option value="SALE">Buy</option><option value="RENT">Rent</option></select></label>
            <label className="block text-sm font-semibold">BHK<select name="bhk" className="mt-2 h-11 w-full rounded-lg border px-3"><option value="">Any</option><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
            <button className="h-11 w-full rounded-lg bg-[#087f5b] text-sm font-bold text-white">Apply Filters</button>
          </form>
        </aside>
        <section>
          <div className="mb-5 flex items-center justify-between"><h1 className="text-2xl font-bold">{loading?"Finding properties...":`${items.length} properties found`}</h1></div>
          <div className="grid gap-5 md:grid-cols-2">
            {items.map(p=><article key={p.id} className="property-card overflow-hidden rounded-xl border bg-white"><Link href={`/property/${p.slug}`}><img src={p.images[0]} alt={p.title} className="h-52 w-full object-cover"/></Link><div className="p-5"><div className="flex justify-between"><p className="font-bold text-[#087f5b]">{price(p)}</p><button aria-label="Save"><Heart size={19}/></button></div><Link href={`/property/${p.slug}`}><h2 className="mt-2 font-bold">{p.title}</h2></Link><p className="mt-2 flex gap-1 text-sm text-slate-500"><MapPin size={15}/>{p.locality}, {p.city}</p><p className="mt-4 border-t pt-4 text-sm text-slate-600">{p.bhk?p.bhk+" BHK · ":""}{p.bathrooms} Baths · {p.carpetArea} sq.ft</p></div></article>)}
          </div>
          {!loading&&!items.length&&<div className="rounded-xl border bg-white p-12 text-center"><h2 className="text-xl font-bold">No properties found</h2><p className="mt-2 text-slate-500">Try broadening your location or filters.</p></div>}
        </section>
      </div>
    </div>
  </main>;
}

export default function SearchPage() {
  return (
    <Suspense fallback={<main className="grid min-h-screen place-items-center">Loading search...</main>}>
      <SearchResults />
    </Suspense>
  );
}
