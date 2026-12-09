import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import { z } from "zod";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = process.env.DATABASE_URL ? new PrismaClient() : null;
if (!prisma) console.warn("DATABASE_URL is not configured; running with development in-memory data.");

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL?.split(",") ?? ["http://localhost:3000"], credentials: true }));
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

type PropertyRecord = {
  id: string;
  slug: string;
  title: string;
  category: string;
  transactionType: "SALE" | "RENT";
  price: number;
  monthlyRent?: number;
  address: string;
  locality: string;
  city: string;
  pinCode: string;
  bhk?: number;
  bathrooms?: number;
  carpetArea?: number;
  furnishing: "UNFURNISHED" | "SEMIFURNISHED" | "FURNISHED";
  parking: number;
  status: string;
  verified: boolean;
  featured: boolean;
  viewCount: number;
  description: string;
  amenities: string[];
  images: string[];
};

const properties: PropertyRecord[] = [
  { id:"prop-1", slug:"luxury-3bhk-apartment-dlf-phase-5-gurugram", title:"Luxury 3 BHK Apartment", category:"Apartment", transactionType:"SALE", price:18500000, address:"DLF Phase 5", locality:"DLF Phase 5", city:"Gurugram", pinCode:"122002", bhk:3, bathrooms:3, carpetArea:1450, furnishing:"FURNISHED", parking:2, status:"PUBLISHED", verified:true, featured:true, viewCount:1248, description:"Premium corner apartment with skyline views, a spacious layout and access to a residents' clubhouse.", amenities:["Swimming Pool","Gym","Parking","24x7 Security","Power Backup"], images:["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"] },
  { id:"prop-2", slug:"garden-villa-whitefield-bengaluru", title:"Garden Villa in Whitefield", category:"Villa", transactionType:"SALE", price:32000000, address:"Whitefield Main Road", locality:"Whitefield", city:"Bengaluru", pinCode:"560066", bhk:4, bathrooms:4, carpetArea:2800, furnishing:"SEMIFURNISHED", parking:3, status:"PUBLISHED", verified:true, featured:true, viewCount:986, description:"A private four-bedroom villa with landscaped garden, modular kitchen and premium finishes.", amenities:["Garden","Gym","Club House","Parking","Power Backup"], images:["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"] },
  { id:"prop-3", slug:"sea-facing-2bhk-apartment-prahlad-nagar-ahmedabad", title:"Sea-Facing 2 BHK Apartment", category:"Apartment", transactionType:"RENT", price:42000000, monthlyRent:38000, address:"Prahlad Nagar", locality:"Prahlad Nagar", city:"Ahmedabad", pinCode:"380015", bhk:2, bathrooms:2, carpetArea:1180, furnishing:"FURNISHED", parking:1, status:"PUBLISHED", verified:true, featured:false, viewCount:642, description:"Bright, fully furnished apartment in a secure gated community near major business hubs.", amenities:["Swimming Pool","Lift","Parking","Garden","Security"], images:["https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85"] },
  { id:"prop-4", slug:"premium-office-space-bandra-west-mumbai", title:"Premium Office in Bandra West", category:"Office Space", transactionType:"RENT", price:8500000, monthlyRent:165000, address:"Linking Road", locality:"Bandra West", city:"Mumbai", pinCode:"400050", bhk:0, bathrooms:3, carpetArea:2200, furnishing:"SEMIFURNISHED", parking:4, status:"PUBLISHED", verified:true, featured:true, viewCount:1531, description:"Ready-to-use commercial office with conference rooms, reception and excellent connectivity.", amenities:["Lift","Parking","Conference Room","Central AC","Security"], images:["https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"] },
  { id:"prop-5", slug:"ready-to-move-2bhk-koramangala-bengaluru", title:"Ready to Move 2 BHK", category:"Apartment", transactionType:"RENT", price:12000000, monthlyRent:32000, address:"5th Block", locality:"Koramangala", city:"Bengaluru", pinCode:"560095", bhk:2, bathrooms:2, carpetArea:1050, furnishing:"SEMIFURNISHED", parking:1, status:"PUBLISHED", verified:false, featured:false, viewCount:517, description:"Modern apartment near restaurants and tech parks, ideal for professionals.", amenities:["Gym","Lift","Parking","CCTV","Power Backup"], images:["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"] },
  { id:"prop-6", slug:"independent-house-jubilee-hills-hyderabad", title:"Independent House in Jubilee Hills", category:"Independent House", transactionType:"SALE", price:45000000, address:"Road No. 36", locality:"Jubilee Hills", city:"Hyderabad", pinCode:"500033", bhk:4, bathrooms:5, carpetArea:3600, furnishing:"UNFURNISHED", parking:3, status:"PUBLISHED", verified:true, featured:true, viewCount:2104, description:"Independent luxury residence in one of Hyderabad's most sought-after neighbourhoods.", amenities:["Garden","Terrace","Parking","Security","Solar Water"], images:["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"] }
];

const users = new Map<string, { id:string; name:string; email:string; phone?:string; passwordHash:string; role:string }>();
const enquiries: any[] = [];
const visits: any[] = [];

const accessSecret = process.env.JWT_ACCESS_SECRET ?? "development-access-secret-change-me";
const refreshSecret = process.env.JWT_REFRESH_SECRET ?? "development-refresh-secret-change-me";

function signUserToken(user: { id:string; role:string }) {
  return jwt.sign({ sub:user.id, role:user.role }, accessSecret, { expiresIn:"15m" });
}

function requireAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ success:false, error:"Authentication required" });
  try {
    const payload = jwt.verify(header.slice(7), accessSecret) as jwt.JwtPayload;
    (req as any).user = payload;
    next();
  } catch {
    res.status(401).json({ success:false, error:"Invalid or expired token" });
  }
}

function requireRole(...roles:string[]) {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const role = (req as any).user?.role;
    if (!role || !roles.includes(role)) return res.status(403).json({ success:false, error:"Insufficient permissions" });
    next();
  };
}

app.get("/api/health", (_req, res) => res.json({
  success:true,
  data:{ status:"ok", database: prisma ? "configured" : "development-in-memory" }
}));

app.post("/api/auth/register", async (req, res) => {
  const schema = z.object({ name:z.string().min(2), email:z.string().email(), phone:z.string().optional(), password:z.string().min(8), role:z.enum(["BUYER","OWNER","AGENT"]).default("BUYER") });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success:false, error:parsed.error.issues[0].message });
  const existing = [...users.values()].find(u => u.email === parsed.data.email);
  if (existing) return res.status(409).json({ success:false, error:"Email already registered" });
  const id = crypto.randomUUID();
  const user = { id, name:parsed.data.name, email:parsed.data.email, phone:parsed.data.phone, passwordHash:await bcrypt.hash(parsed.data.password, 12), role:parsed.data.role };
  users.set(id, user);
  res.status(201).json({ success:true, data:{ user:{ id:user.id,name:user.name,email:user.email,role:user.role }, accessToken:signUserToken(user), refreshToken:jwt.sign({ sub:id },refreshSecret,{expiresIn:"7d"}) } });
});

app.post("/api/auth/login", async (req, res) => {
  const schema = z.object({ email:z.string().email(), password:z.string().min(1) });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success:false, error:"Invalid credentials" });
  const user = [...users.values()].find(u => u.email === parsed.data.email);
  if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) return res.status(401).json({ success:false, error:"Invalid email or password" });
  res.json({ success:true, data:{ user:{ id:user.id,name:user.name,email:user.email,role:user.role }, accessToken:signUserToken(user), refreshToken:jwt.sign({ sub:user.id },refreshSecret,{expiresIn:"7d"}) } });
});

app.post("/api/auth/refresh", (req, res) => {
  try {
    const payload = jwt.verify(req.body.refreshToken, refreshSecret) as jwt.JwtPayload;
    const user = users.get(payload.sub as string);
    if (!user) throw new Error("User missing");
    res.json({ success:true, data:{ accessToken:signUserToken(user), refreshToken:jwt.sign({ sub:user.id },refreshSecret,{expiresIn:"7d"}) } });
  } catch {
    res.status(401).json({ success:false, error:"Invalid refresh token" });
  }
});

app.get("/api/properties", async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));
  let items = [...properties].filter(p => p.status === "PUBLISHED");
  if (req.query.city) items = items.filter(p => p.city.toLowerCase().includes(String(req.query.city).toLowerCase()));
  if (req.query.locality) items = items.filter(p => p.locality.toLowerCase().includes(String(req.query.locality).toLowerCase()));
  if (req.query.transactionType) items = items.filter(p => p.transactionType === String(req.query.transactionType).toUpperCase());
  if (req.query.category) items = items.filter(p => p.category.toLowerCase() === String(req.query.category).toLowerCase());
  if (req.query.bhk) items = items.filter(p => p.bhk === Number(req.query.bhk));
  if (req.query.minPrice) items = items.filter(p => (p.monthlyRent ?? p.price) >= Number(req.query.minPrice));
  if (req.query.maxPrice) items = items.filter(p => (p.monthlyRent ?? p.price) <= Number(req.query.maxPrice));
  const start = (page - 1) * limit;
  res.json({ success:true, data:{ items:items.slice(start,start+limit), pagination:{ page,limit,total:items.length,totalPages:Math.ceil(items.length/limit) } } });
});

app.get("/api/search/suggestions", (req, res) => {
  const q = String(req.query.q ?? "").toLowerCase();
  const suggestions = [...new Set(properties.flatMap(p => [p.city,p.locality]).filter(v => v.toLowerCase().includes(q)))];
  res.json({ success:true, data:suggestions.slice(0,8) });
});

app.get("/api/properties/:id", (req, res) => {
  const property = properties.find(p => p.id === req.params.id || p.slug === req.params.id);
  if (!property) return res.status(404).json({ success:false, error:"Property not found" });
  property.viewCount += 1;
  res.json({ success:true, data:property });
});

app.post("/api/properties", requireAuth, requireRole("OWNER","AGENT","ADMIN"), (req, res) => {
  const schema = z.object({ title:z.string().min(5), category:z.string(), transactionType:z.enum(["SALE","RENT"]), price:z.number().positive(), address:z.string(), city:z.string(), locality:z.string(), pinCode:z.string(), bhk:z.number().optional(), description:z.string().min(20), images:z.array(z.string()).optional() });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success:false, error:parsed.error.issues[0].message });
  const data = parsed.data;
  const id = crypto.randomUUID();
  const property: PropertyRecord = { id, slug:`${data.title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")}-${id.slice(0,6)}`, title:data.title, category:data.category, transactionType:data.transactionType, price:data.price, address:data.address, locality:data.locality, city:data.city, pinCode:data.pinCode, bhk:data.bhk, furnishing:"UNFURNISHED", parking:0, status:"PENDING_APPROVAL", verified:false, featured:false, viewCount:0, description:data.description, amenities:[], images:data.images ?? [] };
  properties.unshift(property);
  res.status(201).json({ success:true, data:property });
});

app.put("/api/properties/:id", requireAuth, (req, res) => {
  const property = properties.find(p => p.id === req.params.id);
  if (!property) return res.status(404).json({ success:false, error:"Property not found" });
  Object.assign(property, req.body);
  res.json({ success:true, data:property });
});

app.delete("/api/properties/:id", requireAuth, (req, res) => {
  const index = properties.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ success:false, error:"Property not found" });
  properties.splice(index,1);
  res.json({ success:true, data:{ deleted:true } });
});

app.post("/api/enquiries", (req, res) => {
  const schema = z.object({ propertyId:z.string(), name:z.string().min(2), phone:z.string().min(10), message:z.string().min(5) });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success:false, error:parsed.error.issues[0].message });
  const enquiry = { id:crypto.randomUUID(), ...parsed.data, status:"NEW", createdAt:new Date().toISOString() };
  enquiries.push(enquiry);
  res.status(201).json({ success:true, data:enquiry });
});

app.get("/api/enquiries", requireAuth, (_req, res) => res.json({ success:true, data:enquiries }));

app.patch("/api/enquiries/:id/status", requireAuth, requireRole("OWNER","AGENT","ADMIN"), (req, res) => {
  const enquiry = enquiries.find(e => e.id === req.params.id);
  if (!enquiry) return res.status(404).json({ success:false, error:"Enquiry not found" });
  enquiry.status = req.body.status;
  res.json({ success:true, data:enquiry });
});

app.post("/api/visits", (req, res) => {
  const schema = z.object({ propertyId:z.string(), name:z.string().min(2), phone:z.string().min(10), date:z.string(), timeSlot:z.string() });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ success:false, error:parsed.error.issues[0].message });
  const visit = { id:crypto.randomUUID(), ...parsed.data, status:"REQUESTED", createdAt:new Date().toISOString() };
  visits.push(visit);
  res.status(201).json({ success:true, data:visit });
});

app.get("/api/visits", requireAuth, (_req, res) => res.json({ success:true, data:visits }));

app.patch("/api/visits/:id", requireAuth, (req, res) => {
  const visit = visits.find(v => v.id === req.params.id);
  if (!visit) return res.status(404).json({ success:false, error:"Visit not found" });
  Object.assign(visit, req.body);
  res.json({ success:true, data:visit });
});

app.post("/api/payments/create-order", requireAuth, (req, res) => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return res.status(503).json({ success:false, error:"Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to enable live payments." });
  }
  res.status(501).json({ success:false, error:"Razorpay order creation requires provider SDK initialization and is not enabled in development." });
});

app.post("/api/payments/verify", requireAuth, (req, res) => {
  res.status(501).json({ success:false, error:"Payment verification is only enabled after Razorpay credentials are configured." });
});

app.post("/api/payments/webhook", express.raw({ type:"application/json" }), (req, res) => {
  res.status(501).json({ success:false, error:"Configure RAZORPAY_WEBHOOK_SECRET before accepting webhooks." });
});

app.get("/api/admin/dashboard", requireAuth, requireRole("ADMIN"), (_req, res) => res.json({ success:true, data:{ users:users.size, properties:properties.length, activeListings:properties.filter(p=>p.status==="PUBLISHED").length, enquiries:enquiries.length, visits:visits.length } }));

app.use((_req,res) => res.status(404).json({ success:false, error:"API route not found" }));

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => console.log(`Estate API listening on http://localhost:${port}`));
