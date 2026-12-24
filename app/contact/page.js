import { shop } from "../shop";

export default function Contact() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
      <div className="mx-auto max-w-md space-y-4">
        <a href="/" className="text-[#002255]">← Back to home</a>
        <h1 className="text-3xl font-bold">About {shop.name}</h1>
        <p>We supply bearings and mechanical parts to industries and workshops.</p>
        <h2 className="text-xl font-bold">Contact</h2>
        <p>Address: {shop.address}</p>
        <p>Timings: {shop.hours}</p>
        <a href={`tel:+${shop.phone}`} className="block rounded-lg bg-[#002255] p-3 text-center font-semibold text-white">
          Call Us
        </a>
      </div>
    </main>
  );
}