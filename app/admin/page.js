"use client";

import { useEffect, useState } from "react";
import { supabase } from "../supabase";

const box =
  "w-full rounded-xl border border-slate-300 bg-white p-4 text-base text-slate-900 outline-none focus:border-navy focus:ring-2 focus:ring-navy/20";
const btn = "rounded-full bg-navy px-6 py-3 font-bold text-white";
const card = "rounded-2xl border border-slate-200 bg-white p-5";

function whatsappLink(phone) {
  let digits = String(phone).replace(/\D/g, "").replace(/^0+/, "");
  if (digits.length === 10) digits = "91" + digits;
  return `https://wa.me/${digits}`;
}

export default function Admin() {
  const [user, setUser] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  async function load() {
    const e = await supabase.from("enquiries").select("*").order("id", { ascending: false });
    const p = await supabase.from("products").select("*").order("id");
    setEnquiries(e.data || []);
    setProducts(p.data || []);
    setMessage(e.error?.message || p.error?.message || "");
  }

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user || null);
      if (data.session) load();
    });
  }, []);

  async function login(e) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    const { data, error } = await supabase.auth.signInWithPassword(form);
    if (error) return setMessage(error.message);
    setMessage("");
    setUser(data.user);
    load();
  }

  async function addProduct(e) {
    e.preventDefault();
    const form = e.target;
    const { error } = await supabase.from("products").insert(Object.fromEntries(new FormData(form)));
    if (error) return setMessage(error.message);
    form.reset();
    load();
  }

  async function removeProduct(p) {
    if (!window.confirm(`Delete "${p.name}" from the website?`)) return;
    const { error } = await supabase.from("products").delete().eq("id", p.id);
    if (error) return setMessage(error.message);
    load();
  }

  async function logout() {
    await supabase.auth.signOut();
    setUser(null);
    setEnquiries([]);
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-navy px-6 py-10 text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <h1 className="text-2xl font-extrabold md:text-4xl">{user ? "Dashboard" : "Owner login"}</h1>
          {user && (
            <div className="flex gap-2 text-sm font-bold">
              <button onClick={load} className="rounded-full bg-white px-4 py-2 text-navy">Refresh</button>
              <button onClick={logout} className="rounded-full border border-white/40 px-4 py-2">Log out</button>
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-8 md:px-6">
        {message && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-4 text-red-700">{message}</p>}

        {!supabase ? (
          <p className={card}>Owner login is unavailable until Supabase is configured.</p>
        ) : !user ? (
          <form onSubmit={login} className={`${card} mx-auto max-w-md space-y-4 shadow-xl`}>
            <input name="email" type="email" required autoComplete="username" placeholder="Email" className={box} />
            <input name="password" type="password" required autoComplete="current-password" placeholder="Password" className={box} />
            <button className={`${btn} w-full`}>Log in</button>
          </form>
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <section>
              <h2 className="mb-4 text-xl font-extrabold text-navy">Enquiries ({enquiries.length})</h2>
              <div className="space-y-3">
                {enquiries.length === 0 && <p className="text-slate-600">No enquiries yet.</p>}
                {enquiries.map((q) => (
                  <div key={q.id} className={card}>
                    <p className="font-extrabold text-navy">{q.customer_name}</p>
                    <p className="mt-1 break-words text-slate-700">{q.part}</p>
                    <p className="text-sm text-slate-600">Quantity: {q.quantity} | Phone: {q.phone}</p>
                    <div className="mt-4 grid grid-cols-2 gap-2 text-center text-sm font-bold">
                      <a href={`tel:${q.phone}`} className="rounded-lg border border-navy py-3 text-navy">Call</a>
                      <a href={whatsappLink(q.phone)} target="_blank" rel="noreferrer" className="rounded-lg bg-[#0b7a43] py-3 text-white">WhatsApp</a>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-xl font-extrabold text-navy">Products ({products.length})</h2>
              <form onSubmit={addProduct} className={`${card} mb-3 space-y-3`}>
                <input name="name" required placeholder="Product name" className={box} />
                <input name="brands" placeholder="Brands, separated by commas" className={box} />
                <button className={`${btn} w-full`}>Add product</button>
              </form>
              <div className="space-y-3">
                {products.map((p) => (
                  <div key={p.id} className={`${card} flex items-center justify-between gap-4`}>
                    <div>
                      <p className="font-extrabold text-navy">{p.name}</p>
                      <p className="text-sm text-slate-600">{p.brands}</p>
                    </div>
                    <button onClick={() => removeProduct(p)} className="shrink-0 rounded-lg px-3 py-2 text-sm font-bold text-red-700">Delete</button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}