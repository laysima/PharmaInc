"use client";
import React, { useEffect, useState } from "react";
import NextLink from "next/link";
import { useToast } from "@chakra-ui/react";
import { usePaystackPayment } from "react-paystack";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { FiLock, FiTrash2, FiShield, FiTruck, FiArrowLeft } from "react-icons/fi";
import { useCartStore } from "@/app/lib/store/store";
import { CreateOrder } from "@/app/lib/api-client";
import { btn, field, formatGHS, formatName } from "@/app/components/ui/kit";

/** Checkout body. Client-only: react-paystack touches `window` on import, which breaks server rendering. */
export default function Checkout() {
  const { cart, empty_cart, remove_from_cart } = useCartStore();
  const toast = useToast();
  const { push } = useRouter();

  const [email, setEmail] = useState("");
  // The cart is persisted in the browser; render it after mount to avoid a hydration mismatch.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const amount = cart
    .reduce((sum: number, current: any) => sum + parseFloat(String(current.price * current.quantity)), 0)
    .toFixed(2);

  const config = {
    amount: (parseFloat(amount) * 100) | 0,
    email: email,
    publicKey: "pk_live_dfe5c7d1805624dbd6a1038b029f87fd65dc3554",
    currency: "GHS",
  };

  const initializePayment = usePaystackPayment(config);
  const { data: productsFromApi, isPending } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await fetch("/api/products");
      return res?.ok ? res.json() : [];
    },
  });

  const { mutate: handleCreateOrder, isPending: creatingOrder } = useMutation({
    mutationKey: ["createOrder"],
    mutationFn: CreateOrder,
    onSuccess: () => {
      toast({
        title: "Order created successfully!",
        status: "success",
        isClosable: true,
      });

      push("/");
    },
  });

  const products = cart.map((prod: { name: any; quantity: any }) => ({
    productName: prod.name,
    productCategory:
      productsFromApi?.length > 0 && productsFromApi.filter((item: { name: any }) => item.name === prod.name)[0]?.category,
    quantity: prod.quantity,
  }));

  const onSuccess = (response: any) => {
    setEmail("");
    empty_cart();

    if (response.status === "success") {
      toast({
        title: "Payment successful!",
        status: "success",
        isClosable: true,
      });

      toast({
        title: "We are creating your order, sit tight!",
        status: "info",
        isClosable: true,
      });

      handleCreateOrder({ products, totalCost: amount, customerEmail: email } as any);
    }
  };

  const onClose = (response: any) => {
    console.log("paystack response: ", response);
    setEmail("");
  };

  const items = mounted ? cart : [];
  const count = items.reduce((sum: number, i: any) => sum + i.quantity, 0);

  return (
    <>

      <section className="page-x py-10 sm:py-14 lg:pb-24">
        {creatingOrder ? (
          <div className="mx-auto max-w-lg rounded-[2rem] bg-mint p-10 text-center" role="status">
            <span className="mx-auto block h-12 w-12 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
            <h2 className="mt-6 font-display text-2xl font-bold text-brand-950">Creating your order…</h2>
            <p className="mt-2 text-ink-soft">Payment received. Hang tight while we send your order to the pharmacy.</p>
          </div>
        ) : mounted && items.length === 0 ? (
          <div className="mx-auto max-w-lg rounded-[2rem] bg-mint p-10 text-center">
            <h2 className="font-display text-2xl font-bold text-brand-950">Nothing to check out yet</h2>
            <p className="mt-2 text-ink-soft">Add some medicines or health products to your cart first.</p>
            <NextLink href="/shop" className={`${btn.primary} mt-6`}>
              Go to the shop
            </NextLink>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
            {/* Contact + pay */}
            <div className="rounded-[2rem] p-6 ring-1 ring-brand-100 sm:p-10">
              <span className="eyebrow">Step 1</span>
              <h2 className="mt-4 font-display text-3xl font-bold text-brand-950">Your contact email</h2>
              <p className="mt-2 text-ink-soft">We&apos;ll send your receipt and delivery updates here.</p>
              <form
                className="mt-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  initializePayment({ onSuccess, onClose });
                }}
              >
                <label htmlFor="checkout-email" className={field.label}>
                  Email address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={field.input}
                />

                <div className="mt-8 border-t border-brand-100 pt-8">
                  <span className="eyebrow">Step 2</span>
                  <h2 className="mt-4 font-display text-3xl font-bold text-brand-950">Pay securely</h2>
                  <p className="mt-2 text-ink-soft">You&apos;ll complete payment in the secure Paystack window.</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {["Mobile Money", "Visa", "Mastercard"].map((m) => (
                      <li key={m} className="rounded-full bg-mint px-4 py-2 text-[14px] font-semibold text-brand-800">
                        {m}
                      </li>
                    ))}
                  </ul>
                  <button type="submit" disabled={!email || isPending} className={`${btn.primary} mt-7 h-14 w-full text-[16px]`}>
                    <FiLock aria-hidden /> Pay {formatGHS(Number(amount))}
                  </button>
                  <p className="mt-3 flex items-center justify-center gap-2 text-[13px] text-ink-soft">
                    <FiShield aria-hidden className="text-brand-600" /> Payments are encrypted and processed by Paystack
                  </p>
                </div>
              </form>
            </div>

            {/* Summary */}
            <aside className="h-fit rounded-[2rem] bg-mint p-6 sm:p-8 lg:sticky lg:top-36">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-brand-950">Order summary</h2>
                <span className="text-[14px] text-ink-soft">{count} item{count === 1 ? "" : "s"}</span>
              </div>
              <ul className="mt-6 space-y-4">
                {items.map((item: any) => (
                  <li key={item.id} className="flex items-center gap-4">
                    <span className="relative h-16 w-16 shrink-0 rounded-2xl bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.imageUrl} alt="" className="h-full w-full object-contain p-2" />
                      <span className="absolute -right-1.5 -top-1.5 grid h-6 min-w-[1.5rem] place-items-center rounded-full bg-brand-600 px-1 text-[12px] font-bold text-white">
                        {item.quantity}
                      </span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-brand-950">{formatName(item.name)}</p>
                      <p className="whitespace-nowrap text-[14px] text-ink-soft">{formatGHS(item.price)} each</p>
                      {/* On phones the line total sits under the name so the name isn't squeezed. */}
                      <p className="whitespace-nowrap font-semibold sm:hidden">{formatGHS(item.price * item.quantity)}</p>
                    </div>
                    <p className="hidden whitespace-nowrap font-semibold sm:block">{formatGHS(item.price * item.quantity)}</p>
                    <button
                      onClick={() => remove_from_cart(item.id)}
                      aria-label={`Remove ${formatName(item.name)}`}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink-soft transition-colors hover:bg-white hover:text-red-600"
                    >
                      <FiTrash2 aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 space-y-3 border-t border-brand-100 pt-5 text-[15px]">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subtotal</dt>
                  <dd className="font-semibold">{formatGHS(Number(amount))}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="flex items-center gap-2 text-ink-soft">
                    <FiTruck aria-hidden /> Delivery
                  </dt>
                  <dd className="text-ink-soft">Same day in Accra</dd>
                </div>
                <div className="flex justify-between border-t border-brand-100 pt-4">
                  <dt className="text-lg font-semibold text-brand-950">Total</dt>
                  <dd className="font-display text-2xl font-bold text-brand-950">{formatGHS(Number(amount))}</dd>
                </div>
              </dl>
              <div className="mt-6 flex items-center justify-between">
                <NextLink href="/shop/identifier/cart" className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-brand-700">
                  <FiArrowLeft aria-hidden /> Back to cart
                </NextLink>
                <button onClick={() => empty_cart()} className="min-h-[44px] px-2 text-[14px] font-semibold text-red-600 hover:underline">
                  Empty cart
                </button>
              </div>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
