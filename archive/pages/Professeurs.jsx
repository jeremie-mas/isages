import { Link } from 'react-router-dom';
import { professeurs as p } from '../data/institut';
import { Reveal, PageHero, SectionTitle } from '../components/ui';

export default function Professeurs() {
  return (
    <>
      <PageHero title="Notre corps professoral" crumbs={[{ label: 'À propos' }]} />
      <section className="section">
        <div className="wrap">
          <SectionTitle center title={p.intro} />
          <div className="people">
            {p.groupes.map(([t, d], i) => (
              <Reveal className="person" key={t}>
                <div><h3>{t}</h3><p>{d}</p></div>
              </Reveal>
            ))}
          </div>
          <Reveal className="rank">{p.rang}</Reveal>
          <Reveal className="prose lead" style={{ marginTop: 30, maxWidth: 820 }}>
            {p.outro.map((t) => <p key={t}>{t}</p>)}
          </Reveal>
          <Reveal style={{ marginTop: 30 }}>
            <Link to="/methodes/" className="link-arrow">Découvrir nos méthodes d'enseignement →</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
