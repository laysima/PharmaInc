import Image from "next/image";
import type { ReactNode } from "react";
import { FiCheck } from "react-icons/fi";

const perks = ["Order genuine medicines in minutes", "Track every delivery across Accra", "Refill reminders so you never run out"];

/** Split layout for login / signup / password reset: form on the left, pharmacy photo on the right. */
export default function AuthShell({
  title,
  subtitle,
  children,
  image = "/images/pharmacist-tablet.jpg",
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  image?: string;
}) {
  return (
    <section className="grid min-h-[calc(100svh-7rem)] lg:grid-cols-2">
      <div className="page-x flex items-center justify-center bg-white py-12 sm:py-16">
        <div className="w-full max-w-md">
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-brand-950 sm:text-5xl">{title}</h1>
          {subtitle && <p className="mt-3 text-lg text-ink-soft">{subtitle}</p>}
          <div className="mt-9">{children}</div>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-brand-900 lg:block">
        <Image src={image} alt="" fill priority sizes="50vw" className="object-cover object-top" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-white xl:p-16">
          <p className="max-w-md font-display text-4xl font-bold leading-tight">Your pharmacy, in your pocket.</p>
          <ul className="mt-6 space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[16px] text-white/90">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-brand-950">
                  <FiCheck aria-hidden strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
