import { BELI_HANDLE, BELI_HREF, RACES } from "../config/personal";
import { Section } from "./Section";

/**
 * Life outside work: races in date order, then food and travel.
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
      lede="I started racing in 2026. When I'm not training, I'm usually eating or traveling."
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
      <div className="personal-interests">
        <div>
          <h3>Food</h3>
          <p>
            I rank the places I eat on Beli. Follow me at{" "}
            <a href={BELI_HREF} target="_blank" rel="noreferrer">
              {BELI_HANDLE}
            </a>
            .
          </p>
        </div>
        <div>
          <h3>Travel</h3>
          <p>I love to travel and try the local food wherever I land.</p>
        </div>
      </div>
    </Section>
  );
}
