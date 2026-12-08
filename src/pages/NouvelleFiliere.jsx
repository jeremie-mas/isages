import { img, site } from '../data/site';
import { paramedical as p } from '../data/formations';
import { Reveal, PageHero, SectionTitle, CheckList, CtaBand } from '../components/ui';
import { FactsBar, PageNav, Tabs } from '../components/formation';
import { NextLevel } from './Licences';

const sommaire = [
  ['presentation', 'Présentation'],
  ['objectifs', 'Objectifs et compétences'],
  ['parcours', 'Parcours'],
  ['debouches', 'Débouchés'],
  ['admission', 'Admission'],
];

export default function NouvelleFiliere() {
  return (
    <>
      <PageHero
        title="Nouvelle filière paramédicale : imagerie médicale"
        crumbs={[{ label: 'Formation', to: '/formation/' }]}
      />
      <FactsBar items={[
        ['Licence', 'Génie biomédical'],
        ['6', 'Semestres'],
        ['180', 'Crédits à valider'],
        ['Rentrée', site.rentree],
      ]} />
      <PageNav items={sommaire} />

      {/* Présentation */}
      <section className="section" id="presentation">
        <div className="wrap grid-2 grid-2--center">
          <div>
            <SectionTitle title="Qu'est-ce que l'imagerie médicale ?" />
            <Reveal className="lead"><p>{p.definition}</p></Reveal>
          </div>
          <Reveal className="intro-media">
            <img src={img('2025/09/imagerie_medicale_2025_09_03_11_49.png')} alt="Formation en imagerie médicale" loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* Objectifs et compétences : onglets */}
      <section className="section section--soft" id="objectifs">
        <div className="wrap">
          <SectionTitle title="Objectifs et compétences" intro="Après la formation, l'apprenant sera capable de :" />
          <Reveal className="card">
            <Tabs tabs={[
              { label: 'Objectifs', count: p.objectifs.length, content: <CheckList items={p.objectifs} className="list--cols" /> },
              { label: 'Compétences', count: p.competences.length, content: <CheckList items={p.competences} className="list--cols" /> },
            ]} />
          </Reveal>
        </div>
      </section>

      {/* Parcours : frise des semestres */}
      <section className="section" id="parcours">
        <div className="wrap">
          <SectionTitle title="Un parcours de Licence en 6 semestres" intro="Une pédagogie axée sur la compétence, assurée par des enseignants de grade universitaire et des professionnels en activité." />
          <ol className="fx-timeline">
            {p.semestres.map(([t, d], i) => (
              <Reveal as="li" key={t} style={{ transitionDelay: `${i * 120}ms` }}>
                <span className="fx-timeline__dot">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
            <Reveal as="li" className="fx-timeline__stage" style={{ transitionDelay: '360ms' }}>
              <span className="fx-timeline__dot">+</span>
              <h3>Stages</h3>
              <p>{p.stage}</p>
            </Reveal>
          </ol>
        </div>
      </section>

      {/* Débouchés */}
      <section className="section section--soft" id="debouches">
        <div className="wrap">
          <SectionTitle title="Les débouchés" />
          <div className="fx-cards">
            {p.debouches.map(([t, d], i) => (
              <Reveal className="fx-card" key={t} style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                <span className="fx-card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Admission et atouts */}
      <section className="section" id="admission">
        <div className="wrap grid-2">
          <Reveal className="card">
            <h3>Conditions d'admission</h3>
            <p className="fx-muted">Recrutement sur étude de dossier, avec possibilité d'entretien oral. Sont admis :</p>
            <CheckList items={p.admission} />
          </Reveal>
          <Reveal className="card">
            <h3>Nos atouts</h3>
            <CheckList items={p.atouts} />
          </Reveal>
        </div>
        <div className="wrap" style={{ marginTop: 32 }}>
          <NextLevel
            to="/formation/imagerie-medicale/"
            tag="Bac+5"
            title="Le Master en imagerie médicale"
            text="Poursuivez avec quatre semestres de spécialisation."
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
