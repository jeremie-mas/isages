import { Link } from 'react-router-dom';
import { competences, debouches, diplomes, nouvellesFilieres, licences, masters } from '../data/formations';
import { Reveal, PageHero, SectionTitle, CheckList, CtaBand, Icon } from '../components/ui';
import { FactsBar, Tabs } from '../components/formation';

/*
  Page Formation : du général au détail.
  1. Repères  2. Choisir son niveau  3. Filières par domaine  4. Nouveautés  5. Compétences et débouchés
*/

const count = (data) => data.reduce((n, d) => n + d.mentions.reduce((k, m) => k + m.specialites.length, 0), 0);
const extrait = (t, n = 200) => (t.length > n ? `${t.slice(0, t.lastIndexOf(' ', n))}…` : t);

const niveaux = [
  {
    to: '/formation/licences-professionnelles/',
    tag: 'Bac+3',
    title: 'Licences professionnelles',
    text: 'Six semestres pour acquérir un métier, avec des stages dès la deuxième année.',
    n: `${count(licences)} spécialités · ${licences.length} domaines`,
  },
  {
    to: '/formation/masters-professionnels/',
    tag: 'Bac+5',
    title: 'Masters professionnels',
    text: "Quatre semestres pour se spécialiser, avec une double diplomation possible avec SUP'MANAGEMENT Burkina.",
    n: `${count(masters)} spécialités · ${masters.length} domaines`,
  },
];

export default function Formation() {
  return (
    <>
      <PageHero title="Formation" />

      <FactsBar items={[
        ['LM', 'Licence – Master'],
        [String(diplomes.length), 'Grands domaines de formation'],
        ['CAMES', 'Licences et Masters reconnus'],
        ['100 %', 'Des étudiants en stage'],
      ]} />

      {/* Choisir son niveau */}
      <section className="section">
        <div className="wrap">
          <SectionTitle title="Choisissez votre niveau" intro="Les programmes d'ISAGES suivent les normes du système Licence-Master (LM). Chaque parcours associe cours théoriques, travaux pratiques et stages en structure." />
          <div className="fx-levels">
            {niveaux.map((n, i) => (
              <Reveal key={n.to} style={{ transitionDelay: `${i * 100}ms` }}>
                <Link to={n.to} className="fx-level">
                  <span className="fx-level__tag">{n.tag}</span>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                  <span className="fx-level__foot">
                    <span>{n.n}</span>
                    <span className="fx-level__go"><Icon name="arrow" size={18} /></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Filières par domaine */}
      <section className="section section--soft">
        <div className="wrap">
          <SectionTitle title="Nos filières par domaine" intro="Pour chaque filière, le niveau de diplôme proposé." />
          <div className="fx-dipl">
            {diplomes.map((g, i) => (
              <Reveal className="fx-dipl__card" key={g.title} style={{ transitionDelay: `${(i % 2) * 100}ms` }}>
                <div className="fx-dipl__head">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <h3>{g.title}</h3>
                </div>
                <ul className="stagger">
                  {g.rows.map(([n, l], j) => (
                    <li key={n} style={{ '--i': j }}>
                      <span>{n}</span>
                      <span className="fx-badges">
                        {l.split(' – ').map((b) => <em key={b} className={`fx-badge fx-badge--${b.toLowerCase()}`}>{b}</em>)}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Nouveautés */}
      <section className="section">
        <div className="wrap">
          <SectionTitle title="Nouveau à ISAGES" />
          <div className="fx-news">
            {nouvellesFilieres.map((f, i) => (
              <Reveal key={f.title} style={{ transitionDelay: `${i * 100}ms` }}>
                <Link to={f.to} className="fx-new">
                  <span className="fx-new__img zoom"><img src={f.image} alt="" loading="lazy" /><em>{f.tag}</em></span>
                  <span className="fx-new__body">
                    <h3>{f.title}</h3>
                    <p>{extrait(f.text)}</p>
                    <span className="link-arrow">En savoir plus →</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compétences et débouchés */}
      <section className="section section--soft">
        <div className="wrap fx-after">
          <div>
            <SectionTitle title="Ce que vous saurez faire" />
            <Reveal>
              <Tabs tabs={[
                { label: 'Santé', count: competences.medicales.length, content: <CheckList items={competences.medicales} /> },
                { label: 'Gestion', count: competences.gestion.length, content: <CheckList items={competences.gestion} /> },
              ]} />
            </Reveal>
          </div>
          <div>
            <SectionTitle title="Les métiers visés" />
            <Reveal as="ul" className="fx-chips stagger">
              {debouches.map((d, i) => <li key={d} style={{ '--i': i }}>{d}</li>)}
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
