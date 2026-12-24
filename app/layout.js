import "./globals.css";
import Link from "next/link";
import { Manrope } from "next/font/google";
import { shop } from "./shop";

const font = Manrope({ subsets: ["latin"] });

export const metadata = {
  title: "Dwarkesh Enterprise | Bearings, Fasteners, Pipes and Oil Seals",
  description:
    "Enquire for bearings, fasteners, UPVC, CPVC and HDPE pipes and oil seals from Dwarkesh Enterprise.",
};

export const viewport = { themeColor: "#002255", viewportFit: "cover" };

const phoneText = `+91 ${shop.phone.slice(2, 7)} ${shop.phone.slice(7)}`;
const whatsapp = `https://wa.me/${shop.phone}?text=${encodeURIComponent(
  "Hello Dwarkesh Enterprise, I would like to enquire about "
)}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${font.className} antialiased pb-20 md:pb-0`}>
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
            <Link href="/">
              <img src="/logo.png" alt={shop.name} className="h-auto w-40 md:w-56" />
            </Link>
            <nav className="flex items-center gap-3 text-sm font-semibold text-navy md:gap-8">
              <Link href="/" className="hidden md:block">Home</Link>
              <Link href="/products">Products</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/enquiry" className="hidden rounded-full bg-navy px-5 py-2.5 text-white md:block">Send Enquiry</Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="bg-navy px-6 py-12 text-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:justify-between">
            <div>
              <p className="text-xl font-extrabold">{shop.name}</p>
              <p className="mt-2 text-sm text-slate-300">Bearings, fasteners, pipes and oil seals</p>
            </div>
            <div className="flex flex-col gap-3 text-sm font-semibold">
              <Link href="/products">Products</Link>
              <Link href="/enquiry">Send Enquiry</Link>
              <Link href="/contact">Contact</Link>
              <a href={`tel:+${shop.phone}`} className="text-gold">{phoneText}</a>
            </div>
          </div>
        </footer>

        {/* Phone-only bottom bar */}
        <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 gap-2 border-t border-slate-200 bg-white p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-center text-sm font-bold md:hidden">
          <a href={`tel:+${shop.phone}`} className="rounded-lg border border-navy py-3 text-navy">
            Call
          </a>
          <a href={whatsapp} className="rounded-lg bg-[#0b7a43] py-3 text-white">
            WhatsApp
          </a>
          <Link href="/enquiry" className="rounded-lg bg-navy py-3 text-white">
            Enquiry
          </Link>
        </div>
      </body>
    </html>
  );
}