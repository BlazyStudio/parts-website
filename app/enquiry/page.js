"use client";

import { useState } from "react";
import { shop } from "../shop";
import { supabase } from "../supabase";

const box =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white p-4 text-base font-normal text-slate-900 outline-none focus:border-navy focus:ring-2 focus:ring-navy/20";
const label = "block text-sm font-bold text-navy";

export default function Enquiry() {
  const [status, setStatus] = useState("");
  const sending = status === "Sending...";

  async function send(e) {
    e.preventDefault();
    if (!supabase) return;

    setStatus("Sending...");
    const form = Object.fromEntries(new FormData(e.target));

    const { error } = await supabase.from("enquiries").insert(form);
    if (error) {
      console.error(error);
      setStatus("Sorry, your enquiry could not be sent. Please call or WhatsApp us.");
      return;
    }

    setStatus("Enquiry saved. Opening WhatsApp...");
    const text = `Hello, I am ${form.customer_name}. I need this part: ${form.part}. Quantity: ${form.quantity}`;
    window.location.href = `https://wa.me/${shop.phone}?text=${encodeURIComponent(text)}`;
  }

  return (
    <main>
      <section className="bg-navy px-6 pb-24 pt-12 text-white md:pt-16">
        <div className="mx-auto max-w-xl">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">Send an enquiry</h1>
          <p className="mt-3 text-slate-300">
            {supabase
              ? "Fill in the details. They are saved, then WhatsApp opens so you can send us the message."
              : "Online enquiry submissions are unavailable. You can contact us directly on WhatsApp."}
          </p>
        </div>
      </section>

      <div className="flow-root bg-slate-50 px-4 pb-16">
        {supabase ? (
          <form onSubmit={send} className="relative mx-auto -mt-14 max-w-xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl md:p-8">
            <label className={label}>
              Your name
              <input name="customer_name" required autoComplete="name" className={box} />
            </label>
            <label className={label}>
              Your phone number
              <input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+ ]{10,15}" title="Enter 10 to 15 digits" className={box} />
            </label>
            <label className={label}>
              Part name, number or size
              <input name="part" required placeholder="e.g. Bearing 6204" className={box} />
            </label>
            <label className={label}>
              Quantity
              <input name="quantity" type="number" inputMode="numeric" min="1" required className={box} />
            </label>
            <button disabled={sending} className="w-full rounded-full bg-navy p-4 font-bold text-white disabled:opacity-60">
              {sending ? "Sending..." : "Send Enquiry"}
            </button>
            <p role="status" className="text-center text-sm text-slate-600">{status}</p>
          </form>
        ) : (
          <div className="relative mx-auto -mt-14 max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl md:p-8">
            <a href={`https://wa.me/${shop.phone}`} className="block rounded-full bg-navy p-4 text-center font-bold text-white">
              Contact us on WhatsApp
            </a>
          </div>
        )}
      </div>
    </main>
  );
}