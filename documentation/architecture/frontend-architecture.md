# Frontend Architecture

```mermaid
flowchart TB
  Root[frontend/src/app/layout.tsx<br/>Metadata · global CSS · fonts]
  Root --> Home[page.tsx<br/>Luxury homepage]
  Root --> Search[search/page.tsx<br/>Search results and filters]
  Root --> Property[property/[slug]/page.tsx<br/>Property details and enquiry]
  Root --> Login[login/page.tsx]
  Root --> Register[register/page.tsx]
  Root --> Post[post-property/page.tsx]
  Root --> Dashboard[dashboard/page.tsx]
  Root --> Legal[privacy/page.tsx · terms/page.tsx]
  Home --> API[fetch to NEXT_PUBLIC_API_URL]
  Search --> API
  Property --> API
  Login --> API
  Register --> API
  Post --> API
  API --> Express[Express JSON API]
  Login --> LocalStorage[Browser localStorage<br/>access token + user display data]
  Register --> LocalStorage
  Post --> LocalStorage
  Dashboard --> LocalStorage
```

The frontend uses the Next.js App Router, React client components, Tailwind CSS and Lucide icons. There is no established shared component library or API client module in the current tree. Framer Motion, TanStack Query, React Hook Form and Zod appear in dependencies but are not used in the listed route pages. Wishlist, comparison, schedule visit and several footer/navigation affordances are not connected to complete workflows.
