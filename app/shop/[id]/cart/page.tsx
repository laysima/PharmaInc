"use client";
import { useEffect, useState } from "react";
import NextLink from "next/link";
import Image from "next/image";
import { getCookie } from "cookies-next";
import { useDisclosure } from "@chakra-ui/react";
import { FiMinus, FiPlus, FiTrash2, FiArrowRight, FiShield, FiTruck } from "react-icons/fi";
import { useCartStore } from "@/app/lib/store/store";
import IdModal from "@/app/components/IdModal";
import { PageHeader, btn, formatGHS, formatName } from "@/app/components/ui/kit";

const Cart = () => {
  const { cart, remove_from_cart, add_to_cart } = useCartStore();
  const { isOpen, onOpen, onClose } = useDisclosure();
  // The cart is persisted in the browser; render it after mount to avoid a hydration mismatch.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const updateQuantity = (item: any, quantity: number) => {
    if (!getCookie("token") || !getCookie("user")) return onOpen();
    if (quantity < 1) return;
    add_to_cart({ ...item, quantity, subtotal: item.price * quantity });
  };

  const items = mounted ? cart : [];
  const count = items.reduce((sum: number, i: any) => sum + i.quantity, 0);
  const total = items.reduce((sum: number, i: any) => sum + i.price * i.quantity, 0);

  return (
    <>
      <IdModal isOpen={isOpen} onClose={onClose} />
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: "Cart" }]}
        title="Your cart"
        text={mounted && count > 0 ? `${count} item${count === 1 ? "" : "s"} ready for checkout.` : undefined}
      />

      <section className="page-x py-10 sm:py-14 lg:pb-24">
        {mounted && items.length === 0 ? (
          <div className="mx-auto grid max-w-4xl items-center gap-10 overflow-hidden rounded-[2.5rem] bg-mint p-8 sm:p-12 md:grid-cols-2">
            <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-[2rem]">
              <Image src="/images/empty-basket.jpg" alt="" fill sizes="320px" className="object-cover" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold text-brand-950 sm:text-4xl">Your cart is empty</h2>
              <p className="mt-3 text-lg text-ink-soft">
                Find genuine medicines, vitamins and health essentials — delivered the same day.
              </p>
              <NextLink href="/shop" className={`${btn.primary} mt-7 h-14`}>
                Start shopping <FiArrowRight aria-hidden />
              </NextLink>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-12">
            <ul className="space-y-4">
              {items.map((item: any) => (
                <li key={item.id} className="flex gap-4 rounded-[2rem] bg-white p-4 ring-1 ring-brand-100 sm:gap-6 sm:p-5">
                  <NextLink href={`/shop/${item.id}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-3xl bg-mint sm:h-28 sm:w-28">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.imageUrl} alt="" className="h-full w-full object-contain p-3 mix-blend-multiply" />
                  </NextLink>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <NextLink href={`/shop/${item.id}`} className="inline-block py-1 font-semibold text-brand-950 hover:text-brand-700 sm:text-lg">
                          {formatName(item.name)}
                        </NextLink>
                        <p className="mt-0.5 text-[14px] text-ink-soft">{formatGHS(item.price)} each</p>
                      </div>
                      <button
                        onClick={() => remove_from_cart(item.id)}
                        aria-label={`Remove ${formatName(item.name)}`}
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink-soft transition-colors duration-150 hover:bg-red-50 hover:text-red-600"
                      >
                        <FiTrash2 aria-hidden />
                      </button>
                    </div>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3">
                      <div className="flex items-center rounded-full bg-mint p-1">
                        <button
                          onClick={() => updateQuantity(item, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          disabled={item.quantity <= 1}
                          className={btn.icon + " bg-white"}
                        >
                          <FiMinus aria-hidden />
                        </button>
                        <span className="w-10 text-center font-semibold tabular-nums">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item, item.quantity + 1)} aria-label="Increase quantity" className={btn.icon + " bg-white"}>
                          <FiPlus aria-hidden />
                        </button>
                      </div>
                      <p className="font-display text-lg font-bold text-brand-950 sm:text-xl">{formatGHS(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-[2rem] bg-mint p-6 sm:p-8 lg:sticky lg:top-36">
              <h2 className="font-display text-2xl font-bold text-brand-950">Order summary</h2>
              <dl className="mt-6 space-y-3 text-[15px]">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Items ({count})</dt>
                  <dd className="font-semibold">{formatGHS(total)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Delivery</dt>
                  <dd className="text-ink-soft">Calculated at checkout</dd>
                </div>
                <div className="flex justify-between border-t border-brand-100 pt-4 text-lg">
                  <dt className="font-semibold text-brand-950">Total</dt>
                  <dd className="font-display text-2xl font-bold text-brand-950">{formatGHS(total)}</dd>
                </div>
              </dl>
              <NextLink href="/shop/payment/checkout" className={`${btn.primary} mt-7 h-14 w-full text-[16px]`}>
                Proceed to checkout <FiArrowRight aria-hidden />
              </NextLink>
              <NextLink href="/shop" className={`${btn.outline} mt-3 w-full`}>
                Continue shopping
              </NextLink>
              <ul className="mt-6 space-y-2 text-[14px] text-ink-soft">
                <li className="flex items-center gap-2">
                  <FiShield aria-hidden className="text-brand-600" /> Every order checked by a pharmacist
                </li>
                <li className="flex items-center gap-2">
                  <FiTruck aria-hidden className="text-brand-600" /> Same-day delivery across Accra
                </li>
              </ul>
            </aside>
          </div>
        )}
      </section>
    </>
  );
};

export default Cart;
