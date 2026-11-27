"use client";
import { useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { deleteCookie, getCookie } from "cookies-next";
import { FiShoppingBag, FiUser, FiMenu, FiX, FiPhoneCall, FiTruck } from "react-icons/fi";
import { useCartStore } from "@/app/lib/store/store";
import History from "./History";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const categories = ["Pain relief", "Cough & cold", "Vitamins", "Skin care", "First aid", "Mother & baby", "Wellness"];

const cartHref = "/shop/identifier/cart";
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { cart, empty_cart } = useCartStore();
  const [menuOpen, setMenuOpen] = useState(false);
  // The panel opens right under the header, wherever that currently sits on screen.
  const headerRef = useRef<HTMLElement>(null);
  const [panelTop, setPanelTop] = useState(0);
  // Cookie and persisted cart only exist in the browser; read them after mount
  // so the server and client render the same first frame.
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<{ name: string } | null>(null);

  useEffect(() => {
    setMounted(true);
    const raw = getCookie("user");
    setUser(raw ? JSON.parse(raw) : null);
    setMenuOpen(false);
  }, [pathname]);

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    setPanelTop(headerRef.current?.getBoundingClientRect().bottom ?? 0);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const cartCount = mounted ? cart.reduce((sum: number, item: any) => sum + item.quantity, 0) : 0;

  const handleLogout = () => {
    deleteCookie("user");
    deleteCookie("token");
    empty_cart();
    setUser(null);
    router.replace("/login");
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <div className="bg-brand-900 pt-[env(safe-area-inset-top)] text-[13px] text-white/[0.85]">
        <div className="page-x flex h-10 items-center justify-center gap-6 sm:justify-between">
          <p className="flex items-center gap-2">
            <FiTruck aria-hidden className="text-lime" />
            Same-day delivery across Accra
          </p>
          <p className="hidden items-center gap-2 sm:flex">
            <FiPhoneCall aria-hidden className="text-lime" />
            Licensed pharmacists on call 24/7
          </p>
        </div>
      </div>

      <header ref={headerRef} className={`sticky top-0 bg-white shadow-[0_1px_0_rgba(14,31,24,0.06)] ${menuOpen ? "z-[60]" : "z-40"}`}>
        <div className="page-x flex h-[72px] items-center gap-4 lg:h-20 lg:gap-8">
          <NextLink href="/" aria-label="PharmaInc home" className="flex h-11 shrink-0 items-center">
            <Image src="/pharmainc.svg" alt="PharmaInc" width={160} height={33} priority className="h-7 w-auto lg:h-8" />
          </NextLink>

          <nav aria-label="Main" className="mx-auto hidden items-center gap-1 xl:flex">
            {navLinks.map((link) => (
              <NextLink
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors duration-150 ${
                  isActive(link.href) ? "bg-brand-50 text-brand-700" : "text-ink-soft hover:text-ink"
                }`}
              >
                {link.label}
              </NextLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1 sm:gap-2 xl:ml-0">
            <NextLink
              href="/contact"
              className="mr-2 hidden h-11 items-center gap-2 rounded-full bg-lime px-5 text-[15px] font-semibold text-brand-950 transition-transform duration-150 ease-out active:scale-[0.97] lg:inline-flex"
            >
              <FiPhoneCall aria-hidden /> Talk to a pharmacist
            </NextLink>

            {user && (
              <span className="hidden h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-mint sm:grid">
                <History />
              </span>
            )}

            <NextLink
              href={user ? "#" : "/login"}
              onClick={user ? (e) => { e.preventDefault(); handleLogout(); } : undefined}
              aria-label={user ? `Log out ${user.name}` : "Log in"}
              title={user ? "Log out" : "Log in"}
              className="hidden h-11 w-11 place-items-center rounded-full text-xl text-ink transition-colors duration-150 hover:bg-mint sm:grid"
            >
              {user ? (
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              ) : (
                <FiUser aria-hidden />
              )}
            </NextLink>

            <NextLink
              href={cartHref}
              aria-label={`Cart, ${cartCount} items`}
              className="relative grid h-11 w-11 place-items-center rounded-full text-xl text-ink transition-colors duration-150 hover:bg-mint"
            >
              <FiShoppingBag aria-hidden />
              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-brand-600 px-1 text-[12px] font-bold tabular-nums text-white">
                  {cartCount}
                </span>
              )}
            </NextLink>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-full text-2xl text-ink transition-colors duration-150 hover:bg-mint xl:hidden"
            >
              {menuOpen ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
            </button>
          </div>
        </div>

        <nav aria-label="Categories" className="hidden border-y border-brand-100 bg-white lg:block">
          <ul className="page-x flex h-12 items-center gap-8 text-[14px] font-medium text-ink-soft">
            {categories.map((c) => (
              <li key={c}>
                <NextLink href={`/shop?q=${encodeURIComponent(c)}`} className="transition-colors duration-150 hover:text-brand-700">
                  {c}
                </NextLink>
              </li>
            ))}
            <li className="ml-auto">
              <NextLink href="/shop" className="font-semibold text-brand-700 hover:underline">
                Offers up to 30% off
              </NextLink>
            </li>
          </ul>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.24, ease: EASE_OUT } }}
              exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_OUT } }}
              style={{ top: panelTop }}
              className="fixed inset-x-0 bottom-0 overflow-y-auto overscroll-contain bg-brand-900 text-white xl:hidden"
            >
              <nav aria-label="Mobile" className="page-x flex min-h-full flex-col py-8 pb-[calc(2rem+env(safe-area-inset-bottom))]">
                <ul className="space-y-1">
                  {[...navLinks, { href: cartHref, label: `Cart${cartCount ? ` (${cartCount})` : ""}` }].map((link) => (
                    <li key={link.href}>
                      <NextLink
                        href={link.href}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={`block py-3 font-display text-4xl font-semibold tracking-tight ${
                          isActive(link.href) ? "text-lime" : "text-white"
                        }`}
                      >
                        {link.label}
                      </NextLink>
                    </li>
                  ))}
                </ul>

                <p className="mt-10 text-sm font-semibold uppercase tracking-wider text-white/60">Shop by category</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <li key={c}>
                      <NextLink
                        href={`/shop?q=${encodeURIComponent(c)}`}
                        className="inline-flex h-10 items-center rounded-full border border-white/20 px-4 text-[15px] text-white/90"
                      >
                        {c}
                      </NextLink>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto grid gap-3 pt-10">
                  <NextLink
                    href="/contact"
                    className="flex h-14 items-center justify-center gap-2 rounded-full bg-lime text-[16px] font-semibold text-brand-950 active:scale-[0.98]"
                  >
                    <FiPhoneCall aria-hidden /> Talk to a pharmacist
                  </NextLink>
                  {user ? (
                    <button
                      onClick={handleLogout}
                      className="h-14 rounded-full border border-white/25 text-[16px] font-semibold text-white active:scale-[0.98]"
                    >
                      Log out ({user.name})
                    </button>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <NextLink href="/login" className="grid h-14 place-items-center rounded-full border border-white/25 text-[16px] font-semibold text-white active:scale-[0.98]">
                        Log in
                      </NextLink>
                      <NextLink href="/signup" className="grid h-14 place-items-center rounded-full bg-white text-[16px] font-semibold text-brand-900 active:scale-[0.98]">
                        Sign up
                      </NextLink>
                    </div>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
