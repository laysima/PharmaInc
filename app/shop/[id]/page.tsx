"use client";
import { useRef, useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getCookie } from "cookies-next";
import { Drawer, DrawerOverlay, DrawerContent, DrawerCloseButton, useDisclosure } from "@chakra-ui/react";
import { FiMinus, FiPlus, FiShoppingBag, FiTruck, FiShield, FiPhoneCall, FiCheckCircle, FiCreditCard } from "react-icons/fi";
import { useCartStore } from "@/app/lib/store/store";
import IdModal from "@/app/components/IdModal";
import { btn, formatGHS, formatName } from "@/app/components/ui/kit";

const ProductDetail = ({ params }: any) => {
  const id = params.id;
  const router = useRouter();
  const btnRef = useRef<HTMLButtonElement>(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isIdModalOpen, onOpen: openIdModal, onClose: closeIdModal } = useDisclosure();
  const { add_to_cart } = useCartStore();
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading, isError } = useQuery({
    queryKey: [`product_${id}`, id],
    queryFn: async () => {
      const res = await fetch(`/api/products/${id}`);
      if (!res.ok) throw new Error("Product not found");
      return res.json();
    },
    enabled: !!id,
  });

  const isLoggedIn = () => Boolean(getCookie("token") && getCookie("user"));

  const putInCart = () =>
    add_to_cart({
      id: product.id,
      imageUrl: product.image,
      name: product.name,
      description: product.description ?? "",
      price: product.price,
      quantity,
      currency: "",
      subtotal: product.price * quantity,
    });

  const handleAddToCart = () => {
    if (!isLoggedIn()) return openIdModal();
    putInCart();
    onOpen();
  };

  const handleBuyNow = () => {
    if (!isLoggedIn()) return openIdModal();
    putInCart();
    router.push("/shop/payment/checkout");
  };

  const name = formatName(product?.name);

  if (isError || (!isLoading && !product?.id)) {
    return (
      <section className="page-x py-24 text-center">
        <h1 className="font-display text-4xl font-bold text-brand-950">We couldn&apos;t find that product</h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-ink-soft">
          It may be out of stock or the link may be wrong. Browse the shop or ask a pharmacist for help.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <NextLink href="/shop" className={btn.primary}>
            Back to the shop
          </NextLink>
          <NextLink href="/contact" className={btn.outline}>
            Ask a pharmacist
          </NextLink>
        </div>
      </section>
    );
  }

  return (
    <>
      <IdModal isOpen={isIdModalOpen} onClose={closeIdModal} />

      <div className="bg-mint">
        <nav aria-label="Breadcrumb" className="page-x py-4 text-[14px] text-ink-soft">
          <NextLink href="/" className="font-medium text-brand-700 hover:underline">Home</NextLink>
          <span className="mx-2">/</span>
          <NextLink href="/shop" className="font-medium text-brand-700 hover:underline">Shop</NextLink>
          <span className="mx-2">/</span>
          <span aria-current="page">{isLoading ? "…" : name}</span>
        </nav>
      </div>

      <section className="page-x grid gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-mint lg:sticky lg:top-32 lg:self-start">
          <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime/60" />
          {isLoading ? (
            <div className="h-full w-full animate-pulse bg-brand-50" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image} alt={name} className="relative h-full w-full object-contain p-10 mix-blend-multiply sm:p-16" />
          )}
        </div>

        {/* Details */}
        <div>
          {isLoading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-6 w-24 rounded-full bg-mint" />
              <div className="h-12 w-3/4 rounded-2xl bg-mint" />
              <div className="h-8 w-32 rounded-full bg-mint" />
              <div className="h-24 rounded-2xl bg-mint" />
            </div>
          ) : (
            <>
              {product.category && <span className="eyebrow">{formatName(product.category)}</span>}
              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-brand-950 sm:text-5xl">{name}</h1>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-ink-soft">
                {product.dosage && <span>Dosage: {product.dosage}</span>}
                {product.weight && <span>Size: {product.weight}</span>}
              </div>
              <p className="mt-6 font-display text-4xl font-bold text-brand-700">{formatGHS(product.price)}</p>
              {product.description && (
                <p className="mt-5 line-clamp-4 text-[17px] leading-relaxed text-ink-soft">{product.description}</p>
              )}

              <div className="mt-8 rounded-[2rem] bg-mint p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center rounded-full bg-white p-1 ring-1 ring-brand-100">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className={btn.icon}
                    >
                      <FiMinus aria-hidden />
                    </button>
                    <span className="w-12 text-center text-lg font-semibold tabular-nums" aria-live="polite">
                      {quantity}
                    </span>
                    <button onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity" className={btn.icon}>
                      <FiPlus aria-hidden />
                    </button>
                  </div>
                  <p className="text-[15px] text-ink-soft">
                    Subtotal <span className="font-semibold text-brand-950">{formatGHS(product.price * quantity)}</span>
                  </p>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <button ref={btnRef} onClick={handleAddToCart} className={`${btn.primary} h-14 text-[16px]`}>
                    <FiShoppingBag aria-hidden /> Add to cart
                  </button>
                  <button onClick={handleBuyNow} className={`${btn.lime} h-14 text-[16px]`}>
                    Buy it now
                  </button>
                </div>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: FiTruck, title: "Same-day delivery", text: "Across Accra" },
                  { icon: FiShield, title: "Pharmacist checked", text: "Every order reviewed" },
                  { icon: FiCreditCard, title: "Secure payment", text: "MoMo, Visa, Mastercard" },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3 rounded-2xl p-3 ring-1 ring-brand-100">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime-soft text-brand-700">
                      <item.icon aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[14px] font-semibold text-brand-950">{item.title}</span>
                      <span className="block text-[13px] text-ink-soft">{item.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      {!isLoading && (
        <section className="page-x grid gap-8 pb-20 lg:grid-cols-[1.6fr_1fr] lg:gap-12 lg:pb-28">
          <div className="rounded-[2rem] p-7 ring-1 ring-brand-100 sm:p-10">
            <h2 className="font-display text-3xl font-bold text-brand-950">About this product</h2>
            <p className="mt-4 whitespace-pre-line text-[17px] leading-relaxed text-ink-soft">
              {product.description || "Ask our pharmacists for full product details, dosage and usage advice."}
            </p>
            {product.expirationDate && (
              <p className="mt-6 text-[15px] text-ink-soft">
                <span className="font-semibold text-brand-950">Expiry date:</span> {product.expirationDate}
              </p>
            )}
          </div>
          <aside className="flex flex-col justify-between gap-6 rounded-[2rem] bg-brand-900 p-7 text-white sm:p-10">
            <div>
              <h2 className="font-display text-3xl font-bold">Questions about this medicine?</h2>
              <p className="mt-3 text-white/80">
                Our pharmacists can explain dosage, side effects and whether it&apos;s right for you.
              </p>
            </div>
            <NextLink href="/contact" className={`${btn.lime} w-full`}>
              <FiPhoneCall aria-hidden /> Ask a pharmacist
            </NextLink>
          </aside>
        </section>
      )}

      <Drawer isOpen={isOpen} placement="right" onClose={onClose} finalFocusRef={btnRef} size="sm">
        <DrawerOverlay bg="rgba(5,35,26,0.45)" />
        <DrawerContent>
          <DrawerCloseButton top={5} right={5} />
          {product?.id && (
            <div className="flex h-full flex-col p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
              <p className="flex items-center gap-2 font-display text-2xl font-bold text-brand-950">
                <FiCheckCircle aria-hidden className="text-brand-600" /> Added to cart
              </p>
              <div className="mt-6 flex gap-4 rounded-3xl bg-mint p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.image} alt="" className="h-20 w-20 shrink-0 rounded-2xl bg-white object-contain p-2" />
                <div>
                  <p className="font-semibold text-brand-950">{name}</p>
                  <p className="mt-1 text-[14px] text-ink-soft">Quantity: {quantity}</p>
                  <p className="mt-1 font-semibold text-brand-700">{formatGHS(product.price * quantity)}</p>
                </div>
              </div>
              <p className="mt-4 text-[14px] text-ink-soft">Delivery and taxes are calculated at checkout.</p>
              <div className="mt-auto grid gap-3 pt-8">
                <NextLink href="/shop/payment/checkout" className={`${btn.primary} h-14`}>
                  Checkout
                </NextLink>
                <NextLink href="/shop/identifier/cart" className={`${btn.outline} h-14`}>
                  View cart
                </NextLink>
                <button onClick={onClose} className="h-11 text-[15px] font-semibold text-brand-700">
                  Continue shopping
                </button>
              </div>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default ProductDetail;
