import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy | TeeDropper",
  description: "TeeDropper shipping rates, delivery times and where we ship.",
};

export default function Shipping() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-black uppercase tracking-tight mb-2">Shipping Policy</h1>
      <p className="text-gray-500 text-sm mb-10">Last updated: November 2026</p>

      <div className="space-y-8 text-gray-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-black uppercase tracking-tight text-yellow-400 mb-3">Rates</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Standard shipping: <strong className="text-white">$7.99</strong> flat rate per order.</li>
            <li><strong className="text-white">Free shipping</strong> on orders of $100 or more (after discounts).</li>
          </ul>
          <p className="mt-3">The exact shipping cost is always shown at checkout before you pay.</p>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase tracking-tight text-yellow-400 mb-3">Delivery Time</h2>
          <p>
            Every item is printed on demand after you order. Production takes 2-5 business days, and shipping within
            the United States takes 3-5 business days, so most US orders arrive in <strong className="text-white">5-10 business days</strong>.
            Holidays and high-volume seasons can add a few days.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase tracking-tight text-yellow-400 mb-3">Where We Ship</h2>
          <p>
            We ship from the United States to the US, Canada, the United Kingdom, Australia, Germany, France, the
            Netherlands, Sweden, Norway and Denmark. International orders take longer than US orders, and import
            duties or taxes charged by your country, if any, are the buyer&apos;s responsibility.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase tracking-tight text-yellow-400 mb-3">Tracking</h2>
          <p>
            Orders are fulfilled by our production partner Printful. You will get a tracking email as soon as your
            order ships, and you can check it any time on our <a href="/order-status" className="underline hover:text-yellow-500">order status</a> page.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-black uppercase tracking-tight text-yellow-400 mb-3">Problems With Delivery</h2>
          <p>
            If your package is lost, late, damaged or wrong, email <a href="mailto:teedropper@proton.me" className="underline hover:text-yellow-500">teedropper@proton.me</a> or
            send a <a href="/support" className="underline hover:text-yellow-500">support request</a> and we will sort it out. See our <a href="/returns" className="underline hover:text-yellow-500">guarantee</a> for replacements.
          </p>
        </section>
      </div>
    </div>
  );
}
