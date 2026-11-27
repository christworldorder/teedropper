import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | TeeDropper",
  description: "How to reach TeeDropper: email, support requests, order help, returns and shipping.",
};

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-black uppercase tracking-tight mb-2">Contact Us</h1>
      <p className="text-gray-500 text-sm mb-10">Real people, real answers. We respond within 1-2 business days.</p>

      <div className="space-y-8 text-gray-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-black uppercase tracking-tight text-yellow-400 mb-3">Who We Are</h2>
          <p>
            TeeDropper is a small, independent apparel brand based in Lubbock, Texas, USA, owned and operated by
            Richard Leone. We design fight, faith and fitness gear in-house, and every order is printed on demand
            and fulfilled by our production partner Printful.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase tracking-tight text-yellow-400 mb-3">Email</h2>
          <p>
            <a href="mailto:teedropper@proton.me" className="underline hover:text-yellow-500">teedropper@proton.me</a>
          </p>
          <p className="text-sm text-gray-500 mt-1">For anything at all: sizing questions before you buy, order help, wholesale or custom requests.</p>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase tracking-tight text-yellow-400 mb-3">Support Request</h2>
          <p className="mb-4">Problem with an order? Send a support request with your order number and a photo, and we will make it right.</p>
          <a
            href="/support"
            className="inline-block bg-yellow-400 text-black font-black uppercase text-sm tracking-wide px-5 py-2.5 rounded hover:bg-yellow-300 transition-colors"
          >
            Submit a Support Request
          </a>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase tracking-tight text-yellow-400 mb-3">Helpful Links</h2>
          <ul className="space-y-2">
            <li><a href="/order-status" className="underline hover:text-yellow-500">Check your order status</a></li>
            <li><a href="/shipping" className="underline hover:text-yellow-500">Shipping policy</a></li>
            <li><a href="/returns" className="underline hover:text-yellow-500">Returns and our guarantee</a></li>
            <li><a href="/privacy-policy" className="underline hover:text-yellow-500">Privacy policy</a></li>
            <li><a href="/terms" className="underline hover:text-yellow-500">Terms of service</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase tracking-tight text-yellow-400 mb-3">Location</h2>
          <p>TeeDropper<br />Lubbock, Texas, USA</p>
          <p className="text-sm text-gray-500 mt-1">We are an online-only store with no walk-in location.</p>
        </section>
      </div>
    </div>
  );
}
