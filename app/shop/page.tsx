"use client";
import { useEffect, useMemo, useState } from "react";
import NextLink from "next/link";
import { useDisclosure } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { getCookie } from "cookies-next";
import { FiSearch, FiShoppingBag, FiCheck, FiAlertCircle, FiRefreshCw, FiX } from "react-icons/fi";
import { useCartStore } from "@/app/lib/store/store";
import IdModal from "@/app/components/IdModal";
import PaginationControls from "@/app/components/PaginationControls";
import { PageHeader, btn, formatGHS, formatName } from "@/app/components/ui/kit";

const PER_PAGE = 12;

const sortOptions = [
  { value: "", label: "Recommended" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export default function Page({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const {
    data: products = [],
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error("Failed to load products");
      return res.json();
    },
  });

  const q = typeof searchParams.q === "string" ? searchParams.q : "";
  const page = Math.max(1, Number(searchParams.page ?? 1) || 1);

  const [search, setSearch] = useState(q);
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { add_to_cart, cart } = useCartStore();

  // The header search and category links navigate here with ?q=…
  useEffect(() => setSearch(q), [q]);

  const categories = useMemo(
    () => Array.from(new Set<string>(products.map((p: any) => p.category).filter(Boolean))).sort(),
    [products]
  );

  const filtered = useMemo(() => {
    let list = [...products];
    if (category) list = list.filter((p: any) => p.category?.toLowerCase() === category.toLowerCase());
    if (search.trim()) {
      const s = search.trim().toLowerCase();
      list = list.filter((p: any) =>
        [p.name, p.description, p.category, p.weight, p.dosage].some((v) => String(v ?? "").toLowerCase().includes(s))
      );
    }
    switch (sort) {
      case "name-asc":
        list.sort((a: any, b: any) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        list.sort((a: any, b: any) => b.name.localeCompare(a.name));
        break;
      case "price-asc":
        list.sort((a: any, b: any) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a: any, b: any) => b.price - a.price);
        break;
    }
    return list;
  }, [products, category, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const addToCart = (product: any) => {
    if (!getCookie("token") || !getCookie("user")) {
      onOpen();
      return;
    }
    add_to_cart({
      id: product.id,
      imageUrl: product.image,
      name: product.name,
      description: product.description,
      price: product.price,
      quantity: 1,
      subtotal: product.price,
    });
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("");
  };

  return (
    <>
      <IdModal isOpen={isOpen} onClose={onClose} />

      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
        eyebrow="Genuine medicines"
        title={
          <>
            Shop the <span className="text-brand-600">pharmacy</span>
          </>
        }
        text="Medicines, vitamins and everyday health essentials — checked by licensed pharmacists and delivered the same day across Accra."
      >
        <div className="relative mt-8 max-w-xl">
          <FiSearch aria-hidden className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-xl text-brand-600" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, brand or symptom"
            aria-label="Search products"
            enterKeyHint="search"
            className="h-14 w-full rounded-full bg-white pl-14 pr-5 text-ink shadow-soft ring-1 ring-brand-100 placeholder:text-ink-soft/70 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </PageHeader>

      <section className="page-x py-10 sm:py-14">
        {/* Toolbar: category chips + sort */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:px-0 [&::-webkit-scrollbar]:hidden">
            {["", ...categories].map((c) => {
              const active = category === c;
              return (
                <li key={c || "all"} className="shrink-0">
                  <button
                    onClick={() => setCategory(c)}
                    aria-pressed={active}
                    className={`h-10 rounded-full px-4 text-[14px] font-semibold transition-colors duration-150 ${
                      active ? "bg-brand-600 text-white" : "bg-mint text-brand-800 hover:bg-brand-100"
                    }`}
                  >
                    {c ? formatName(c) : "All products"}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center justify-between gap-4 lg:justify-end">
            <p className="text-[14px] text-ink-soft" aria-live="polite">
              {isLoading ? "Loading…" : `${filtered.length} product${filtered.length === 1 ? "" : "s"}`}
            </p>
            <label className="flex items-center gap-2 text-[14px] font-medium text-brand-950">
              Sort
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-10 rounded-full border border-brand-100 bg-white px-4 text-[15px] focus:border-brand-500 focus:outline-none"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {(search || category) && !isLoading && !isError && (
          <div className="mt-5 flex flex-wrap items-center gap-2 text-[14px]">
            <span className="text-ink-soft">Showing results for</span>
            {search && <span className="rounded-full bg-lime-soft px-3 py-1 font-semibold text-brand-900">“{search}”</span>}
            {category && <span className="rounded-full bg-lime-soft px-3 py-1 font-semibold text-brand-900">{formatName(category)}</span>}
            <button onClick={clearFilters} className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline">
              <FiX aria-hidden /> Clear
            </button>
          </div>
        )}

        {/* Results */}
        <div className="mt-8">
          {isLoading ? (
            <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <li key={i} className="animate-pulse overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-brand-100">
                  <div className="aspect-square bg-mint" />
                  <div className="space-y-3 p-5">
                    <div className="h-4 w-3/4 rounded-full bg-mint" />
                    <div className="h-4 w-1/3 rounded-full bg-mint" />
                    <div className="h-10 rounded-full bg-mint" />
                  </div>
                </li>
              ))}
            </ul>
          ) : isError ? (
            <div className="mx-auto max-w-lg rounded-[2rem] bg-mint p-10 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white text-2xl text-brand-600">
                <FiAlertCircle aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-brand-950">We couldn&apos;t load the shop</h2>
              <p className="mt-2 text-ink-soft">
                Something went wrong reaching our product list. Please try again, or contact us and we&apos;ll help you order.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button onClick={() => refetch()} className={btn.primary} disabled={isRefetching}>
                  <FiRefreshCw aria-hidden className={isRefetching ? "animate-spin" : ""} /> Try again
                </button>
                <NextLink href="/contact" className={btn.outline}>
                  Contact us
                </NextLink>
              </div>
            </div>
          ) : visible.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-[2rem] bg-mint p-10 text-center">
              <h2 className="font-display text-2xl font-bold text-brand-950">No products found</h2>
              <p className="mt-2 text-ink-soft">Try a different search, or ask a pharmacist to help you find it.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button onClick={clearFilters} className={btn.primary}>
                  Show all products
                </button>
                <NextLink href="/contact" className={btn.outline}>
                  Ask a pharmacist
                </NextLink>
              </div>
            </div>
          ) : (
            <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
              {visible.map((product: any) => {
                const inCart = cart.some((e: any) => e.id === product.id);
                return (
                  <li key={product.id}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-brand-100 transition-shadow duration-300 hover:shadow-soft">
                      <NextLink href={`/shop/${product.id}`} className="relative block aspect-square overflow-hidden bg-mint">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.image}
                          alt={formatName(product.name)}
                          loading="lazy"
                          className="h-full w-full object-contain p-5 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105 sm:p-8"
                        />
                        {product.category && (
                          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[12px] font-semibold text-brand-800">
                            {formatName(product.category)}
                          </span>
                        )}
                      </NextLink>
                      <div className="flex flex-1 flex-col p-4 sm:p-5">
                        <NextLink href={`/shop/${product.id}`} className="line-clamp-2 py-1 text-[15px] font-semibold leading-snug text-brand-950 hover:text-brand-700 sm:text-[16px]">
                          {formatName(product.name)}
                        </NextLink>
                        {product.dosage && <p className="mt-1 line-clamp-1 text-[13px] text-ink-soft">{product.dosage}</p>}
                        <p className="mt-3 font-display text-xl font-bold text-brand-950">{formatGHS(product.price)}</p>
                        <button
                          onClick={() => addToCart(product)}
                          disabled={inCart}
                          className={`mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-[14px] font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] ${
                            inCart ? "bg-brand-50 text-brand-700" : "bg-brand-600 text-white hover:bg-brand-700"
                          }`}
                        >
                          {inCart ? (
                            <>
                              <FiCheck aria-hidden /> In your cart
                            </>
                          ) : (
                            <>
                              <FiShoppingBag aria-hidden /> Add to cart
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {!isLoading && !isError && totalPages > 1 && (
          <PaginationControls page={current} totalPages={totalPages} query={search} />
        )}
      </section>
    </>
  );
}
