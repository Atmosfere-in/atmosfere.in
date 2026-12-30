import PageHero from "@/components/pages/PageHero/PageHero";
import Principles from "@/components/pages/Principles/Principles";
import About from "@/components/sections/About/About";
import FounderProfiles from "@/components/pages/FounderProfiles/FounderProfiles";
import ClosingCta from "@/components/sections/ClosingCta/ClosingCta";
import { aboutPage } from "@/data/spacesPages";
import { closing } from "@/data/spaces";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us — Interior Architecture & Design Studio, Noida",
  description:
    "Atmosfere is a design-led interior architecture and spatial design practice in Noida, founded by Mohak Goel and Ar. Vivek Sharma.",
  path: "/spaces/about",
});

export default function SpacesAbout() {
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
