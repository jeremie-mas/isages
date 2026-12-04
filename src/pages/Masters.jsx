import { masters, anesthesie } from '../data/formations';
import { Reveal, PageHero, SectionTitle, CtaBand } from '../components/ui';
import { FactsBar, DomainExplorer } from '../components/formation';
import { DoubleDiplome, NextLevel, countSpecialites } from './Licences';

export default function Masters() {
  return (
    <>
      <PageHero
        title="Masters professionnels (Bac+5)"
        crumbs={[{ label: 'Formation', to: '/formation/' }]}
      />
      <FactsBar items={[
        ['Bac+5', 'Diplôme de Master'],
        ['4', 'Semestres de formation'],
        [String(countSpecialites(masters)), 'Spécialités proposées'],
        ['Double', 'Diplomation possible'],
      ]} />

      <section className="section">
        <div className="wrap">
          <SectionTitle title="Nos Masters par domaine" intro="Choisissez un domaine pour voir ses mentions et ses spécialités." />
          <DomainExplorer data={masters} />
        </div>
      </section>

      {/* Les deux points forts des Masters */}
      <section className="section section--soft">
        <div className="wrap">
          <SectionTitle title="Les points forts de nos Masters" />
          <div className="fx-highlights">
            <Reveal className="fx-highlight">
              <span className="fx-level__tag">Inédit au Togo</span>
              <h3>Master en sciences infirmières, option Anesthésie-Réanimation</h3>
              <p>{anesthesie}</p>
            </Reveal>
            <DoubleDiplome />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <NextLevel
            to="/formation/licences-professionnelles/"
            tag="Bac+3"
            title="Pas encore de Licence ?"
            text="Découvrez nos Licences professionnelles, en six semestres."
          />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
