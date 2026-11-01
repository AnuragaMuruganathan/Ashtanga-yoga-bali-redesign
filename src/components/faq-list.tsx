import { Inline } from "./rich-text";

/** Native disclosure list: works without JavaScript and is keyboard accessible. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <details key={item.q} className="group" open={i < 3}>
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-[5px] py-[5px] [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-[clamp(1.1rem,1.04rem+0.3vw,1.3rem)] leading-snug text-ink">{item.q}</h3>
            <span
              aria-hidden="true"
              className="relative size-3.5 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-0.5 before:w-3.5 before:-translate-y-1/2 before:bg-indigo after:absolute after:left-1/2 after:top-0 after:h-3.5 after:w-0.5 after:-translate-x-1/2 after:bg-indigo after:transition-transform after:duration-300 group-open:after:scale-y-0"
            />
          </summary>
          <p className="max-w-[68ch] pb-[5px]">
            <Inline text={item.a} />
          </p>
        </details>
      ))}
    </div>
  );
}
