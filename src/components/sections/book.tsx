import Image from "next/image";
import { book } from "@/content/book";
import { bookQuote, listen } from "@/content/highlights";
import { freeDownload } from "@/content/resources";
import { shanti } from "@/content/shanti";
import { Arrow, ArrowLink, Bento, Button, Quote, Tile } from "../ui";
import { PhotoTile } from "./photo-tile";

export function BookSection() {
  return (
    <Bento id="book" label="Prem’s book and the Shanti Carlisi Educational Fund" className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
      <Tile className="grid items-start gap-[5px] sm:col-span-2 sm:grid-cols-[auto_minmax(0,1fr)] lg:col-span-7">
        <Image src={book.cover.image} alt={book.cover.alt} sizes="13rem" className="h-auto w-40 sm:w-44 lg:w-52" />
        <div className="flex flex-col gap-[5px]">
          <h2 className="text-h2">
            Prem’s book: <span className="italic">The Only Way Out is In</span>
          </h2>
          <p>{book.subtitle}</p>
          <Quote text={bookQuote.quote} name={bookQuote.name} source={bookQuote.role} size="small" className="border-l-2 border-indigo/40 pl-[5px]" />
        </div>
      </Tile>

      <PhotoTile
        image={shanti.hero.image}
        alt={shanti.hero.alt}
        sizes="(min-width: 1024px) 40vw, 100vw"
        position="50% 35%"
        className="aspect-[16/10] sm:col-span-2 lg:col-span-5 lg:aspect-auto"
      />

      <Tile className="lg:col-span-4">
        <h3 className="text-h3">Buy the book</h3>
        <ul className="mt-[5px] divide-y divide-line">
          {[...book.editions, { store: "Audiobook", format: "Amazon", price: "", href: book.audiobook.href }].map((e) => (
            <li key={e.href}>
              <a href={e.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-11 items-center justify-between gap-[5px]">
                <span>
                  <span className="text-ink">{e.store}</span> <span className="text-muted">· {e.format}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <span className="flex items-center gap-[5px] font-medium tabular-nums text-indigo">
                  {e.price}
                  <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Tile>

      <Tile className="flex flex-col gap-[5px] lg:col-span-3">
        <h3 className="text-h3">{freeDownload.heading}</h3>
        <ArrowLink href={freeDownload.href} className="self-start">
          Free download
        </ArrowLink>
        <h3 className="border-t border-line pt-[5px] text-h3">Watch &amp; listen</h3>
        <div className="flex flex-wrap gap-x-[5px]">
          <ArrowLink href={listen.youtube} className="pr-[5px]">
            YouTube
          </ArrowLink>
          <ArrowLink href={listen.spotify}>Podcast</ArrowLink>
        </div>
      </Tile>

      <Tile tone="indigo" className="flex flex-col gap-[5px] sm:col-span-2 lg:col-span-5">
        <h3 className="text-h3">{shanti.title}</h3>
        <p>{shanti.summary}</p>
        <Button href={shanti.donate.cta.href} variant="light" className="self-start">
          Donate
        </Button>
      </Tile>
    </Bento>
  );
}
