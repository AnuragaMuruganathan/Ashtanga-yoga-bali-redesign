import { home } from "@/content/about";
import { hero } from "@/content/highlights";
import { images } from "@/content/images";
import { site } from "@/content/site";
import { ArrowLink, Bento, Button, Fact, Tile } from "../ui";
import { PhotoTile } from "./photo-tile";

/**
 * Intro and facts set the height on desktop; the photo fills the rest, so no
 * tile is stretched beyond its content.
 */
export function HeroSection() {
  return (
    <Bento id="top" label="Welcome" className="grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
      <Tile className="flex flex-col gap-[5px] lg:col-span-5 lg:row-start-1">
        <h1 className="rise-in text-display">{site.name}</h1>
        <p className="rise-in font-display text-[clamp(1.35rem,1.2rem+0.6vw,1.8rem)] italic leading-tight text-indigo [--delay:120ms]">
          {site.tagline}
        </p>
        <p className="rise-in text-lede [--delay:200ms]">{home.vision}</p>
        <div className="rise-in flex flex-wrap items-center gap-[5px] [--delay:280ms]">
          <Button href="#apply">Apply to practice</Button>
          <ArrowLink href="#programs" className="px-[5px]">
            Upcoming programs
          </ArrowLink>
        </div>
      </Tile>

      <PhotoTile
        image={images.shalaPractice}
        alt="Students practicing Ashtanga yoga in the open-air jungle shala at AYBRC"
        preload
        reveal
        sizes="(min-width: 1024px) 58vw, 100vw"
        imgClassName="object-[38%_50%] lg:object-[46%_50%]"
        className="aspect-[4/3] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:aspect-auto"
      />

      <Tile tone="mist" className="lg:col-span-5 lg:row-start-2">
        <ul className="grid gap-[5px] sm:grid-cols-2">
          <li>
            <Fact big={hero.facts.experience.big}>{hero.facts.experience.text}</Fact>
          </li>
          <li>
            <Fact big={hero.facts.place.big}>{hero.facts.place.text}</Fact>
          </li>
        </ul>
      </Tile>
    </Bento>
  );
}
