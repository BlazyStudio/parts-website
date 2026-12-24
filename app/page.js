import { existsSync } from "node:fs";
import Link from "next/link";
import { shop } from "./shop";

const brands = ["FAG", "NBC", "SKF", "Unbrako", "TVS", "Caparo", "Dutron", "Maxspare"];
const pictures = ["deep-groove-ball-bearings", "planetary-gearboxes", "hex-bolts", "couplings"];
const reasons = [
  ["One place for many parts", "Bearings, motion parts, fasteners, pipes and oil seals."],
  ["Easy to ask", "Call, send a WhatsApp message or use the enquiry form."],
  ["No part number needed", "Send a photo and sizes, and tell us where the part is used."],
];
const steps = ["Tell us the part and quantity", "We reply about price and availability", "Confirm your order"];
const wrap = "mx-auto max-w-6xl px-6";
const title = "text-3xl font-light tracking-tight text-navy md:text-5xl";

export default function Home() {
  const help = "https://wa.me/" + shop.phone + "?text=" + encodeURIComponent("Hello, I need help finding a part. I am sending a photo.");
  return (
    <main>
      <section className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-2 md:py-28`}>
        <div>
          <h1 className="text-4xl font-light leading-tight tracking-tight text-navy md:text-6xl">Industrial parts, made easy to order.</h1>
          <div className="mt-6 h-0.5 w-16 bg-gold" />
          <p className="mt-6 max-w-md text-lg text-slate-600">Tell us what you need and the quantity. We will get back to you.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/enquiry" className="rounded-full bg-navy px-8 py-4 text-center font-bold text-white">Send enquiry</Link>
            <Link href="/products" className="rounded-full border border-navy px-8 py-4 text-center font-bold text-navy">See products</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {pictures.map((p) => (
            <img key={p} src={`/products/items/${p}.jpg`} alt="" className="aspect-square w-full rounded-3xl border border-slate-200 object-contain" />
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 py-10">
        <div className={wrap}>
          <h2 className="text-center font-bold text-slate-500">Brands we supply</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 text-center text-xl font-extrabold text-navy md:grid-cols-4">
            {brands.map((b) => <li key={b} className="flex h-16 items-center justify-center">
                {existsSync("public/brands/" + b.toLowerCase() + ".png") ? (
                  <img src={"/brands/" + b.toLowerCase() + ".png"} alt={b} className="max-h-12 max-w-32 object-contain" />
                ) : (
                  b
                )}
              </li>)}
          </ul>
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className={wrap}>
          <h2 className="text-3xl font-light md:text-5xl">Don’t know the part number?</h2>
          <p className="mt-4 max-w-xl text-slate-300">Send us a photo of the old part on WhatsApp.</p>
          <a href={help} className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-bold text-navy">Send a photo</a>
        </div>
      </section>

      <section className={`${wrap} py-16 md:py-24`}>
        <h2 className={title}>Why {shop.name}</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {reasons.map(([head, text]) => (
            <div key={head} className="rounded-3xl bg-slate-50 p-8">
              <h3 className="text-lg font-extrabold text-navy">{head}</h3>
              <p className="mt-3 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16 md:py-24">
        <div className={wrap}>
          <h2 className={title}>How to order</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s} className="border-t-2 border-navy pt-5 text-lg font-bold text-navy">{i + 1}. {s}</li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}