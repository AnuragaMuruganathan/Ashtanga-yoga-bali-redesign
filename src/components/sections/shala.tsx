import { home } from "@/content/about";
import { shala } from "@/content/highlights";
import { images } from "@/content/images";
import { LiteYouTube } from "../media";
import { Bento, ChipList, Fact, Tile } from "../ui";
import { PhotoTile } from "./photo-tile";

export function ShalaSection() {
  return (
    <Bento id="shala" label="The shala" className="grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto]">
      {/* Landscape photo in a landscape cell: its height comes from the text and video beside it. */}
      <PhotoTile
        image={images.group2026}
        alt="Prem and Radha with their students in the AYBRC shala, 2026"
        sizes="(min-width: 1024px) 58vw, 100vw"
        position="50% 45%"
        className="aspect-[4/3] lg:col-span-7 lg:row-span-2 lg:aspect-auto"
      />

      <Tile className="flex flex-col gap-[5px] lg:col-span-5">
        <h2 className="text-h2">Our shala</h2>
        <p className="text-lede">{shala.text}</p>
        <p className="border-t border-line pt-[5px]">{shala.method}</p>
      </Tile>

      {/* Desktop: the video takes whatever height the text leaves, so the section stays one screen. */}
      <Tile flush className="aspect-video lg:col-span-5 lg:aspect-auto lg:min-h-32">
        <LiteYouTube id={home.video.id} title={home.video.title} poster={images.pradha} fill />
      </Tile>

      <Tile tone="mist" className="lg:col-span-7">
        <ul className="grid gap-[5px] sm:grid-cols-3">
          {shala.facts.map((f) => (
            <li key={f.big} className="sm:border-l sm:border-indigo/20 sm:pl-[5px] sm:first:border-l-0 sm:first:pl-0">
              <Fact big={f.big}>{f.text}</Fact>
            </li>
          ))}
        </ul>
      </Tile>

      <Tile tone="ink" className="flex flex-col gap-[5px] lg:col-span-5">
        <p className="font-display text-quote text-white">{home.mission}</p>
        <ChipList items={shala.studies} tone="dark" />
      </Tile>
    </Bento>
  );
}
