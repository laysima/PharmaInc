"use client";
import Image from "next/image";
import NextLink from "next/link";
import { FiShield, FiTruck, FiLock, FiArrowRight, FiCheck, FiUser, FiUsers } from "react-icons/fi";
import { PiPrescriptionBold, PiStethoscopeBold } from "react-icons/pi";
import Reveal from "../components/ui/Reveal";
import Counter from "../components/ui/Counter";
import { PageHeader, btn } from "../components/ui/kit";

const stats = [
  { value: 587, suffix: "+", label: "Medicines & health products" },
  { value: 123, suffix: "+", label: "Professional staff" },
  { value: 40, suffix: "+", label: "Doctor specialists" },
];

const values = [
  { icon: FiShield, title: "Genuine medicines", text: "Sourced from licensed suppliers and stored the way they should be." },
  { icon: PiPrescriptionBold, title: "Licensed pharmacists", text: "Every order is reviewed by a real pharmacist before it ships." },
  { icon: FiTruck, title: "Same-day delivery", text: "Your medicines at your door across Accra — no waiting in line." },
  { icon: FiLock, title: "Private & secure", text: "Your health information stays between you and your care team." },
];

const personas = [
  {
    icon: FiUser,
    tint: "bg-mint",
    eyebrow: "For patients",
    title: "Care that fits around your life",
    description:
      "Order prescriptions in minutes, track every delivery, and get reminders so you never miss a dose — all from your phone.",
    points: ["Same-day delivery across Accra", "Automatic refill reminders", "Licensed pharmacists on call"],
  },
  {
    icon: FiUsers,
    tint: "bg-lime-soft",
    eyebrow: "For caregivers",
    title: "Manage care for the people you love",
    description:
      "Coordinate medications for family members, keep a shared history, and get alerted the moment something needs attention.",
    points: ["Manage multiple profiles in one account", "Shared order and refill history", "Priority support for urgent needs"],
  },
  {
    icon: PiStethoscopeBold,
    tint: "bg-[#E8F2FC]",
    eyebrow: "For our pharmacists",
    title: "Tools built for real pharmacy workflows",
    description:
      "Every order is reviewed by a licensed pharmacist before it ships, backed by tools that make verification fast and accurate.",
    points: ["Full prescription verification workflow", "Direct line to patients for clarifications", "Real-time inventory across every order"],
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About PharmaInc"
        title={
          <>
            Excellent medical professionals with <span className="text-brand-600">significant experience</span>
          </>
        }
        text="PharmaInc connects you with licensed pharmacists and same-day delivery, so getting the care you need never means waiting in line. Every order is reviewed by a real pharmacist before it ships."
        image="/images/team.jpg"
        imageAlt="The PharmaInc pharmacy team"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <NextLink href="/shop" className={`${btn.primary} h-14 px-7 text-[16px]`}>
            Shop medicines <FiArrowRight aria-hidden />
          </NextLink>
          <NextLink href="/contact" className={`${btn.outline} h-14 px-7 text-[16px]`}>
            Contact us
          </NextLink>
        </div>
      </PageHeader>

      {/* Story + stats */}
      <section className="page-x grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]">
          <Image
            src="/images/pharmacist-shelves.jpg"
            alt="A PharmaInc pharmacist arranging medicines on the shelves"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </Reveal>
        <Reveal delay={0.08}>
          <span className="eyebrow">Our pharmacy</span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-brand-950 sm:text-5xl">
            A real pharmacy in Cantonments — and online.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Walk in or shop online: the same pharmacists, the same genuine stock and the same care either way. We
            combine a neighbourhood pharmacy with fast delivery so that the medicine you need is never far away.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((s) => (
              <li key={s.label} className="rounded-3xl bg-mint p-5">
                <p className="font-display text-4xl font-bold text-brand-700">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-[14px] text-ink-soft">{s.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Values */}
      <section className="bg-brand-900 py-20 text-white sm:py-24 lg:py-28">
        <div className="page-x">
          <Reveal className="max-w-2xl">
            <span className="eyebrow bg-white/10 text-lime">What we stand for</span>
            <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              Four promises on every order
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} className="h-full">
                <div className="h-full rounded-[2rem] bg-white/[0.06] p-7 ring-1 ring-white/10">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime text-2xl text-brand-950">
                    <v.icon aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/75">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="page-x py-16 sm:py-24 lg:py-28">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Built for everyone in the loop</span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-brand-950 sm:text-5xl">
            Whoever you&apos;re caring for, we&apos;ve got you covered
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {personas.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <article className={`flex h-full flex-col rounded-[2rem] ${p.tint} p-8 lg:p-10`}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-2xl text-brand-600 shadow-sm">
                  <p.icon aria-hidden />
                </span>
                <p className="mt-6 text-[14px] font-semibold uppercase tracking-wider text-brand-700">{p.eyebrow}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-brand-950">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{p.description}</p>
                <ul className="mt-6 space-y-2.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[15px] text-brand-950">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-600 text-[11px] text-white">
                        <FiCheck aria-hidden strokeWidth={3} />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="page-x pb-16 sm:pb-24 lg:pb-28">
        <Reveal>
          <div className="grid overflow-hidden rounded-[2.5rem] bg-[#C9E86A] lg:grid-cols-2">
            <div className="p-8 sm:p-12 lg:p-16">
              <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-brand-950 sm:text-5xl">
                Questions? Talk to a pharmacist.
              </h2>
              <p className="mt-4 max-w-md text-lg text-brand-950/80">
                Questions about an order, a medication, or anything else — our team will get back to you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <NextLink href="/contact" className={`${btn.dark} h-14 px-7 text-[16px]`}>
                  Send us a message <FiArrowRight aria-hidden />
                </NextLink>
              </div>
            </div>
            <div className="relative min-h-[260px]">
              <Image src="/images/packing-order.jpg" alt="A pharmacist packing a customer's order" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
