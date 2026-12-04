import { temoignages } from '../data/institut';
import { PageHero, SectionTitle } from '../components/ui';

export default function Temoignage() {
  return (
    <>
      <PageHero title="Témoignages" crumbs={[{ label: 'À propos' }]} />
      <section className="section">
        <div className="wrap narrow">
          <SectionTitle title="Des témoignages confirmant l'efficacité de notre formation" />
          {temoignages.map((t) => (
            <figure className="testi" key={t.name}>
              <blockquote><p>{t.text}</p></blockquote>
              <figcaption><strong>{t.name}</strong>, {t.role}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
