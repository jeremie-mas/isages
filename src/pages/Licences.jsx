import { Link } from 'react-router-dom';
import { licences, doubleDiplome } from '../data/formations';
import { Reveal, PageHero, SectionTitle, CtaBand, Icon } from '../components/ui';
import { FactsBar, DomainExplorer } from '../components/formation';

export const countSpecialites = (data) => data.reduce((n, d) => n + d.mentions.reduce((k, m) => k + m.specialites.length, 0), 0);

export function DoubleDiplome() {
  return (
    <Reveal className="dd">
      <div className="dd__head">
        <h3>Double diplomation en Master avec SUP'MANAGEMENT Burkina</h3>
        <p>Des diplômes reconnus par le CAMES.</p>
      </div>
      <ul className="dd__list">
        {doubleDiplome.map((d) => <li key={d}>{d}</li>)}
      </ul>
    </Reveal>
  );
}

/* Carte de passage vers l'autre niveau */
export function NextLevel({ to, tag, title, text }) {
  return (
    <Reveal>
      <Link to={to} className="fx-next">
        <span className="fx-level__tag">{tag}</span>
        <span className="fx-next__body"><strong>{title}</strong><span>{text}</span></span>
        <span className="fx-level__go"><Icon name="arrow" size={18} /></span>
      </Link>
    </Reveal>
  );
}

export default function Licences() {
  return (
    <>
      <PageHero
        title="Licences professionnelles (Bac+3)"
        crumbs={[{ label: 'Formation', to: '/formation/' }]}
      />
      <FactsBar items={[
        ['Bac+3', 'Diplôme de Licence'],
        ['6', 'Semestres de formation'],
        [String(countSpecialites(licences)), 'Spécialités proposées'],
        ['Stages', 'Dès la 2e année'],
      ]} />
      <section className="section">
        <div className="wrap">
          <SectionTitle title="Nos Licences par domaine" intro="Choisissez un domaine pour voir ses mentions et ses spécialités." />
          <DomainExplorer data={licences} />
        </div>
      </section>
      <section className="section section--soft">
        <div className="wrap">
          <SectionTitle title="Et après la Licence ?" />
          <NextLevel
            to="/formation/masters-professionnels/"
            tag="Bac+5"
            title="Poursuivez en Master professionnel"
            text="Quatre semestres de spécialisation, avec une double diplomation possible avec SUP'MANAGEMENT Burkina."
          />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
