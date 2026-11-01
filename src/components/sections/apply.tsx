import Image from "next/image";
import emblemLight from "@/assets/img/emblemLight.webp";
import { applyNotes } from "@/content/highlights";
import { images } from "@/content/images";
import { currentPrograms } from "@/content/programs";
import { site } from "@/content/site";
import { ApplicationForm } from "../apply/application-form";
import { CopyrightYear, SocialLinks } from "../site-footer";
import { Bento, Tile } from "../ui";
import { PhotoTile } from "./photo-tile";

const programOptions = [...currentPrograms.map((p) => p.name), "Private Consultation", "Daily Mysore practice"];

export function ApplySection() {
  return (
    <Bento id="apply" label="Application form" className="grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] fit:grid-rows-[1fr_auto]">
      <Tile tone="indigo" className="flex flex-col gap-[5px] lg:col-span-4">
        <h2 className="text-h2">Application form</h2>
        <p className="text-lede text-white">
          Please fill in our application form with your dates, details, and queries. One of our warm and friendly team will get
          straight back to you.
        </p>
        <ul className="tick-list [&>li]:before:bg-white">
          {applyNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center self-start text-white underline decoration-white/40 underline-offset-4 hover:decoration-white fit:hidden">
          {site.email}
        </a>
      </Tile>

      <Tile className="lg:col-span-8 lg:row-span-2">
        <ApplicationForm programs={programOptions} />
      </Tile>

      {/* Fills the height the form leaves under the intro. */}
      <PhotoTile
        image={images.teacherTraining}
        alt="Radha adjusting a student during teacher training in the shala"
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="aspect-[16/10] lg:col-span-4 lg:aspect-auto lg:min-h-24 fit:hidden"
      />

      {/* Landscape desktop: the site footer as the last tile, so the final screen holds it whole. */}
      <Tile tone="ink" className="hidden flex-col gap-[5px] text-white/75 lg:col-span-4 fit:flex">
        <div className="flex items-center gap-[5px]">
          <a href="#top" aria-label={`${site.name}, back to top`} className="shrink-0">
            <Image src={emblemLight} alt="" sizes="48px" className="h-12 w-auto" />
          </a>
          <p className="flex flex-col font-display leading-tight">
            <span className="text-[1.1rem] text-white">{site.name}</span>
            <span className="italic text-white/80">{site.tagline}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-[5px]">
          <a href={`mailto:${site.email}`} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
            {site.email}
          </a>
          <SocialLinks />
        </div>
        <p className="border-t border-white/15 pt-[5px] text-small text-white/65">
          © <CopyrightYear /> {site.name} · {site.location}
        </p>
      </Tile>
    </Bento>
  );
}
