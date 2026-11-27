"use client";
import { FormEvent, useEffect, useState } from "react";
import NextLink from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { getCookie } from "cookies-next";
import {
  FiArrowRight,
  FiSearch,
  FiShield,
  FiTruck,
  FiMessageCircle,
  FiCheck,
  FiPlus,
  FiPhoneCall,
} from "react-icons/fi";
import { PiPrescriptionBold, PiPillBold, PiMopedBold } from "react-icons/pi";

import Reveal from "./components/ui/Reveal";
import LogoMark from "./components/ui/LogoMark";
import Counter from "./components/ui/Counter";
import ChatbotLauncher from "./components/ChatbotLauncher";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const popularSearches = ["Paracetamol", "Vitamin C", "Cough syrup", "Antiseptic cream"];

const categories = [
  { name: "Pain relief", image: "/panadol.png", bg: "bg-[#E6F4EA]", fit: "contain" },
  { name: "Cough & cold", image: "/koflet_coughMixture.png", bg: "bg-lime-soft", fit: "contain" },
  { name: "Vitamins", image: "/gummies.png", bg: "bg-[#FFF1E2]", fit: "contain" },
  { name: "Skin care", image: "/funbact.rem.png", bg: "bg-[#E8F2FC]", fit: "contain" },
  { name: "Joint support", image: "/sleeve.png", bg: "bg-[#F1ECFA]", fit: "contain" },
  { name: "Wellness", image: "/images/vitamins.jpg", bg: "bg-[#E6F4EA]", fit: "cover" },
];

const services = [
  {
    icon: PiPrescriptionBold,
    title: "Bring us your prescription",
    text: "Share it by chat or phone — a licensed pharmacist checks every order before it leaves the pharmacy.",
    image: "/images/prescription-bag.jpg",
    alt: "A pharmacy bag with medicines and a prescription",
    cta: { label: "Talk to a pharmacist", href: "/contact" },
  },
  {
    icon: PiMopedBold,
    title: "Same-day delivery in Accra",
    text: "Order online and our riders bring your medicines to your door, sealed and on time.",
    image: "/images/delivery-rider.jpg",
    alt: "A delivery rider handing a pharmacy bag to a customer in Accra",
    cta: { label: "Start shopping", href: "/shop" },
  },
  {
    icon: PiPillBold,
    title: "Advice you can trust",
    text: "Ask about dosage, side effects or interactions. Our pharmacists explain it in plain words.",
    image: "/images/consultation.jpg",
    alt: "A pharmacist explaining medication to an elderly customer",
    cta: { label: "Contact the pharmacy", href: "/contact" },
  },
];

const stats = [
  { value: 587, suffix: "+", label: "Medicines & health products" },
  { value: 123, suffix: "+", label: "Professional staff" },
  { value: 40, suffix: "+", label: "Doctor specialists" },
];

const steps = [
  { title: "Find your medicine", text: "Search or browse hundreds of genuine medicines, vitamins and health products." },
  { title: "A pharmacist checks it", text: "Every order is reviewed by a licensed pharmacist — prescriptions included." },
  { title: "Delivered to your door", text: "Same-day delivery across Accra. Pay with Mobile Money or card." },
];

const testimonials = [
  {
    name: "Shakur",
    country: "Ghana",
    image: "/optimized/w1.jpg",
    review:
      "PharmaInc is a game-changer. It's easy to use, fast, and reliable — I can order my medications in a few clicks.",
  },
  {
    name: "Calvin",
    country: "United Kingdom",
    image: "/optimized/m2.jpg",
    review:
      "The interface is intuitive and delivery is always on time. Managing my prescriptions has never been easier.",
  },
  {
    name: "Jessie",
    country: "United States",
    image: "/optimized/m1.jpg",
    review:
      "As someone with chronic health issues, recurring orders and reminders mean I never run out of essentials.",
  },
];

const faqItems = [
  {
    question: "Are your medicines genuine?",
    answer:
      "Yes. We only stock medicines from licensed suppliers, and every order is checked by a licensed pharmacist before it ships.",
  },
  {
    question: "How fast is delivery?",
    answer: "We deliver the same day across Accra. You can follow your order every step of the way.",
  },
  {
    question: "Is a pharmacist available 24 hours?",
    answer: "Yes — our pharmacists are on call 24/7, so you can get advice whenever you need it.",
  },
  {
    question: "Do you offer online consultations?",
    answer: "Yes — online consultations with our medical specialists are available on demand.",
  },
  {
    question: "How can I pay?",
    answer: "Pay securely online with Mobile Money, Visa or Mastercard at checkout.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  text,
  action,
  onTint = false,
}: {
  onTint?: boolean;
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  action?: { label: string; href: string };
}) {
  return (
    <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <span className={`eyebrow ${onTint ? "bg-white" : ""}`}>{eyebrow}</span>
        <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-brand-950 sm:text-5xl">
          {title}
        </h2>
        {text && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{text}</p>}
      </div>
      {action && (
        <NextLink
          href={action.href}
          className="group inline-flex min-h-[44px] items-center gap-2 text-[16px] font-semibold text-brand-700"
        >
          {action.label}
          <FiArrowRight aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-1" />
        </NextLink>
      )}
    </Reveal>
  );
}

function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    router.push(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : "/shop");
  };
  return (
    <form
      onSubmit={submit}
      role="search"
      className="flex items-center gap-2 rounded-full bg-white p-2 shadow-soft ring-1 ring-brand-100 focus-within:ring-2 focus-within:ring-brand-500"
    >
      <FiSearch aria-hidden className="ml-4 shrink-0 text-xl text-brand-600" />
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search for a medicine"
        aria-label="Search medicines"
        enterKeyHint="search"
        className="h-12 min-w-0 flex-1 bg-transparent text-ink placeholder:text-ink-soft/80 focus:outline-none"
      />
      <button
        type="submit"
        className="h-12 shrink-0 rounded-full bg-brand-600 px-6 text-[15px] font-semibold text-white transition-[transform,background-color] duration-150 ease-out hover:bg-brand-700 active:scale-[0.97]"
      >
        Search
      </button>
    </form>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [userName, setUserName] = useState<string | null>(null);

  // Cookie only exists in the browser; read it after mount to keep hydration stable.
  useEffect(() => {
    const raw = getCookie("user");
    setUserName(raw ? JSON.parse(raw).name : null);
  }, []);

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden bg-mint">
        {/* lg+: fill the space under the header (40 + 80 + 48px, plus borders) so the whole hero is visible without scrolling. */}
        <div className="page-x grid items-center gap-8 py-8 sm:gap-12 sm:py-12 lg:min-h-[calc(100svh-172px)] lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-8">
          <div className="order-2 lg:order-1">
            <span className="eyebrow bg-white">
              <LogoMark className="h-4 w-4" /> Licensed pharmacy in Accra
            </span>
            <h1 className="mt-5 lg:short:mt-4 font-display text-[2.4rem] font-bold leading-[1.02] tracking-tight text-brand-950 min-[400px]:text-[2.6rem] sm:text-6xl lg:text-[3.1rem] xl:text-[4rem] 2xl:text-[4.5rem] lg:short:text-[3rem]">
              {userName ? (
                <>
                  Welcome back, <span className="text-brand-600">{userName}.</span>
                </>
              ) : (
                <>
                  Your pharmacy,{" "}
                  <span className="relative inline-block">
                    <span className="relative z-10">delivered</span>
                    <span aria-hidden className="absolute inset-x-0 bottom-[0.08em] -z-0 h-[0.32em] rounded-full bg-lime" />
                  </span>{" "}
                  to your door.
                </>
              )}
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft sm:text-xl lg:short:mt-3 lg:short:text-lg">
              Genuine medicines, vitamins and everyday health essentials — checked by licensed
              pharmacists and delivered the same day.
            </p>

            <div className="mt-7 max-w-xl lg:short:mt-5">
              <HeroSearch />
              <div className="mt-4 flex flex-wrap items-center gap-2 text-[14px]">
                <span className="mr-1 text-ink-soft">Popular:</span>
                {popularSearches.map((s) => (
                  <NextLink
                    key={s}
                    href={`/shop?q=${encodeURIComponent(s)}`}
                    className="inline-flex h-10 items-center rounded-full bg-white px-4 font-medium text-brand-800 ring-1 ring-brand-100 transition-colors duration-150 hover:bg-brand-50"
                  >
                    {s}
                  </NextLink>
                ))}
              </div>
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-7 lg:short:mt-5">
              {[
                { icon: FiShield, label: "100% genuine medicines" },
                { icon: FiTruck, label: "Same-day delivery" },
                { icon: FiMessageCircle, label: "Pharmacists on call 24/7" },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-3 text-[15px] font-medium text-brand-950">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-brand-600 shadow-sm">
                    <item.icon aria-hidden />
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Photo with floating status cards */}
          <div className="relative order-1 mx-auto mb-4 w-full max-w-xl sm:mb-0 lg:order-2 lg:max-w-none">
            <div aria-hidden className="absolute -right-10 -top-10 h-[70%] w-[70%] rounded-full bg-lime/70 blur-[2px]" />
            <div aria-hidden className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-brand-200/60" />
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] shadow-float sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(380px,calc(100svh-16.5rem),680px)]">
              <Image
                src="/images/hero-pharmacist.jpg"
                alt="A smiling pharmacist holding a prescription box at the pharmacy counter"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[50%_20%]"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.5, ease: EASE_OUT } }}
              className="absolute -bottom-6 left-3 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-float sm:-left-6 sm:bottom-10 sm:p-4 sm:pr-6"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-600 text-white sm:h-11 sm:w-11">
                <FiCheck aria-hidden strokeWidth={3} />
              </span>
              <span>
                <span className="block text-[14px] font-semibold text-brand-950 sm:text-[15px]">Prescription checked</span>
                <span className="block text-[13px] text-ink-soft">by a licensed pharmacist</span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.5, ease: EASE_OUT } }}
              className="absolute -right-6 top-10 hidden items-center gap-3 rounded-2xl bg-brand-900 p-4 pr-6 text-white shadow-float sm:flex"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-lime text-brand-950 sm:h-11 sm:w-11">
                <FiTruck aria-hidden />
              </span>
              <span>
                <span className="block text-[14px] font-semibold sm:text-[15px]">Out for delivery</span>
                <span className="block text-[13px] text-white/70">Arriving today</span>
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────── Categories ───────── */}
      <section className="page-x py-16 sm:py-24 lg:py-28">
        <SectionHeading
          eyebrow="Shop by category"
          title="Everything your medicine cabinet needs"
          action={{ label: "View all products", href: "/shop" }}
        />
        {/* Swipeable row on phones, grid from md up. */}
        <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 xl:grid-cols-6 [&::-webkit-scrollbar]:hidden">
          {categories.map((c) => (
            <li key={c.name} className="w-[46%] max-w-[220px] shrink-0 snap-start sm:w-[31%] md:w-auto md:max-w-none">
              <NextLink
                href={`/shop?q=${encodeURIComponent(c.name)}`}
                className={`group flex h-full flex-col overflow-hidden rounded-3xl ${c.bg} transition-transform duration-200 ease-out active:scale-[0.98]`}
              >
                <div className="p-5 pb-0 sm:p-6 sm:pb-0">
                  <p className="font-display text-xl font-bold text-brand-950">{c.name}</p>
                  <p className="mt-1 flex items-center gap-1 text-[14px] font-medium text-brand-700">
                    Shop now
                    <FiArrowRight aria-hidden className="transition-transform duration-200 ease-out group-hover:translate-x-1" />
                  </p>
                </div>
                <div className={`relative mt-4 aspect-square ${c.fit === "cover" ? "mx-5 mb-5 overflow-hidden rounded-2xl sm:mx-6 sm:mb-6" : ""}`}>
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 15vw, (min-width: 768px) 30vw, 45vw"
                    className={`${
                      c.fit === "cover" ? "object-cover" : "object-contain p-6 mix-blend-multiply"
                    } transition-transform duration-500 ease-out group-hover:scale-105`}
                  />
                </div>
              </NextLink>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── Services ───────── */}
      <section className="page-x pb-16 sm:pb-24 lg:pb-28">
        <SectionHeading
          eyebrow="Why PharmaInc"
          title={
            <>
              Healthcare that comes <span className="text-brand-600">to you</span>
            </>
          }
          text="Real pharmacists, real medicines and real people behind every delivery."
        />
        <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-3 lg:gap-8">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white ring-1 ring-brand-100 transition-shadow duration-300 hover:shadow-soft">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl text-brand-600 shadow-sm">
                    <s.icon aria-hidden />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7 lg:p-8">
                  <h3 className="font-display text-2xl font-bold text-brand-950">{s.title}</h3>
                  <p className="mt-3 flex-1 text-[16px] leading-relaxed text-ink-soft">{s.text}</p>
                  <NextLink href={s.cta.href} className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-semibold text-brand-700">
                    {s.cta.label} <FiArrowRight aria-hidden />
                  </NextLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Offers banner ───────── */}
      <section className="page-x pb-16 sm:pb-24 lg:pb-28">
        <Reveal>
          <div className="grid overflow-hidden rounded-[2.5rem] bg-[#C9E86A] lg:grid-cols-2">
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
              <span className="eyebrow w-fit bg-white/70 text-brand-900">This week&apos;s offers</span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-brand-950 sm:text-5xl xl:text-6xl">
                Up to 30% off pain relief &amp; vitamins
              </h2>
              <ul className="mt-7 flex flex-wrap gap-2">
                {["30% off Paracetamol", "20% off Multivitamins", "Koflet cough syrup deal"].map((o) => (
                  <li key={o} className="rounded-full bg-brand-950/10 px-4 py-2 text-[14px] font-semibold text-brand-950">
                    {o}
                  </li>
                ))}
              </ul>
              <NextLink
                href="/shop"
                className="mt-9 inline-flex h-14 w-fit items-center gap-2 rounded-full bg-brand-950 px-7 text-[16px] font-semibold text-white transition-transform duration-150 ease-out active:scale-[0.97]"
              >
                Shop the offers <FiArrowRight aria-hidden />
              </NextLink>
            </div>
            <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-[480px]">
              <Image
                src="/images/pills-lime.jpg"
                alt="Colourful capsules, tablets and medicine bottles"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────── Real pharmacy band ───────── */}
      <section className="relative overflow-hidden">
        <Image
          src="/images/pharmacy-interior.jpg"
          alt="Inside the PharmaInc pharmacy: bright aisles of medicines and a green pharmacy cross"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-950/80 to-brand-950/30" />
        <div className="page-x relative grid gap-12 py-24 text-white sm:py-28 lg:grid-cols-2 lg:py-36">
          <Reveal>
            <span className="eyebrow bg-white/10 text-lime">Visit us in Cantonments</span>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl">
              A real pharmacy, not just a website.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
              Walk in or shop online — the same pharmacists, the same genuine stock, and the same
              care either way.
            </p>
          </Reveal>
          <ul className="grid gap-4 self-end sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {stats.map((s) => (
              <li key={s.label} className="rounded-3xl bg-white/10 p-6 backdrop-blur-sm">
                <p className="font-display text-5xl font-bold text-lime">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-[15px] text-white/80">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── How it works ───────── */}
      <section className="page-x py-16 sm:py-24 lg:py-28">
        <SectionHeading eyebrow="How it works" title="Your medicine in three easy steps" />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <span aria-hidden className="absolute left-7 right-[16%] top-7 hidden h-0.5 bg-brand-100 md:block" />
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <Reveal delay={i * 0.08}>
                <span className="relative grid h-14 w-14 place-items-center rounded-full bg-lime font-display text-2xl font-bold text-brand-950 ring-8 ring-white">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-brand-950">{step.title}</h3>
                <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-ink-soft">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── AI assistant ───────── */}
      <section className="page-x pb-16 sm:pb-24 lg:pb-28">
        <Reveal>
          <div className="grid items-center gap-12 overflow-hidden rounded-[2.5rem] bg-brand-900 p-8 text-white sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <span className="eyebrow bg-white/10 text-lime">AI health assistant</span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
                Not sure what you need?
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
                Describe your symptoms and get guidance in minutes — then speak to one of our
                pharmacists about the right treatment.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ChatbotLauncher className="inline-flex h-14 items-center gap-2 rounded-full bg-lime px-7 text-[16px] font-semibold text-brand-950 transition-transform duration-150 ease-out active:scale-[0.97]">
                  <FiMessageCircle aria-hidden /> Start a symptom check
                </ChatbotLauncher>
                <NextLink
                  href="/contact"
                  className="inline-flex h-14 items-center gap-2 rounded-full border border-white/25 px-7 text-[16px] font-semibold text-white transition-colors duration-150 hover:bg-white/10"
                >
                  <FiPhoneCall aria-hidden /> Talk to a pharmacist
                </NextLink>
              </div>
              <p className="mt-5 text-[13px] text-white/[0.55]">
                For information only — not a diagnosis. In an emergency, call your local emergency number.
              </p>
            </div>

            {/* Sample conversation */}
            <div aria-hidden className="mx-auto w-full max-w-md rounded-[2rem] bg-white p-5 text-ink shadow-float sm:p-6">
              <div className="flex items-center gap-3 border-b border-brand-100 pb-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-mint ring-1 ring-brand-100">
                  <LogoMark className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[15px] font-semibold">PharmaInc assistant</span>
                  <span className="flex items-center gap-1.5 text-[13px] text-brand-600">
                    <span className="h-2 w-2 rounded-full bg-brand-500" /> Online
                  </span>
                </span>
              </div>
              <div className="space-y-3 pt-5 text-[15px] leading-relaxed">
                <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-md bg-mint px-4 py-3">
                  Hi! What symptoms are you having today?
                </p>
                <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-md bg-brand-600 px-4 py-3 text-white">
                  A headache and a mild fever since yesterday.
                </p>
                <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-md bg-mint px-4 py-3">
                  Thanks. A few quick questions so I can guide you…
                </p>
                <div className="flex w-fit gap-1.5 rounded-2xl rounded-tl-md bg-mint px-4 py-4">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400 [animation-delay:300ms]" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────── Testimonials ───────── */}
      <section className="bg-mint py-16 sm:py-24 lg:py-28">
        <div className="page-x">
          <SectionHeading eyebrow="Reviews" title="What our customers say" onTint />
          <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-3 lg:gap-8">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06} className="h-full">
                <figure className="flex h-full flex-col rounded-[2rem] bg-white p-8 shadow-sm lg:p-10">
                  <span aria-hidden className="font-display text-6xl font-bold leading-none text-lime-deep">
                    &ldquo;
                  </span>
                  <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-brand-950">{t.review}</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image src={t.image} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                    <span>
                      <span className="block font-semibold text-brand-950">{t.name}</span>
                      <span className="text-[14px] text-ink-soft">{t.country}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="page-x grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-40">
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-brand-950 sm:text-5xl">
              Questions? We&apos;ve got answers.
            </h2>
            <div className="mt-8 flex items-center gap-4 rounded-3xl bg-mint p-6">
              <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                <Image src="/images/hero-pharmacist.jpg" alt="" fill sizes="64px" className="object-cover object-top" />
              </span>
              <div>
                <p className="font-semibold text-brand-950">Still need help?</p>
                <NextLink href="/contact" className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-brand-700 hover:underline">
                  Send us a message →
                </NextLink>
              </div>
            </div>
          </div>
        </div>
        <ul className="space-y-3 lg:col-span-7">
          {faqItems.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <li key={item.question} className={`rounded-3xl transition-colors duration-200 ${isOpen ? "bg-mint" : "bg-white ring-1 ring-brand-100"}`}>
                <button
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex min-h-[72px] w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-8"
                >
                  <span className="text-[17px] font-semibold text-brand-950">{item.question}</span>
                  <span
                    aria-hidden
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-lg transition-[transform,background-color] duration-200 ease-out ${
                      isOpen ? "rotate-45 bg-brand-600 text-white" : "bg-brand-50 text-brand-700"
                    }`}
                  >
                    <FiPlus />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1, transition: { duration: 0.26, ease: EASE_OUT } }}
                      exit={{ height: 0, opacity: 0, transition: { duration: 0.18, ease: EASE_OUT } }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-[16px] leading-relaxed text-ink-soft sm:px-8">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
