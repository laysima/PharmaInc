import NextLink from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { FiChevronRight } from "react-icons/fi";

/* Shared look for the pharmacy green + lime design. Pages compose these instead of re-inventing them. */

const pressable = "transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

export const btn = {
  primary: `inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 px-6 text-[15px] font-semibold text-white hover:bg-brand-700 ${pressable}`,
  lime: `inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 text-[15px] font-semibold text-brand-950 hover:bg-lime-deep ${pressable}`,
  outline: `inline-flex h-12 items-center justify-center gap-2 rounded-full border border-brand-200 bg-white px-6 text-[15px] font-semibold text-brand-800 hover:bg-brand-50 ${pressable}`,
  dark: `inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-950 px-6 text-[15px] font-semibold text-white hover:bg-brand-900 ${pressable}`,
  icon: `grid h-10 w-10 place-items-center rounded-full bg-brand-50 text-brand-800 hover:bg-brand-100 ${pressable}`,
};

export const field = {
  label: "mb-2 block text-[15px] font-semibold text-brand-950",
  input:
    "h-12 w-full rounded-2xl border border-brand-100 bg-mint px-4 text-ink placeholder:text-ink-soft/70 transition-colors duration-150 focus:border-brand-500 focus:bg-white focus:outline-none",
  textarea:
    "w-full rounded-2xl border border-brand-100 bg-mint px-4 py-3 text-ink placeholder:text-ink-soft/70 transition-colors duration-150 focus:border-brand-500 focus:bg-white focus:outline-none",
  help: "mt-1.5 text-[13px] text-ink-soft",
  error: "mt-1.5 text-[13px] font-medium text-red-600",
};

export const card = "rounded-[2rem] bg-white ring-1 ring-brand-100";

export function formatGHS(value: number) {
  return Number(value || 0).toLocaleString("en-GH", { style: "currency", currency: "GHS" });
}

/** Turns API names like "PARACETAMOL_500MG" into "Paracetamol 500mg". */
export function formatName(name?: string) {
  if (!name) return "";
  return name
    .replace(/_/g, " ")
    .replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    // Keep short joining words lowercase ("Cough and Cold", not "Cough And Cold").
    .replace(/(?!^)\b(And|Of|For|With|Or|The)\b/g, (w) => w.toLowerCase());
}

type Crumb = { label: string; href?: string };

/** Mint page banner: breadcrumb, eyebrow, big title, optional photo on the right. */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  text,
  image,
  imageAlt = "",
  children,
}: {
  crumbs?: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-mint">
      <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime/60 sm:h-96 sm:w-96" />
      <div
        className={`page-x relative grid items-center gap-10 py-10 sm:py-14 lg:py-16 ${
          image ? "lg:grid-cols-[1.1fr_1fr] lg:gap-16" : ""
        }`}
      >
        <div>
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-ink-soft">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    {c.href ? (
                      <NextLink href={c.href} className="font-medium text-brand-700 hover:underline">
                        {c.label}
                      </NextLink>
                    ) : (
                      <span aria-current="page">{c.label}</span>
                    )}
                    {i < crumbs.length - 1 && <FiChevronRight aria-hidden className="text-ink-soft/60" />}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {eyebrow && <span className="eyebrow bg-white">{eyebrow}</span>}
          <h1 className={`font-display text-4xl font-bold leading-[1.04] tracking-tight text-brand-950 sm:text-5xl xl:text-6xl ${eyebrow ? "mt-5" : ""}`}>
            {title}
          </h1>
          {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{text}</p>}
          {children}
        </div>
        {image && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] shadow-float lg:aspect-[5/4]">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
