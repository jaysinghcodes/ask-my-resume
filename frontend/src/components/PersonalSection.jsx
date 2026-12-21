import { BELI_HANDLE, BELI_HREF, RACES } from "../config/personal";
import { Section } from "./Section";

/**
 * Life outside work: races in date order, then food.
 * @param {{ id?: string }} [props]
 */
export function PersonalSection({ id = "personal" } = {}) {
  return (
    <Section
      id={id}
      width="wide"
      className="personal-section"
      kicker="Personal"
      title="Outside of work"
      lede="I love to stay active and keep myself in a routine. I work out regularly, and when I moved to Chicago I found a newfound love for running. I started running in 2025 and began competing in 2026. First came the Shamrock Shuffle, then a half marathon, and now HYROX in 2027."
    >
      <ol className="race-grid">
        {RACES.map((race) => (
          <li key={race.id} className="race-card">
            {race.photo ? (
              <img
                className="race-photo"
                src={race.photo.src}
                alt={race.photo.alt}
                width={race.photo.width}
                height={race.photo.height}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="race-photo race-upcoming">Up next</div>
            )}
            <div className="race-body">
              <time className="race-date" dateTime={race.dateTime}>
                {race.date}
              </time>
              <h3>{race.name}</h3>
              <p>{race.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="personal-food">
        <h3>Food</h3>
        <p>
          I rank the places I eat on Beli. Follow me at{" "}
          <a href={BELI_HREF} target="_blank" rel="noreferrer">
            {BELI_HANDLE}
          </a>
          .
        </p>
      </div>
    </Section>
  );
}
