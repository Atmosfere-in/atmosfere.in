// About Atmosfere, in the studio's own words (the "About Us" document the
// founders supplied, December 2026). One text for the whole house, shown on
// both About pages: /spaces/about and /hospitality/about. Each page adds its
// own breadcrumbs, photographs and link (see spacesPages.js and
// hospitalityPages.js).

export const studio = {
  hero: {
    title: "Designing experiences. Educating through design.",
    intro:
      "Atmosfere is a design-led interior architecture and spatial design practice founded on the belief that meaningful spaces are created through thoughtful decisions.",
  },
  story: {
    eyebrow: "About Atmosfere",
    title: "Where design becomes experience, and experience becomes value.",
    body: [
      "We work across residential, commercial, and hospitality environments, bringing together architecture, interiors, materials, lighting, furniture, functionality, and human experience to create spaces that are purposeful, distinctive, and relevant.",
      "Our approach begins with understanding — not simply how a space should look, but why it exists, who it serves, and what it should achieve.",
      "We believe design should be collaborative and informed. Beyond creating spaces, we aim to help our clients understand the ideas, materials, possibilities, and philosophies behind their projects.",
      "We don't just design experiences; we educate our clients about design.",
      "Our long-term vision is to build Atmosfere into a broader design ecosystem spanning interior architecture, hospitality, spatial experiences, furniture, lighting, and curated lifestyle products through Atmosfere Living.",
    ],
  },
  principles: {
    eyebrow: "Our philosophy",
    title: "Aesthetics + Functionality + Context + Experience.",
    intro:
      "We are not defined by one particular style. We are defined by a way of thinking — curious, refined, practical, and intentional.",
    items: [
      {
        title: "Aesthetics",
        text: "Proportion, light, material and detail, so that every project has an identity of its own.",
      },
      {
        title: "Functionality",
        text: "How the space works every day: layout, lighting, budget and long-term performance.",
      },
      {
        title: "Context",
        text: "Why the space exists, who it serves, and the character of the site it stands on.",
      },
      {
        title: "Experience",
        text: "How people feel in the space, and the lasting value that feeling creates.",
      },
    ],
  },
};

// The founders' profiles. Each section is an optional heading and a run of
// items: a string is a paragraph, { lines } a set of short lines read one
// under another, { quote } a line set apart in the display face.
export const founderProfiles = {
  eyebrow: "The Founders",
  title: "The people behind Atmosfere.",
  people: [
    {
      id: "mohak",
      name: "Mohak Goel",
      role: "Founder & Interior Architect",
      sections: [
        {
          body: [
            "I am Mohak Goel, an Interior Architect, designer, and entrepreneur, and the founder of Atmosfere — a design practice built on the belief that meaningful spaces are created through a balance of ideas, experience, functionality, and purpose.",
            "With a background in Interior Architecture & Design from Kingston University, my work has developed across residential, commercial, and hospitality environments. Over time, I have become increasingly interested not only in how a space looks, but in why it exists, how it functions, how people experience it, and what value it creates for the people behind it.",
            { quote: "For me, design is a process of understanding before it is a process of creating." },
            "I believe every project begins with a question: What should this space achieve? From the client's aspirations and the character of the site to materials, lighting, functionality, budget, and long-term performance, I look at design as a connected system where every decision has a purpose.",
          ],
        },
        {
          heading: "Building Atmosfere",
          body: [
            "I founded Atmosfere with the ambition of creating more than a conventional interior design studio.",
            "I envision Atmosfere as a design-led practice working across interior architecture, hospitality, spatial experiences, and thoughtfully curated products. A practice where creativity is supported by strategy, and where design is treated not simply as an aesthetic exercise, but as an opportunity to create meaningful and measurable value.",
            "Whether we are designing a home, a restaurant, a workplace, a hotel, or a resort, I want every project to have its own identity and a clear reason behind every design decision.",
          ],
        },
        {
          heading: "Design with understanding",
          body: [
            "One principle sits at the heart of how I approach design:",
            { quote: "“We don't just design experiences; we educate our clients about design and its philosophy.”" },
            "I believe a strong designer should not simply present a finished solution. We should be able to explain the thinking behind it.",
            {
              lines: [
                "Why this material?",
                "Why this layout?",
                "Why this lighting?",
                "Why this proportion?",
                "Why does this experience matter?",
              ],
            },
            "By bringing clients into that thinking, design becomes a collaborative process rather than a service delivered from one side to another.",
          ],
        },
        {
          heading: "Designer. Founder. Entrepreneur.",
          body: [
            "Being a founder has changed the way I look at design.",
            "I am equally interested in the creative and commercial sides of building a practice — developing people, creating systems, understanding markets, building relationships, and creating a brand that can grow without compromising its principles.",
            "My ambition is to build Atmosfere into a practice that is creative in its thinking, disciplined in its execution, and commercially aware in its approach.",
            "I want to work alongside clients, developers, hospitality investors, manufacturers, artists, and collaborators who see design as an investment in experience, identity, and long-term value.",
            "For me, growth is not simply about doing more projects. It is about doing better work, building stronger relationships, creating a capable team, and developing a practice that can continue to evolve.",
          ],
        },
        {
          heading: "Looking ahead",
          body: [
            "I am passionate about exploring the intersection of design, business, materials, hospitality, furniture, and human experience.",
            "I want to keep questioning conventional approaches, experiment with new ideas, and create spaces that remain relevant beyond trends.",
            "Ultimately, I want Atmosfere to stand for a simple idea:",
            {
              quote:
                "Thoughtful design can create better experiences — and better experiences can create lasting value.",
            },
          ],
        },
      ],
    },
    {
      id: "vivek",
      name: "Ar. Vivek Sharma",
      role: "Co-Founder",
      sections: [
        {
          body: [
            { quote: "Architecture, for Vivek Sharma, begins with understanding." },
            { lines: ["Understanding the site.", "The people.", "The way a space is meant to be experienced."] },
            "An architect and co-founder of Atmosfere, Vivek brings over five years of experience across residential, commercial, retail, and hospitality projects. His work sits at the intersection of architecture, interiors, and execution — where an idea is refined into a space that can be experienced, inhabited, and endured.",
            "Educated at Apeejay Institute of Technology, School of Architecture & Planning, Greater Noida, and rooted in Meerut, Vivek developed his professional practice through diverse projects and close collaboration with clients, consultants, craftsmen, and execution teams.",
          ],
        },
        {
          body: [
            "His association with Atmosfere began with a friendship.",
            "Vivek met Mohak in the early years of his career. What began as a professional connection gradually evolved into a shared understanding of design, followed by a shared ambition — to build a practice where design and execution are not treated as separate disciplines.",
            "Together, they founded Atmosfere as a design-led, end-to-end practice.",
            "From the first conversation to the final detail, the studio brings together concept, architecture, interiors, materials, and execution to create spaces with clarity and character.",
          ],
        },
        {
          body: [
            "Vivek's approach is deliberately understated.",
            "He believes good architecture does not need to compete for attention. It should reveal itself through proportion, light, material, detail, and the experience of the space.",
            {
              lines: [
                "Every project begins with a different brief.",
                "Every site presents a different opportunity.",
                "The objective remains the same —",
              ],
            },
            { quote: "to create spaces that feel considered, timeless, and distinctly their own." },
          ],
        },
      ],
    },
  ],
};
