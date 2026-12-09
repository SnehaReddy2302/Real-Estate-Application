"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Bath, BedDouble, ChevronLeft, ChevronRight, Heart, MapPin, Menu, Search, ShieldCheck, Square, X } from "lucide-react";

type Property = {
  id:string; slug:string; title:string; locality:string; city:string; bhk?:number;
  bathrooms?:number; carpetArea?:number; price:number; monthlyRent?:number;
  transactionType:"SALE"|"RENT"; verified:boolean; images:string[];
};

const projectGallery = [
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=88",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=88",
];

const categories = [
  ["Luxury Apartments","https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85","Apartment"],
  ["Independent Villas","https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85","Villa"],
  ["Residential Plots","https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85","Plot"],
  ["Premium Penthouses","https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85","Penthouse"],
  ["Commercial Spaces","https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85","Office Space"],
  ["PG & Co-living","https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85","PG"],
];

const locations = [
  ["Bengaluru","https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=82"],
  ["Hyderabad","https://images.unsplash.com/photo-1572431447238-425af66a273b?auto=format&fit=crop&w=800&q=82"],
  ["Mumbai","https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=800&q=82"],
  ["Pune","https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=82"],
  ["Delhi NCR","https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=82"],
  ["Ahmedabad","https://images.unsplash.com/photo-1598091927241-0ebcb5ba0e43?auto=format&fit=crop&w=800&q=82"],
];

function formatPrice(property:Property) {
  return property.transactionType === "RENT"
    ? `₹${Math.round((property.monthlyRent ?? 0)/1000)}K / month`
    : property.price >= 10000000
      ? `₹${(property.price/10000000).toFixed(2)} Cr`
      : `₹${(property.price/100000).toFixed(1)} L`;
}

export default function Home() {
  const [properties,setProperties] = useState<Property[]>([]);
  const [tab,setTab] = useState("BUY");
  const [city,setCity] = useState("");
  const [menu,setMenu] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  const [galleryIndex,setGalleryIndex] = useState(0);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/api/properties?limit=6`)
      .then(r => r.json()).then(data => setProperties(data.data?.items ?? [])).catch(() => setProperties([]));
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll",onScroll);
    const timer = window.setInterval(()=>setGalleryIndex(i=>(i+1)%projectGallery.length),6500);
    return () => { window.removeEventListener("scroll",onScroll); window.clearInterval(timer); };
  },[]);

  const searchUrl = `/search?${tab === "RENT" ? "transactionType=RENT" : "transactionType=SALE"}&city=${encodeURIComponent(city)}`;

  return (
    <main className="elite-page">
      <header className={`elite-nav ${scrolled?"is-scrolled":""}`}>
        <div className="elite-nav-inner">
          <Link href="/" className="elite-logo" aria-label="EstateHub Elite home">
            <span className="logo-mark"><span>EH</span></span>
            <span className="logo-copy"><strong>ESTATEHUB</strong><small>ELITE</small></span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link href="/">Home</Link><Link href="/search?transactionType=SALE">Buy</Link><Link href="/search?transactionType=RENT">Rent</Link>
            <Link href="/search?category=PG">PG / Co-living</Link><Link href="/search?category=Office+Space">Commercial</Link>
            <Link href="#projects">New Projects</Link><Link href="/search">Agents</Link>
          </nav>
          <div className="nav-actions">
            <Link href="/login" className="nav-login">Login</Link>
            <Link href="/post-property" className="nav-post">Post Property <ArrowRight size={15}/></Link>
          </div>
          <button className="menu-button" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
        </div>
        {menu&&<nav className="mobile-nav"><Link href="/">Home</Link><Link href="/search?transactionType=SALE">Buy</Link><Link href="/search?transactionType=RENT">Rent</Link><Link href="#projects">New Projects</Link><Link href="/login">Login</Link><Link href="/post-property">Post Property</Link></nav>}
      </header>

      <section className="elite-hero">
        <div className="hero-image" style={{backgroundImage:`url(${projectGallery[0]})`}} />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow"><span /> Curated addresses for exceptional lives</p>
          <h1>Discover Spaces<br/><em>That Define Your Lifestyle.</em></h1>
          <p className="hero-subtitle">Exceptional properties. Extraordinary possibilities. Find your perfect address.</p>
          <div className="elite-search">
            <div className="search-tabs">
              {["BUY","RENT","PG","COMMERCIAL","NEW PROJECTS"].map(t=><button key={t} onClick={()=>setTab(t)} className={tab===t?"active":""}>{t}</button>)}
            </div>
            <div className="search-fields">
              <label><span>City</span><input value={city} onChange={e=>setCity(e.target.value)} placeholder="Where do you want to live?" /></label>
              <label><span>Property type</span><select><option>All properties</option><option>Apartment</option><option>Villa</option><option>Plot</option><option>Commercial</option></select></label>
              <label><span>Budget</span><select><option>Any budget</option><option>Under ₹50 lakh</option><option>₹50 lakh – ₹1 crore</option><option>Above ₹1 crore</option></select></label>
              <Link href={searchUrl} className="search-submit"><Search size={18}/> Explore Properties</Link>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#collections"><span>Explore</span><ArrowDown size={16}/></a>
      </section>

      <section id="collections" className="collection-section">
        <div className="elite-container">
          <div className="section-heading">
            <div><p className="section-kicker">Curated Collection</p><h2>Exceptional homes,<br/><em>selected for you.</em></h2></div>
            <Link href="/search" className="text-link">View all properties <ArrowRight size={16}/></Link>
          </div>
          <div className="property-track">
            {properties.slice(0,4).map(property=>(
              <article className="luxury-property" key={property.id}>
                <Link href={`/property/${property.slug}`} className="property-image">
                  <img src={property.images[0]} alt={property.title}/>
                  {property.verified&&<span className="verified"><ShieldCheck size={14}/> Verified</span>}
                  <button className="wishlist" aria-label="Save property"><Heart size={17}/></button>
                </Link>
                <div className="property-copy">
                  <p className="property-location"><MapPin size={14}/>{property.locality}, {property.city}</p>
                  <h3><Link href={`/property/${property.slug}`}>{property.title}</Link></h3>
                  <div className="property-meta">
                    {property.bhk&&<span><BedDouble size={15}/>{property.bhk} BHK</span>}
                    {property.bathrooms&&<span><Bath size={15}/>{property.bathrooms} Baths</span>}
                    {property.carpetArea&&<span><Square size={15}/>{property.carpetArea} sq.ft</span>}
                  </div>
                  <div className="property-footer"><strong>{formatPrice(property)}</strong><Link href={`/property/${property.slug}`}>View details <ArrowRight size={14}/></Link></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="project-feature">
        <div className="project-stage">
          {projectGallery.map((image,index)=><img key={image} src={image} alt="" className={galleryIndex===index?"active":""}/>)}
          <div className="project-stage-shade" />
          <div className="project-controls">
            <button onClick={()=>setGalleryIndex(index=>(index-1+projectGallery.length)%projectGallery.length)} aria-label="Previous project image"><ChevronLeft/></button>
            <span>{String(galleryIndex+1).padStart(2,"0")} / {String(projectGallery.length).padStart(2,"0")}</span>
            <button onClick={()=>setGalleryIndex(index=>(index+1)%projectGallery.length)} aria-label="Next project image"><ChevronRight/></button>
          </div>
        </div>
        <div className="project-panel">
          <p className="section-kicker">Signature Project</p>
          <h2>AURELIA<br/><em>Residences</em></h2>
          <p className="developer">By EstateHub Developers · Bengaluru</p>
          <p className="project-description">A considered collection of residences shaped around light, landscape and effortless modern living.</p>
          <div className="project-stats"><div><strong>₹2.85 Cr</strong><span>Starting price</span></div><div><strong>3 & 4 BHK</strong><span>Configurations</span></div><div><strong>2028</strong><span>Possession</span></div></div>
          <div className="project-actions"><Link href="/property/garden-villa-whitefield-bengaluru" className="gold-button">Explore residence</Link><button className="outline-button" onClick={()=>window.print()}>Download brochure</button></div>
        </div>
      </section>

      <section className="category-section">
        <div className="elite-container">
          <div className="section-heading compact"><div><p className="section-kicker">Explore by Category</p><h2>Find the space<br/><em>that suits you.</em></h2></div></div>
          <div className="category-grid">
            {categories.map(([title,image,category])=><Link href={`/search?category=${encodeURIComponent(category)}`} className="category-card" key={title}><img src={image} alt={title}/><div/><h3>{title}</h3><span><ArrowRight size={16}/></span></Link>)}
          </div>
        </div>
      </section>

      <section className="amenity-section">
        <div className="elite-container amenity-layout">
          <div><p className="section-kicker">Life, elevated</p><h2>A world of thoughtful<br/><em>experiences.</em></h2><p className="amenity-intro">Every detail is designed to bring nature, wellness and community into your everyday life.</p></div>
          <div className="amenity-list">
            {["Infinity Swimming Pool","Private Clubhouse","Wellness & Yoga Studio","Landscaped Gardens","Children’s Play Zone","Sports & Fitness","Co-working Lounge","EV Charging"].map((item,index)=><div key={item}><span>{String(index+1).padStart(2,"0")}</span><strong>{item}</strong></div>)}
          </div>
        </div>
      </section>

      <section className="location-section">
        <div className="elite-container">
          <div className="section-heading compact"><div><p className="section-kicker">Popular destinations</p><h2>Live where opportunity<br/><em>meets inspiration.</em></h2></div></div>
          <div className="location-grid">
            {locations.map(([cityName,image])=><Link href={`/search?city=${encodeURIComponent(cityName)}`} className="location-card" key={cityName}><img src={image} alt={cityName}/><div/><span>{cityName}</span><ArrowRight size={18}/></Link>)}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div><p className="section-kicker">Begin your search</p><h2>Your Next Chapter Starts<br/>With the <em>Right Address.</em></h2></div>
        <div className="cta-actions"><Link href="/search" className="gold-button">Explore properties</Link><Link href="/post-property" className="light-button">List your property</Link><a href="mailto:hello@estatehub.example" className="text-button">Contact our team <ArrowRight size={16}/></a></div>
      </section>

      <footer className="elite-footer">
        <div className="elite-container footer-grid">
          <div><Link href="/" className="elite-logo footer-logo"><span className="logo-mark"><span>EH</span></span><span className="logo-copy"><strong>ESTATEHUB</strong><small>ELITE</small></span></Link><p>Exceptional properties, thoughtfully curated across India.</p></div>
          <div><strong>Discover</strong><Link href="/search?transactionType=SALE">Buy</Link><Link href="/search?transactionType=RENT">Rent</Link><Link href="/search?category=Office+Space">Commercial</Link><Link href="#projects">New Projects</Link></div>
          <div><strong>Company</strong><Link href="/dashboard">Dashboard</Link><Link href="/post-property">List Property</Link><Link href="/login">Login</Link><Link href="/register">Create account</Link></div>
          <div><strong>Contact</strong><a href="mailto:hello@estatehub.example">hello@estatehub.example</a><a href="tel:+918000000000">+91 80000 00000</a><span>Mon–Sat, 9:00–18:00</span></div>
        </div>
        <div className="elite-container footer-bottom"><span>© 2026 EstateHub Elite</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
      </footer>
    </main>
  );
}
