"use client";
import { useState } from "react";
import { FiMapPin, FiPhone, FiMail, FiClock, FiHeadphones, FiCheckCircle, FiSend } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import Reveal from "../components/ui/Reveal";
import { PageHeader, btn, field } from "../components/ui/kit";

const contactOptions = [
  { icon: FiMapPin, title: "Visit us", lines: ["P.O. Box CT6924", "Cantonments, Accra"] },
  { icon: FiPhone, title: "Call us", lines: ["+233 50 924 6726"], href: "tel:+233509246726" },
  { icon: FiMail, title: "Email us", lines: ["opokoi89@gmail.com"], href: "mailto:opokoi89@gmail.com" },
  { icon: FiClock, title: "Working hours", lines: ["Mon – Sat: 8:00 – 22:00", "Sunday: Holiday"] },
  { icon: FaWhatsapp, title: "WhatsApp", lines: ["Chat with our team"], href: "https://wa.me/233509246726" },
  { icon: FiHeadphones, title: "24/7 support", lines: ["Our team is always on call"], href: "/support" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact us"
        title={
          <>
            We&apos;re here <span className="text-brand-600">whenever</span> you need us
          </>
        }
        text="Whether it's a question about an order or you just want to talk to a pharmacist, reach us any way that's easiest for you."
        image="/images/support-agent.jpg"
        imageAlt="A smiling PharmaInc support agent with a headset"
      />

      <section className="page-x py-12 sm:py-20">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {contactOptions.map((option) => {
            const inner = (
              <>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lime text-xl text-brand-950">
                  <option.icon aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-xl font-bold text-brand-950">{option.title}</span>
                  {option.lines.map((line) => (
                    <span key={line} className="block text-[15px] text-ink-soft">
                      {line}
                    </span>
                  ))}
                </span>
              </>
            );
            const cls = "flex h-full items-start gap-4 rounded-[1.75rem] bg-mint p-6 transition-colors duration-150";
            return (
              <li key={option.title}>
                {option.href ? (
                  <a
                    href={option.href}
                    {...(option.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className={`${cls} hover:bg-brand-100`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="page-x grid gap-8 pb-20 sm:pb-24 lg:grid-cols-[1.4fr_1fr] lg:gap-12 lg:pb-28">
        <Reveal className="rounded-[2rem] p-6 ring-1 ring-brand-100 sm:p-10">
          <span className="eyebrow">Get in touch</span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-brand-950">Send us a message</h2>
          <p className="mt-3 text-ink-soft">We usually reply within a few hours.</p>

          {submitted ? (
            <div className="mt-8 flex items-start gap-4 rounded-3xl bg-mint p-6" role="status">
              <FiCheckCircle aria-hidden className="mt-0.5 shrink-0 text-2xl text-brand-600" />
              <p className="text-brand-950">Thanks — we&apos;ve received your message and will be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className={field.label}>Name</label>
                <input id="c-name" required autoComplete="name" placeholder="Your name" className={field.input} />
              </div>
              <div>
                <label htmlFor="c-phone" className={field.label}>Phone number</label>
                <input id="c-phone" required type="tel" autoComplete="tel" placeholder="+233…" className={field.input} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-email" className={field.label}>Email</label>
                <input id="c-email" required type="email" autoComplete="email" placeholder="you@email.com" className={field.input} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="c-msg" className={field.label}>How can we help?</label>
                <textarea id="c-msg" required rows={5} placeholder="Tell us about your order or question" className={field.textarea} />
              </div>
              <button type="submit" className={`${btn.primary} h-14 text-[16px] sm:col-span-2`}>
                <FiSend aria-hidden /> Send message
              </button>
            </form>
          )}
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col justify-between gap-8 overflow-hidden rounded-[2rem] bg-brand-900 p-8 text-white sm:p-10">
          <div>
            <span className="eyebrow bg-white/10 text-lime">Need help now?</span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight">Speak to a pharmacist straight away</h2>
            <p className="mt-3 text-white/80">
              For urgent questions about a medicine, message us on WhatsApp — our team is on call.
            </p>
          </div>
          <div className="grid gap-3">
            <a href="https://wa.me/233509246726" target="_blank" rel="noreferrer" className={`${btn.lime} h-14 text-[16px]`}>
              <FaWhatsapp aria-hidden /> Chat on WhatsApp
            </a>
            <a
              href="/support"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/25 text-[16px] font-semibold text-white hover:bg-white/10"
            >
              Visit the help centre
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
