import { faqShort, travel } from "@/content/highlights";
import { images } from "@/content/images";
import { FaqList } from "../faq-list";
import { Bento, Button, ChipList, Tile } from "../ui";
import { PhotoTile } from "./photo-tile";

export function FaqTravelSection() {
  return (
    <Bento id="faq" label="Frequently asked questions and travel" className="grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
      <Tile className="flex flex-col gap-[5px] lg:col-span-7 lg:row-span-2">
        <h2 className="text-h2">Frequently asked questions</h2>
        <FaqList items={faqShort} />
      </Tile>

      <Tile tone="indigo" className="flex flex-col gap-[5px] lg:col-span-5">
        <h3 className="text-h3">{travel.title}</h3>
        <p>{travel.lead}</p>
        <ul className="tick-list [&>li]:before:bg-white">
          {travel.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="flex flex-col gap-[5px] border-t border-white/20 pt-[5px]">
          <h4 className="font-display text-[1.15rem]">About Bali</h4>
          <ChipList items={travel.bali} tone="dark" />
        </div>
        <Button href={travel.whatsapp.href} variant="light" className="self-start">
          {travel.whatsapp.label}
        </Button>
      </Tile>

      {/* Fills whatever height the questions leave beside the travel tile. */}
      <PhotoTile
        image={images.shuttleCrew}
        alt="Radha, Eddie Nyoman, Sana and Prem, the AYBRC crew"
        sizes="(min-width: 1024px) 40vw, 100vw"
        position="50% 35%"
        className="aspect-[16/9] lg:col-span-5 lg:aspect-auto"
      />
    </Bento>
  );
}
