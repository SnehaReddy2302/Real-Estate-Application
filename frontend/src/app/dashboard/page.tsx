"use client";
import { useEffect,useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Building2, Heart, LayoutDashboard, ListChecks, MessageSquare, User } from "lucide-react";

const subscribeToUser = (callback:()=>void) => {
 window.addEventListener("storage",callback);
 return () => window.removeEventListener("storage",callback);
};

const getStoredUser = () => localStorage.getItem("estatezen_user");
const getServerUser = () => null;

export default function Dashboard(){
 const router=useRouter();
 const userData=useSyncExternalStore(subscribeToUser,getStoredUser,getServerUser);
 const user=userData?JSON.parse(userData) as {name:string;role:string}:null;
 useEffect(()=>{if(!userData)router.replace("/login")},[router,userData]);
 if(!userData)return <main className="grid min-h-screen place-items-center">Loading account...</main>;
 return <main className="min-h-screen bg-[#f4f7fa]"><header className="bg-white nav-shadow"><div className="container flex h-20 items-center justify-between"><Link href="/" className="flex items-center gap-2"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#087f5b] text-white"><Building2/></span><span className="text-xl font-bold">EstateZen</span></Link><div className="grid h-10 w-10 place-items-center rounded-full bg-[#102a43] font-bold text-white">{user?.name?.[0]??"U"}</div></div></header><div className="container py-8 grid gap-6 lg:grid-cols-[220px_1fr]"><aside className="h-fit rounded-xl bg-white p-4 card-shadow"><nav className="space-y-1"><button className="flex h-11 w-full items-center gap-3 rounded-lg bg-emerald-50 px-3 font-bold text-[#087f5b]"><LayoutDashboard size={18}/>Overview</button><button className="flex h-11 w-full items-center gap-3 rounded-lg px-3 font-semibold"><ListChecks size={18}/>Listings</button><button className="flex h-11 w-full items-center gap-3 rounded-lg px-3 font-semibold"><Heart size={18}/>Saved</button><button className="flex h-11 w-full items-center gap-3 rounded-lg px-3 font-semibold"><MessageSquare size={18}/>Enquiries</button><button className="flex h-11 w-full items-center gap-3 rounded-lg px-3 font-semibold"><User size={18}/>Profile</button></nav></aside><section><h1 className="text-3xl font-bold">Good day, {user?.name??"there"}</h1><p className="mt-2 text-slate-500">Here is an overview of your EstateZen account.</p><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["Listings","0"],["Active enquiries","0"],["Scheduled visits","0"],["Property views","0"]].map(([title,value])=><div key={title} className="rounded-xl border bg-white p-5 card-shadow"><p className="text-sm text-slate-500">{title}</p><p className="mt-2 text-3xl font-bold">{value}</p></div>)}</div><div className="mt-6 rounded-xl border bg-white p-6 card-shadow"><h2 className="font-bold">Recent activity</h2><p className="mt-4 rounded-lg bg-slate-50 p-5 text-sm text-slate-500">No recent activity yet.</p></div></section></div></main>
}
