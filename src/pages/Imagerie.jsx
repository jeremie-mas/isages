import { img } from '../data/site';
import { imagerie as m, paramedical } from '../data/formations';
import { Reveal, PageHero, SectionTitle, CheckList, CtaBand } from '../components/ui';
import { FactsBar, PageNav, Tabs, Accordion } from '../components/formation';

const sommaire = [
  ['objectifs', 'Objectifs'],
  ['programme', 'Programme'],
  ['competences', 'Compétences'],
  ['debouches', 'Débouchés'],
  ['admission', 'Admission'],
];

const Defs = ({ items }) => (
  <dl className="fx-defs">
    {items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
  </dl>
);

export default function Imagerie() {
  return (
    <>
      <PageHero
        title="Master en imagerie médicale"
        crumbs={[{ label: 'Formation', to: '/formation/' }]}
      />
      <FactsBar items={[
        ['Master', `Mention ${m.mention}`],
        ['60 %', 'De pratique'],
        ['40 %', 'De théorie'],
        ['Stage', 'Obligatoire, offert par ISAGES'],
      ]} />
      <PageNav items={sommaire} />

      {/* Objectifs */}
      <section className="section" id="objectifs">
        <div className="wrap grid-2 grid-2--center">
          <div>
            <SectionTitle title="Objectifs de la formation" />
            <Reveal className="lead"><p>{m.objectifs}</p></Reveal>
          </div>
          <Reveal className="intro-media">
            <img src={img('2025/09/imagerie_medicale_2025_09_03_11_49.png')} alt="Master en imagerie médicale" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* Programme : accordéon */}
      <section className="section section--soft" id="programme">
        <div className="wrap grid-2 fx-split">
          <div>
            <SectionTitle title="Qu'attendre de cette formation ?" />
            <Reveal className="quote-figure">{m.resume}</Reveal>
          </div>
          <Accordion items={m.attentes.map((a) => ({ title: a.title, content: <CheckList items={a.items} /> }))} />
        </div>
      </section>

      {/* Compétences : onglets */}
      <section className="section" id="competences">
        <div className="wrap">
          <SectionTitle title="Ce que vous saurez faire" intro={m.competencesIntro} />
          <Reveal className="card">
            <Tabs tabs={[
              { label: 'Compétences techniques', count: m.techniques.length, content: <Defs items={m.techniques} /> },
              { label: 'Compétences transversales', count: m.transversales.length, content: <Defs items={m.transversales} /> },
            ]} />
          </Reveal>
        </div>
      </section>

      {/* Débouchés */}
      <section className="section section--soft" id="debouches">
        <div className="wrap">
          <SectionTitle title="Débouchés professionnels" />
          <div className="fx-cards">
            {paramedical.debouches.map(([t, d], i) => (
              <Reveal className="fx-card" key={t} style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                <span className="fx-card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Admission */}
      <section className="section" id="admission">
        <div className="wrap">
          <SectionTitle title="Conditions d'admission" />
          <div className="grid-2">
            <Reveal className="card">
              <h3>Diplômes requis</h3>
              <CheckList items={m.diplomesRequis} />
            </Reveal>
            <Reveal className="card">
              <h3>Dossier de candidature</h3>
              <ol className="fx-pieces">{m.dossier.map((d) => <li key={d}>{d}</li>)}</ol>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
