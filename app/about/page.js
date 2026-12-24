import Link from "next/link";

export const metadata = { title: "About | Dwarkesh Enterprise" };

const questions = [
  ["How do I order?", "Send the enquiry form, WhatsApp us or call. We reply about price and availability."],
  ["I don't know the part number.", "Send us a clear photo and the sizes on WhatsApp."],
  ["What do you supply?", "Bearings, linear motion and power transmission parts, maintenance products, fasteners, pipes and oil seals."],
];

export default function About() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 md:py-20">
      <h1 className="text-4xl font-light text-navy md:text-6xl">About Dwarkesh Enterprise</h1>
      <p className="mt-6 text-lg text-slate-600">
        At Dwarkesh Enterprise, we believe good business is built on trust. We supply bearings, motion and power transmission parts, fasteners, pipes and oil seals for your work. Whether you need one part or a larger quantity, we listen carefully, guide you sincerely and keep our dealings clear and fair. For us, every order is the start of a lasting relationship. Tell us what you need, and we will be happy to help.
      </p>
      <h2 className="mt-12 text-2xl font-extrabold text-navy">Common questions</h2>
      <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
        {questions.map(([q, a]) => (
          <details key={q} className="py-4">
            <summary className="cursor-pointer font-bold text-navy">{q}</summary>
            <p className="mt-2 text-slate-600">{a}</p>
          </details>
        ))}
      </div>
      <Link href="/enquiry" className="mt-10 inline-block rounded-full bg-navy px-8 py-4 font-bold text-white">
        Send enquiry
      </Link>
    </main>
  );
}
