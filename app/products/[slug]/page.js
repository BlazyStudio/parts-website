import { photo } from "../../photos";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { items } from "../../catalogue";

export function generateStaticParams() {
  return items.map(([slug]) => ({ slug }));
}

async function Detail({ params }) {
  const { slug } = await params;
  const item = items.find(([s]) => s === slug);
  if (!item) notFound();
  const [, name, group, image, about, send] = item;

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-20">
      <Link href="/products" className="text-navy">Back to products</Link>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <img src={photo(slug)} alt={name} loading="lazy" className="aspect-square w-full bg-white object-contain rounded-3xl" />
        <div>
          <h1 className="text-3xl font-extrabold text-navy md:text-5xl">{name}</h1>
          <p className="mt-4 text-lg text-slate-600">{about}</p>
          <h2 className="mt-8 font-bold text-navy">What to send us</h2>
          <p className="mt-2 text-slate-600">{send}</p>
          <Link href="/enquiry" className="mt-8 inline-block rounded-full bg-navy px-8 py-4 font-bold text-white">Send enquiry</Link>
        </div>
      </div>
      <h2 className="mt-16 text-2xl font-extrabold text-navy">More {group.toLowerCase()}</h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {items.filter((i) => i[2] === group && i[0] !== slug).map(([s, n]) => (
          <li key={s}><Link href={`/products/${s}`} className="inline-block rounded-full border border-slate-300 px-5 py-2">{n}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export default function Page({ params }) {
  return (
    <main>
      <Suspense fallback={<p className="p-6">Loading...</p>}>
        <Detail params={params} />
      </Suspense>
    </main>
  );
}
