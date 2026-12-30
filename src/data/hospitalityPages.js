import { studio, founderProfiles } from "@/data/about";

const [mohak, vivek] = founderProfiles.people;

// Content for /hospitality/about. The practice's own case-study pictures
// front the page; the words are the studio's own About text (data/about.js),
// shared with /spaces/about.

export const aboutPage = {
  hero: {
    crumbs: [
      { label: "Hospitality", href: "/hospitality" },
      { label: "About", href: "/hospitality/about" },
    ],
    ...studio.hero,
    // The practice's own render: the Punarnava lobby, a chandelier over the
    // marble floor and a sculpture at its centre.
    image: {
      src: "/images/hospitality/punarnava/hero.jpg",
      alt: "The lobby of the new building at Punarnava: a chandelier over a marble floor, a sculpture at its centre and lounges to either side",
      position: "50% 55%",
    },
  },
  story: {
    ...studio.story,
    // The practice's own render: the Evara Bliss venue at night.
    image: {
      src: "/images/hospitality/evara-bliss/concept.jpg",
      alt: "The Evara Bliss venue at night: the glass-fronted hall glowing under its sculpted gilded forms, with lit trees and a water feature in front",
    },
    link: { label: "See our case studies", href: "/hospitality/case-studies" },
  },
  principles: studio.principles,
  founders: {
    ...founderProfiles,
    people: [
      {
        ...mohak,
        image: {
          src: "/images/founders/mohak-goel.jpg",
          alt: "Mohak Goel, founder of Atmosfere, standing in a black jacket",
        },
      },
      {
        ...vivek,
        image: {
          src: "/images/founders/vivek-sharma.jpg",
          alt: "Ar. Vivek Sharma, co-founder of Atmosfere, standing in a sand jacket",
        },
      },
    ],
  },
};
