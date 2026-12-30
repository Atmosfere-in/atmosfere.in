import PageHero from "@/components/pages/PageHero/PageHero";
import Principles from "@/components/pages/Principles/Principles";
import About from "@/components/sections/About/About";
import FounderProfiles from "@/components/pages/FounderProfiles/FounderProfiles";
import ClosingCta from "@/components/sections/ClosingCta/ClosingCta";
import { aboutPage } from "@/data/hospitalityPages";
import { closing } from "@/data/hospitality";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us — Design-Led Hospitality & Interior Practice",
  description:
    "Atmosfere works across residential, commercial and hospitality spaces: a design-led practice founded by Mohak Goel and Ar. Vivek Sharma. Meet the founders.",
  path: "/hospitality/about",
  image: { src: "/images/hospitality/punarnava/hero.jpg", alt: "The lobby of the new building at Punarnava" },
});

export default function HospitalityAbout() {
  return (
    <main>
      <PageHero size="short" {...aboutPage.hero} />
      <About {...aboutPage.story} />
      <Principles {...aboutPage.principles} />
      <FounderProfiles {...aboutPage.founders} />
      <ClosingCta {...closing} />
    </main>
  );
}
