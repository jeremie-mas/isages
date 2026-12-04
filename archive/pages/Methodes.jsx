import { methodes } from '../data/institut';
import { Reveal, PageHero, SectionTitle } from '../components/ui';

export default function Methodes() {
  return (
    <>
      <PageHero title="Nos méthodes d'enseignement" crumbs={[{ label: 'À propos' }]} />
      <section className="section section--soft">
        <div className="wrap">
          <SectionTitle center title="Un enseignement complet, solide et progressif" />
          <div className="timeline-v">
            {methodes.map((m, i) => (
              <Reveal className="method" key={m.title}>
                <div className="method__num">{i + 1}</div>
                <div className="prose">
                  <h3>{m.title}</h3>
                  {m.text.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
