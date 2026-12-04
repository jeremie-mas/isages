import { img } from '../data/site';
import { profession as p } from '../data/institut';
import { Reveal, PageHero, SectionTitle, CheckList } from '../components/ui';

export default function Profession() {
  return (
    <>
      <PageHero title="Profession" crumbs={[{ label: 'À propos' }]} />
      <section className="section">
        <div className="wrap grid-2">
          <div>
            <SectionTitle title={p.title} />
            <Reveal className="prose">{p.text.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}</Reveal>
          </div>
          <div>
            <Reveal className="intro-media">
              <img src={img('2025/09/visite_medicale_original.png')} alt="Délégué médical" loading="lazy" />
            </Reveal>
            <Reveal className="card" style={{ marginTop: 28 }}>
              <h3>Les qualités requises</h3>
              <p style={{ marginBottom: 16 }}>{p.qualitesIntro}</p>
              <CheckList items={p.qualites} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
