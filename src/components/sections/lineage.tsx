import Image from "next/image";
import { aboutUs } from "@/content/about";
import { images } from "@/content/images";
import { lineage } from "@/content/lineage";
import { LineageStrip } from "../lineage-strip";
import { Bento, Tile } from "../ui";

export function LineageSection() {
  return (
    <Bento id="lineage" label="Lineage" className="grid-cols-1 lg:grid-cols-12">
      <Tile tone="ink" className="flex flex-col gap-[5px] lg:col-span-3">
        <h2 className="text-h2">The traditional system</h2>
        <p>{aboutUs.lineage[0]}</p>
        <figure className="flex flex-col gap-[5px]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-control)]">
            <Image src={images.withJois} alt="Prem and Radha with Manju and Sathu Jois" fill placeholder="blur" sizes="(min-width: 1024px) 22vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="text-caption text-white/70">Prem and Radha with Manju &amp; Sathu Jois</figcaption>
        </figure>
      </Tile>
      <Tile flush className="lg:col-span-9">
        <LineageStrip moments={lineage} heading={<h3 className="text-h3">1975 to today</h3>} />
      </Tile>
    </Bento>
  );
}
