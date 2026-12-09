import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f3efe6] px-5 py-20">
      <div className="mx-auto max-w-3xl bg-white p-8 md:p-12">
        <Link href="/" className="text-xs font-bold uppercase tracking-[.18em] text-[#9d8954]">← EstateHub Elite</Link>
        <h1 className="mt-8 font-serif text-5xl">Terms of Use</h1>
        <p className="mt-6 leading-8 text-slate-600">EstateHub Elite provides property discovery and enquiry services. Listing information should be verified with the owner or authorised agent before making a purchase or rental decision. Production legal terms must be reviewed before public launch.</p>
      </div>
    </main>
  );
}
