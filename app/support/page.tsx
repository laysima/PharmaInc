"use client";
import { useToast } from "@chakra-ui/react";
import NextLink from "next/link";
import { FiMail, FiMapPin, FiPlus, FiSend, FiPackage, FiCreditCard, FiTruck, FiMessageCircle } from "react-icons/fi";
import Reveal from "../components/ui/Reveal";
import ChatbotLauncher from "../components/ChatbotLauncher";
import { PageHeader, btn, field } from "../components/ui/kit";

const topics = [
  { icon: FiPackage, title: "Orders", text: "Track or change an order", href: "#faq" },
  { icon: FiTruck, title: "Delivery", text: "Same-day across Accra", href: "#faq" },
  { icon: FiCreditCard, title: "Payments", text: "Mobile Money & cards", href: "#faq" },
  { icon: FiMessageCircle, title: "Medicine advice", text: "Talk to a pharmacist", href: "/contact" },
];

const faqs = [
  {
    q: "How do I order prescription medicines?",
    a: "Add the medicine to your cart and check out as usual. For prescription medicines, a licensed pharmacist checks your order before it leaves the pharmacy — call or message us if you'd like to share your prescription first.",
  },
  {
    q: "How do I track my order?",
    a: "Log in and open your order history from the clock icon in the header. You'll see the status of every order there.",
  },
  {
    q: "What payment methods are accepted?",
    a: "You can pay securely online with Mobile Money, Visa or Mastercard. Payments are processed by Paystack.",
  },
  {
    q: "How fast is delivery?",
    a: "We deliver the same day across Accra.",
  },
  {
    q: "Can I speak to a pharmacist?",
    a: "Yes — our pharmacists are on call 24/7. Reach them through the Contact page or on WhatsApp.",
  },
];

export default function SupportPage() {
  const toast = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Message sent",
      description: "We've received your message and will get back to you shortly.",
      status: "success",
      duration: 5000,
      isClosable: true,
    });
    e.currentTarget.reset();
  };

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Support" }]}
        eyebrow="Help centre"
        title={
          <>
            How can we <span className="text-brand-600">help</span> today?
          </>
        }
        text="Find quick answers about orders, delivery and payments — or reach our team directly."
        image="/images/couple-home.jpg"
        imageAlt="An older couple at home with their PharmaInc order"
      />

      <section className="page-x py-12 sm:py-20">
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {topics.map((t) => (
            <li key={t.title}>
              <NextLink href={t.href} className="flex h-full flex-col rounded-[1.75rem] bg-mint p-5 transition-colors duration-150 hover:bg-brand-100 sm:p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-xl text-brand-600 shadow-sm">
                  <t.icon aria-hidden />
                </span>
                <span className="mt-5 font-display text-xl font-bold text-brand-950">{t.title}</span>
                <span className="mt-1 text-[15px] text-ink-soft">{t.text}</span>
              </NextLink>
            </li>
          ))}
        </ul>
      </section>

      <section id="faq" className="page-x grid scroll-mt-40 gap-12 pb-20 sm:pb-24 lg:grid-cols-12 lg:gap-16 lg:pb-28">
        <div className="lg:col-span-5">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-brand-950 sm:text-5xl">
            Frequently asked questions
          </h2>
          <ul className="mt-8 space-y-4 text-[15px] text-ink-soft">
            <li className="flex gap-3">
              <FiMail aria-hidden className="mt-1 shrink-0 text-brand-600" />
              <a href="mailto:opokoi89@gmail.com" className="-my-2 inline-block py-2 font-semibold text-brand-800 hover:underline">opokoi89@gmail.com</a>
            </li>
            <li className="flex gap-3">
              <FiMapPin aria-hidden className="mt-1 shrink-0 text-brand-600" />
              P.O. Box CT6924, Cantonments, Accra
            </li>
          </ul>
          <ChatbotLauncher className={`${btn.lime} mt-8`}>
            <FiMessageCircle aria-hidden /> Ask the AI health assistant
          </ChatbotLauncher>
        </div>
        <div className="space-y-3 lg:col-span-7">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-3xl bg-white ring-1 ring-brand-100 open:bg-mint open:ring-0">
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 sm:px-8 [&::-webkit-details-marker]:hidden">
                <span className="text-[17px] font-semibold text-brand-950">{f.q}</span>
                <span
                  aria-hidden
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-50 text-lg text-brand-700 transition-transform duration-200 ease-out group-open:rotate-45 group-open:bg-brand-600 group-open:text-white"
                >
                  <FiPlus />
                </span>
              </summary>
              <p className="px-6 pb-6 text-[16px] leading-relaxed text-ink-soft sm:px-8">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-mint py-16 sm:py-24">
        <Reveal className="page-x mx-auto max-w-3xl">
          <div className="rounded-[2rem] bg-white p-6 shadow-soft sm:p-10">
            <h2 className="font-display text-3xl font-bold text-brand-950 sm:text-4xl">Still need help?</h2>
            <p className="mt-2 text-ink-soft">Send us a message and a member of our team will reply shortly.</p>
            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="s-name" className={field.label}>Your name</label>
                <input id="s-name" required autoComplete="name" className={field.input} />
              </div>
              <div>
                <label htmlFor="s-email" className={field.label}>Your email</label>
                <input id="s-email" type="email" required autoComplete="email" className={field.input} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="s-msg" className={field.label}>Your message</label>
                <textarea id="s-msg" required rows={5} className={field.textarea} />
              </div>
              <button type="submit" className={`${btn.primary} h-14 text-[16px] sm:col-span-2`}>
                <FiSend aria-hidden /> Send message
              </button>
            </form>
          </div>
        </Reveal>
      </section>
    </>
  );
}
