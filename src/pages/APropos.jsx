import { Link } from 'react-router-dom';
import { img, site } from '../data/site';
import { institut, qualite, professeurs, methodes, temoignages } from '../data/institut';
import { Reveal, PageHero, CheckList, CtaBand, Words } from '../components/ui';

/*
  Page « À propos » unique : l'essentiel des anciennes pages Institut, Assurance qualité,
  Professeurs, Méthodes et Témoignage. Les anciennes adresses renvoient vers les ancres ci-dessous.
*/

const sommaire = [
  ['presentation', 'Présentation'],
  ['mission', 'Mission'],
  ['qualite', 'Qualité et insertion'],
  ['enseignement', 'Enseignement'],
  ['temoignages', 'Témoignages'],
];

const extrait = (t, n = 230) => (t.length > n ? `${t.slice(0, t.lastIndexOf(' ', n))}…` : t);

export default function APropos() {
  return (
    <>
      <PageHero title="À propos d'ISAGES" />

      {/* Sommaire de la page */}
      <nav className="ap-nav" aria-label="Sommaire de la page">
        <div className="wrap ap-nav__in">
          {sommaire.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
      </nav>

      {/* Présentation */}
      <section className="section" id="presentation">
        <div className="wrap r-about">
          <Reveal>
            <div className="stitle"><h2><Words>Présentation</Words></h2></div>
            <p className="slogan">{site.slogan}</p>
            <p className="r-about__statement">
              Le seul établissement d'enseignement supérieur au Togo qui forme dans le domaine paramédical, <em>coté institut de bonne qualité</em> par l'État togolais.
            </p>
            <div className="r-facts">
              <div><strong>5 décembre 2014</strong><span>Ouverture sous le nom ISFODEME</span></div>
              <div><strong>Arrêté 2017/088</strong><span>Agrément du Ministère (MESR)</span></div>
              <div><strong>Licence – Master</strong><span>Reconnus par le CAMES</span></div>
            </div>
          </Reveal>
          <Reveal className="prose">
            <p>{institut.presentation[0]}</p>
            <p>
              En juillet 2016, après une enquête du Ministère de l'Enseignement Supérieur et de la Recherche sur tous les établissements privés reconnus, ISAGES a été coté « institut de bonne qualité ».
            </p>
            <p>
              L'institut est en partenariat avec l'École Supérieure de Kinésithérapie et du Paramédical (Marrakech, Maroc) et SUP'MANAGEMENT Burkina (Ouagadougou). Il dispose d'un centre de recherche, d'une bibliothèque et d'une direction académique dirigée par un professeur titulaire du CAMES.
            </p>
            <p><Link to="/accreditation-des-filieres/" className="link-arrow">Voir les accréditations →</Link></p>
          </Reveal>
        </div>
      </section>

      {/* Mission et objectifs */}
      <section className="section section--soft" id="mission">
        <div className="wrap">
          <div className="stitle"><h2><Words>Mission et objectifs</Words></h2></div>
          <div className="mission">
            <Reveal className="card">
              <h3>Notre mission</h3>
              <CheckList items={institut.mission} />
            </Reveal>
            <Reveal className="card">
              <h3>Nos objectifs</h3>
              <CheckList items={institut.objectifs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Qualité et insertion */}
      <section className="section" id="qualite">
        <div className="wrap grid-2">
          <Reveal>
            <div className="stitle"><h2><Words>Qualité et insertion</Words></h2></div>
            <div className="prose">
              <p>
                Dès la 2e année de Licence, chaque étudiant effectue des stages d'imprégnation, avec une recommandation de l'institut : entreprises pharmaceutiques (laboratoires, officines) et structures sanitaires publiques et privées (CHU, CHR, CHP, CMS, grandes cliniques).
              </p>
              <p>
                Inscrit dans le schéma d'assurance qualité de l'enseignement supérieur, ISAGES renforce ses capacités pour se positionner comme une école de référence au Togo et dans la sous-région.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <h3 className="ap-table-title">Suivi et intégration dans le monde professionnel</h3>
            <table className="stats">
              <thead>
                <tr><th>Année</th><th>Intégration professionnelle</th><th>Octroi de stage</th></tr>
              </thead>
              <tbody>
                {qualite.stats.map(([y, ip, st]) => (
                  <tr key={y}>
                    <td>{y}</td>
                    <td><span className="ap-bar"><span style={{ width: `${ip}%` }} /></span>{ip} %</td>
                    <td>{st} %</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr><td>Moyenne</td><td>{qualite.moyenne[0]} %</td><td>{qualite.moyenne[1]} %</td></tr>
              </tfoot>
            </table>
          </Reveal>
        </div>
      </section>

      {/* Enseignement : professeurs et méthodes */}
      <section className="section section--soft" id="enseignement">
        <div className="wrap">
          <div className="stitle"><h2><Words>Un enseignement de qualité</Words></h2></div>
          <div className="ap-teach">
            <Reveal className="card">
              <h3>Le corps professoral</h3>
              {professeurs.groupes.map(([t, d]) => (
                <p key={t} className="ap-teach__item"><strong>{t}</strong><br />{d}</p>
              ))}
              <p className="ap-teach__rang">{professeurs.rang}</p>
            </Reveal>
            <Reveal className="card">
              <h3>Nos méthodes</h3>
              {methodes.map((m) => (
                <p key={m.title} className="ap-teach__item"><strong>{m.title}</strong><br />{extrait(m.text[0], 160)}</p>
              ))}
            </Reveal>
            <Reveal className="ap-teach__photo zoom">
              <img src={img('2018/08/visite-Tongmei-3-min.jpg')} alt="Étudiants d'ISAGES en visite" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="section" id="temoignages">
        <div className="wrap">
          <div className="stitle"><h2><Words>Ils ont été formés chez nous</Words></h2></div>
          <div className="h-testis">
            {temoignages.map((t) => (
              <Reveal as="figure" className="h-testi" key={t.name}>
                <blockquote>« {extrait(t.text)} »</blockquote>
                <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
              </Reveal>
            ))}
          </div>
          <p className="h-center"><Link to="/des-prix-dexcellence-gagnes/" className="link-arrow">Découvrir la vie étudiante à ISAGES →</Link></p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
