import Link from "next/link";
import { shop } from "../shop";

export const metadata = { title: "Contact | Dwarkesh Enterprise" };

const card = "block rounded-2xl border border-slate-200 bg-white p-6 hover:border-navy";

export default function Contact() {
  const phone = "+91 " + shop.phone.slice(2, 7) + " " + shop.phone.slice(7);
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 md:py-20">
      <h1 className="text-4xl font-light text-navy md:text-6xl">Contact us</h1>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <a href={"tel:+" + shop.phone} className={card}>
          <h2 className="text-lg font-extrabold text-navy">Call</h2>
          <p className="mt-2 text-slate-600">{phone}</p>
        </a>
        <a href={"https://wa.me/" + shop.phone} className={card}>
          <h2 className="text-lg font-extrabold text-navy">WhatsApp</h2>
          <p className="mt-2 text-slate-600">Send us the part name, number or a photo.</p>
        </a>
        <Link href="/enquiry" className={card}>
          <h2 className="text-lg font-extrabold text-navy">Enquiry form</h2>
          <p className="mt-2 text-slate-600">Share the part and quantity you need.</p>
        </Link>
      </div>
    </main>
  );
}
