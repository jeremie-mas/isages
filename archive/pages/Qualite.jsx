import { qualite as q } from '../data/institut';
import { Reveal, PageHero, SectionTitle, CheckList } from '../components/ui';

function StatsTable() {
  return (
    <table className="stats">
      <thead>
        <tr><th>Années</th><th>Intégration professionnelle</th><th>Octroi de stage</th></tr>
      </thead>
      <tbody>
        {q.stats.map(([y, ip, st]) => (
          <tr key={y}><td>{y}</td><td>{ip} %</td><td>{st} %</td></tr>
        ))}
      </tbody>
      <tfoot>
        <tr><td>Moyenne</td><td>{q.moyenne[0]} %</td><td>{q.moyenne[1]} %</td></tr>
      </tfoot>
    </table>
  );
}

export default function Qualite() {
  return (
    <>
      <PageHero title="ISAGES dans l'évolution de l'assurance qualité" crumbs={[{ label: 'À propos' }]} />

      <section className="section">
        <div className="wrap grid-2">
          <div>
            <SectionTitle title="Une formation professionnelle depuis 2014" />
            <Reveal className="prose"><p>{q.intro}</p></Reveal>
          </div>
          <div>
            <Reveal><h3 style={{ fontSize: 20, marginBottom: 16 }}>Statistique de suivi et d'intégration dans le monde professionnel</h3></Reveal>
            <StatsTable />
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="wrap grid-2">
          <Reveal className="card">
            <h3>Des spécialités porteuses</h3>
            <p style={{ marginBottom: 16 }}>{q.specialitesIntro}</p>
            <CheckList items={q.specialites} />
          </Reveal>
          <Reveal className="prose">
            {q.demarche.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </Reveal>
        </div>
      </section>
    </>
  );
}
