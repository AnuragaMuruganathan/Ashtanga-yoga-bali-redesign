import { reviewExcerpts, shalaVoice, shortVoices } from "@/content/highlights";
import { images } from "@/content/images";
import { Bento, Quote, Tile } from "../ui";
import { PhotoTile } from "./photo-tile";

export function VoicesSection() {
  const [ea, laura, cristine] = reviewExcerpts;
  return (
    <Bento id="voices" label="What our students are saying" className="grid-cols-2 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
      <Tile tone="indigo" className="col-span-2 flex flex-col gap-[5px] lg:col-span-4">
        <h2 className="text-h2">What our students are saying</h2>
        <Quote text={shalaVoice.excerpt} name={shalaVoice.name} tone="dark" />
      </Tile>

      <Tile className="col-span-2 lg:col-span-4">
        <Quote text={ea.excerpt} name={ea.name} source="Google review" />
      </Tile>

      <PhotoTile
        image={images.studentsOnDaybed}
        alt="Prem and Radha with students in the shala"
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="col-span-2 aspect-[4/3] lg:col-span-4 lg:aspect-auto"
      />

      <Tile className="col-span-2 lg:col-span-4">
        <Quote text={laura.excerpt} name={laura.name} source="Google review" />
      </Tile>

      <PhotoTile
        image={images.premTeaching2018}
        alt="Prem in conversation with a student in the shala"
        sizes="(min-width: 1024px) 17vw, 50vw"
        position="40% 40%"
        className="col-span-1 aspect-square lg:col-span-2 lg:aspect-auto"
      />

      <Tile className="col-span-1 lg:col-span-3">
        <Quote text={cristine.excerpt} name={cristine.name} source="Google review" />
      </Tile>

      <Tile className="col-span-2 flex flex-col gap-[5px] lg:col-span-3">
        {shortVoices.map((v) => (
          <Quote key={v.name} text={v.quote} name={v.name} size="small" className="border-l-2 border-indigo/40 pl-[5px]" />
        ))}
      </Tile>
    </Bento>
  );
}
