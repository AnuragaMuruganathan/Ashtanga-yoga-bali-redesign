import { ApplySection } from "@/components/sections/apply";
import { BookSection } from "@/components/sections/book";
import { FaqTravelSection } from "@/components/sections/faq-travel";
import { HeroSection } from "@/components/sections/hero";
import { LineageSection } from "@/components/sections/lineage";
import { ProgramsSection } from "@/components/sections/programs";
import { ShalaSection } from "@/components/sections/shala";
import { TeachersSection } from "@/components/sections/teachers";
import { VoicesSection } from "@/components/sections/voices";

/** The whole site on one page: each section is one screen of tiles. */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProgramsSection />
      <TeachersSection />
      <LineageSection />
      <ShalaSection />
      <VoicesSection />
      <BookSection />
      <FaqTravelSection />
      <ApplySection />
    </>
  );
}
