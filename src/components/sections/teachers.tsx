import Image, { type StaticImageData } from "next/image";
import { home } from "@/content/about";
import { endorsement, teacherPoints } from "@/content/highlights";
import { images } from "@/content/images";
import { prem, radha } from "@/content/teachers";
import { Bento, Quote, Tile } from "../ui";
import { PhotoTile } from "./photo-tile";

/** Name and highlights; on phones the portrait sits beside the name at its real size. */
type Teacher = { name: string; portrait: { image: StaticImageData; alt: string } };

function Bio({ teacher, points, className }: { teacher: Teacher; points: string[]; className?: string }) {
  return (
    <Tile className={className}>
      <div className="flex items-center gap-[5px]">
        <Image
          src={teacher.portrait.image}
          alt={teacher.portrait.alt}
          sizes="64px"
          className="size-16 shrink-0 rounded-[var(--radius-control)] object-cover sm:hidden"
        />
        <h3 className="text-h3">{teacher.name}</h3>
      </div>
      <ul className="tick-list mt-[5px]">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </Tile>
  );
}

export function TeachersSection() {
  return (
    <Bento id="teachers" label="Prem and Radha" className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
      <Tile className="flex flex-col gap-[5px] sm:col-span-2 lg:col-span-4">
        <h2 className="text-h2">{home.teachersHeading}</h2>
        <p className="font-display text-lede text-indigo">{home.teachersLede}</p>
        <p>Where you get to do research on who you are by stepping inside the laboratory of your brilliant body-mind.</p>
      </Tile>

      <PhotoTile
        image={prem.portrait.image}
        alt={prem.portrait.alt}
        sizes="(min-width: 1024px) 17vw, 50vw"
        position="50% 30%"
        className="hidden aspect-square sm:block lg:col-span-2 lg:aspect-auto"
      />
      <Bio teacher={prem} points={teacherPoints.prem} className="lg:col-span-3" />

      <PhotoTile
        image={images.premBack}
        alt="Prem in the shala at Ashtanga Yoga Bali Research Center. Photograph by Viktor Bentley"
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        position="50% 40%"
        className="aspect-[4/5] lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-1 lg:aspect-auto"
      />

      <Tile tone="indigo" className="lg:col-span-4 lg:row-start-2">
        <Quote text={endorsement.quote} name={endorsement.name} source={endorsement.role} tone="dark" />
      </Tile>

      <PhotoTile
        image={radha.portrait.image}
        alt={radha.portrait.alt}
        sizes="(min-width: 1024px) 17vw, 50vw"
        position="50% 30%"
        className="hidden aspect-square sm:block lg:col-span-2 lg:row-start-2 lg:aspect-auto"
      />
      <Bio teacher={radha} points={teacherPoints.radha} className="lg:col-span-3 lg:row-start-2" />
    </Bento>
  );
}
