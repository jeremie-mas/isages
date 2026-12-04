import { Link } from 'react-router-dom';
import { institut } from '../data/institut';
import { Reveal, PageHero, SectionTitle, CheckList } from '../components/ui';

export default function Institut() {
  const [first, ...rest] = institut.presentation;
  return (
    <>
      <PageHero title="Présentation d'ISAGES" crumbs={[{ label: 'À propos' }]} />

      <section className="section">
        <div className="wrap grid-2">
          <div>
            <SectionTitle title="Un établissement d'enseignement supérieur au service de la santé" />
            <Reveal className="quote-figure">{first}</Reveal>
          </div>
          <Reveal className="prose">
            {rest.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="wrap">
          <div className="mission">
            <Reveal className="card">
              <h3>Mission</h3>
              <CheckList items={institut.mission} />
            </Reveal>
            <Reveal className="card">
              <h3>Objectif</h3>
              <p style={{ marginBottom: 16 }}>{institut.objectifIntro}</p>
              <CheckList items={institut.objectifs} />
            </Reveal>
          </div>
          <Reveal style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginTop: 40 }}>
            <Link to="/formation/" className="btn btn--green">Nos formations</Link>
            <Link to="/contact/" className="btn btn--line">Demande d'information</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
