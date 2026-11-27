"use client";
import { useEffect, useState } from "react";
import NextLink from "next/link";
import Image from "next/image";
import { FiArrowUp, FiMapPin, FiClock } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";
import ChatbotLauncher from "./ChatbotLauncher";

const linkColumns = [
  {
    title: "Shop",
    links: [
      { label: "Pain relief", href: "/shop?q=Pain%20relief" },
      { label: "Cough & cold", href: "/shop?q=Cough" },
      { label: "Vitamins", href: "/shop?q=Vitamins" },
      { label: "Skin care", href: "/shop?q=Skin%20care" },
      { label: "All products", href: "/shop" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "/login" },
      { label: "Create account", href: "/signup" },
      { label: "Your cart", href: "/shop/identifier/cart" },
    ],
  },
];

const socials = [
  { label: "Facebook", icon: FaFacebookF },
  { label: "Instagram", icon: FaInstagram },
  { label: "X (Twitter)", icon: FaXTwitter },
  { label: "YouTube", icon: FaYoutube },
];

export const Footer = () => {
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const checkScroll = () => setShowScrollButton(window.scrollY > 700);
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-brand-950 text-white">
      <div className="page-x grid grid-cols-1 gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Image src="/pharmainc.svg" alt="PharmaInc" width={170} height={35} className="h-8 w-auto brightness-0 invert" />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/70">
            Your neighbourhood pharmacy, online. Genuine medicines, licensed pharmacists and
            same-day delivery across Accra.
          </p>

          <form onSubmit={handleSubscribe} className="mt-8 max-w-sm">
            <label htmlFor="newsletter" className="text-[15px] font-semibold">
              Get refill reminders &amp; offers
            </label>
            <div className="mt-3 flex gap-2 rounded-full bg-white/10 p-1.5 focus-within:ring-2 focus-within:ring-lime">
              <input
                id="newsletter"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="h-11 min-w-0 flex-1 bg-transparent pl-4 text-white placeholder:text-white/[0.45] focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 shrink-0 rounded-full bg-lime px-5 text-[15px] font-semibold text-brand-950 transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                Subscribe
              </button>
            </div>
            <p className="mt-2 text-[13px] text-white/[0.55]" aria-live="polite">
              {subscribed ? "Thanks — you're on the list." : "No spam. Unsubscribe any time."}
            </p>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-5">
          {linkColumns.map((col) => (
            <div key={col.title}>
              <p className="text-[15px] font-semibold">{col.title}</p>
              <ul className="mt-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <NextLink
                      href={link.href}
                      className="flex min-h-[44px] items-center text-[15px] text-white/70 transition-colors duration-150 hover:text-lime"
                    >
                      {link.label}
                    </NextLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3">
          <p className="text-[15px] font-semibold">Visit us</p>
          <ul className="mt-5 space-y-4 text-[15px] text-white/75">
            <li className="flex gap-3">
              <FiMapPin aria-hidden className="mt-1 shrink-0 text-lime" />
              P.O. Box CT6924, Cantonments, Accra
            </li>
            <li className="flex gap-3">
              <FiClock aria-hidden className="mt-1 shrink-0 text-lime" />
              Pharmacists on call 24/7
            </li>
          </ul>
          <ul className="mt-6 flex gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href="#"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white/[0.85] transition-colors duration-150 hover:bg-lime hover:text-brand-950"
                >
                  <s.icon aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="page-x flex flex-col gap-3 py-6 pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-[13px] text-white/[0.55] sm:flex-row sm:items-center sm:justify-between sm:pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:pr-44">
          <p>&copy; {new Date().getFullYear()} PharmaInc. All rights reserved.</p>
          <p>We accept Mobile Money · Visa · Mastercard</p>
        </div>
      </div>

      <ChatbotLauncher floating />

      {showScrollButton && (
        <button
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-[88px] z-50 grid h-12 w-12 place-items-center rounded-full bg-white text-brand-900 shadow-float transition-transform duration-150 ease-out active:scale-[0.95]"
        >
          <FiArrowUp aria-hidden />
        </button>
      )}
    </footer>
  );
};

export default Footer;
