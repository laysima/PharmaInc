/**
 * The PharmaInc cross, drawn from the same paths and colors as public/pharmainc.svg
 * (without the wordmark) so it can sit inline in badges and avatars.
 */
export default function LogoMark({ className = "h-5 w-5", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 97.09 105.25" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path fill="#23905A" d="m48.54,105.25c-8.01,0-14.5-6.49-14.5-14.5v-23.63H14.5c-8.01,0-14.5-6.49-14.5-14.5s6.49-14.5,14.5-14.5h34.04c8.01,0,14.5,6.49,14.5,14.5v38.13c0,8.01-6.49,14.5-14.5,14.5Z" />
      <path fill="#0F5D39" d="m82.59,67.13h-34.04c-8.01,0-14.5-6.49-14.5-14.5V14.5c0-8.01,6.49-14.5,14.5-14.5s14.5,6.49,14.5,14.5v23.63h19.54c8.01,0,14.5,6.49,14.5,14.5s-6.49,14.5-14.5,14.5Z" />
      <path fill="#C8F169" d="m63.04,52.63v14.5h-14.5c-8.01,0-14.5-6.49-14.5-14.5v-14.5h14.5c8.01,0,14.5,6.5,14.5,14.5Z" />
    </svg>
  );
}
