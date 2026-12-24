import { photo } from "../photos";
import Link from "next/link";
import { items } from "../catalogue";

export const metadata = { title: "Products | Dwarkesh Enterprise" };

export default function Products() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12 md:py-20">
      <h1 className="text-4xl font-light text-navy md:text-6xl">Our products</h1>
      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {items.map(([slug, name, , image]) => (
          <li key={slug}>
            <Link href={`/products/${slug}`} className="block h-full overflow-hidden rounded-2xl border border-slate-200 font-bold text-navy">
              <img src={photo(slug)} alt={name} loading="lazy" className="aspect-square w-full bg-white object-contain" />
              <span className="block p-4">{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}