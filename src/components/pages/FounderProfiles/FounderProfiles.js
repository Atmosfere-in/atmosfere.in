import Image from "next/image";
import styles from "./FounderProfiles.module.css";

// The founders in full, for the About pages: a portrait that stays in view
// beside each founder's own text, the second profile mirrored. The short
// founders' notes on the landing pages are sections/Founders.
// people: [{ id, name, role, image: { src, alt }, sections: [{ heading?, body }] }]
// A body item is a string (paragraph), { lines: [] } or { quote }.
function Item({ item }) {
  if (typeof item === "string") return <p className={styles.paragraph}>{item}</p>;
  if (item.quote) return <p className={styles.quote}>{item.quote}</p>;
  return (
    <p className={styles.lines}>
      {item.lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </p>
  );
}

export default function FounderProfiles({ eyebrow, title, people }) {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={`${styles.head} reveal`}>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className={styles.title}>{title}</h2>
        </div>

        {people.map((person) => (
          <article key={person.id} id={person.id} className={styles.profile}>
            <div className={styles.aside}>
              <div className={`${styles.portrait} reveal-image`}>
                <Image
                  src={person.image.src}
                  alt={person.image.alt}
                  fill
                  quality={90}
                  sizes="(max-width: 900px) 90vw, 34vw"
                  className={styles.image}
                />
              </div>
            </div>

            <div className={styles.text}>
              <div className={`${styles.who} reveal`}>
                <h3 className={styles.name}>{person.name}</h3>
                <p className={styles.role}>{person.role}</p>
              </div>

              {person.sections.map((section, i) => (
                <div key={section.heading ?? i} className={`${styles.block} reveal`}>
                  {section.heading && <h4 className={styles.heading}>{section.heading}</h4>}
                  {section.body.map((item, j) => (
                    <Item key={j} item={item} />
                  ))}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
