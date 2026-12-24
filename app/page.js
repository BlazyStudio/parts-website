import { Suspense, cache } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { shop } from "./shop";
import { supabase } from "./supabase";

const getProducts = cache(async () => {
  await connection();
  return supabase.from("products").select("*").order("id");
});

// Photos in public/products. A product without a line here shows an icon.
const photos = {
  bearing: "/products/bearing.webp",
  pipe: "/products/pipes.png",
};

function photoFor(name) {
  const key = Object.keys(photos).find((k) => name.toLowerCase().includes(k));
  return photos[key];
}

const steps = [
  ["Tell us the part", "Share the part name or number and the quantity you need."],
  ["Get our reply", "We get back to you about price and availability."],
  ["Confirm your order", "Happy with it? Confirm and we take it forward."],
];

const reasons = [
  ["One source", "Bearings, fasteners, pipes and oil seals from a single supplier."],
  ["Known brands", "Choose from established names in each product range."],
  ["Your way to enquire", "Use the form, send a WhatsApp message or simply call."],
];

function Icon({ name }) {
  const n = name.toLowerCase();
  let shape = <path d="M4 7l8-4 8 4v10l-8 4-8-4V7zm0 0l8 4 8-4m-8 4v10" />;
  if (n.includes("bearing")) {
    shape = (
      <>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
      </>
    );
  } else if (n.includes("fastener")) {
    shape = (
      <>
        <path d="M12 2l8.700 5v10L12 22l-8.700-5V7L12 2z" />
        <circle cx="12" cy="12" r="4" />
      </>
    );
  } else if (n.includes("pipe")) {
    shape = <path d="M3 4v7h7a3 3 0 013 3v7h7v-7A10 10 0 0010 4H3z" />;
  } else if (n.includes("seal")) {
    shape = (
      <>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="4" />
      </>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" className="h-20 w-20" aria-hidden="true">
      {shape}
    </svg>
  );
}

const brandList = (brands) =>
  String(brands ?? "").split(",").map((b) => b.trim()).filter(Boolean);

async function Products() {
  const { data, error } = await getProducts();
  if (error) {
    return <p className="text-slate-600">Products could not load. Please call or WhatsApp us.</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {data.map((p) => (
        <Link
          key={p.id}
          href="/enquiry"
          className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-navy hover:shadow-xl"
        >
          {photoFor(p.name) ? (
            <img
              src={photoFor(p.name)}
              alt={p.name}
              loading="lazy"
              className={`h-44 w-full rounded-xl ${/bearing|seal/i.test(p.name) ? "bg-white object-contain" : "object-cover"}`}
            />
          ) : (
            <span className="flex h-44 w-full items-center justify-center rounded-xl bg-navy text-white">
              <Icon name={p.name} />
            </span>
          )}
          <h3 className="mt-5 text-lg font-extrabold text-navy">{p.name}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {brandList(p.brands).map((b) => (
              <span key={b} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {b}
              </span>
            ))}
          </div>
          <span className="mt-auto pt-6 text-sm font-bold text-navy">
            Enquire now &rarr;
          </span>
        </Link>
      ))}
    </div>
  );
}

async function Brands() {
  const { data, error } = await getProducts();
  if (error) return null;
  const all = [...new Set(data.flatMap((p) => brandList(p.brands)))];

  return (
    <section className="border-b border-slate-200 bg-white px-6 py-8">
      <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500">
        Brands we supply
      </p>
      <ul className="mx-auto mt-4 grid max-w-4xl grid-cols-4 gap-x-2 gap-y-3 text-center text-sm font-extrabold text-navy md:flex md:flex-wrap md:justify-center md:gap-x-8 md:text-lg">
        {all.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </section>
  );
}

function Heading({ label, title }) {
  return (
    <div className="mb-8">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{label}</p>
      <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy md:text-4xl">{title}</h2>
      <div className="mt-3 h-1 w-12 bg-gold" />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-navy px-6 py-16 text-white md:py-28">
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[28px] border-white/5 md:right-10 md:top-10 md:h-96 md:w-96" />
        <div aria-hidden="true" className="absolute -right-6 -top-6 h-36 w-36 rounded-full border-[14px] border-white/5 md:right-36 md:top-36 md:h-44 md:w-44" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-sm font-bold text-gold">{shop.name}</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Industrial parts, made easy to order.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            Bearings, fasteners, pipes and oil seals. Tell us what you need.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/enquiry" className="rounded-full bg-white px-8 py-4 text-center font-bold text-navy">
              Send Enquiry
            </Link>
            <a href="#products" className="rounded-full border border-white/40 px-8 py-4 text-center font-bold">
              View Products
            </a>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <Brands />
      </Suspense>

      <section id="products" className="bg-slate-50 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Heading label="Our range" title="Products" />
          <Suspense fallback={<p>Loading products...</p>}>
            <Products />
          </Suspense>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Heading label="Simple process" title="How to order" />
          <ol className="grid gap-8 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-extrabold text-navy">{title}</h3>
                  <p className="mt-1 text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" className="bg-slate-50 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Heading label="Why us" title={`Why ${shop.name}`} />
          <div className="grid gap-4 md:grid-cols-3">
            {reasons.map(([title, text]) => (
              <div key={title} className="rounded-2xl bg-white p-6">
                <h3 className="font-extrabold text-navy">{title}</h3>
                <p className="mt-2 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}