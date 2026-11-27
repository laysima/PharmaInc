"use client";
import dynamic from "next/dynamic";
import { PageHeader } from "@/app/components/ui/kit";

// react-paystack reads `window` as soon as it's imported, so the checkout body only renders in the browser.
const Checkout = dynamic(() => import("./Checkout"), {
  ssr: false,
  loading: () => (
    <section className="page-x py-10 sm:py-14">
      <div className="grid animate-pulse gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="h-96 rounded-[2rem] bg-mint" />
        <div className="h-72 rounded-[2rem] bg-mint" />
      </div>
    </section>
  ),
});

export default function Payment() {
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/shop/identifier/cart" },
          { label: "Checkout" },
        ]}
        title="Checkout"
        text="Pay securely with Mobile Money or card. A pharmacist checks your order before it's delivered."
      />
      <Checkout />
    </>
  );
}
