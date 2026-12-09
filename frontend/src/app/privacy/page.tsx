import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#f3efe6] px-5 py-20">
      <div className="mx-auto max-w-3xl bg-white p-8 md:p-12">
        <Link href="/" className="text-xs font-bold uppercase tracking-[.18em] text-[#9d8954]">← EstateHub Elite</Link>
        <h1 className="mt-8 font-serif text-5xl">Privacy Policy</h1>
        <p className="mt-6 leading-8 text-slate-600">EstateHub Elite respects your privacy. Account, enquiry and property information is used only to provide marketplace services, respond to requests and improve the platform. Configure production data retention and consent rules before launch.</p>
      </div>
    </main>
  );
}
