import { Link } from 'react-router-dom';
import { img, site } from '../data/site';
import { homeGroups, doubleDiplome } from '../data/formations';
import { Reveal, Lightbox, useLightbox } from '../components/ui';

/* Refonte de l'accueil : mêmes contenus que le site actuel, mise en page plus aérée */

const flyers = [
  { src: img('2025/09/flyer_sante_visuelle_science_paramedicale.jpeg'), alt: 'Flyer santé visuelle et sciences paramédicales' },
  { src: img('2025/09/flyer_science_paramedicale_2.jpeg'), alt: 'Flyer sciences paramédicales' },
  { src: img('2025/09/flyer_science_paramedicale.jpeg'), alt: 'Flyer sciences paramédicales' },
  { src: img('2025/09/flyer_sante_visuelle.jpeg'), alt: 'Flyer santé visuelle' },
];

const groupInfo = {
  'sante-visuelle': 'Imagerie médicale, optique et lunetterie.',
  marketing: 'Délégation médicale, pharmacie, kinésithérapie.',
  administration: 'Gestion hospitalière, assistanat de direction, collectivités, comptabilité.',
  masters: 'Trois domaines, avec possibilité de double diplomation.',
};

const why = [
  "Des prix d'excellence gagnés",
  'Une participation au championnat universitaire nourrie d’ambitions',
  'Le genre féminin bien présent',
  "Une semaine de l'étudiant dédiée à la culture ancestrale",
  'Des étudiants en stage',
  "Des rencontres d'échange avec les instituts partenaires",
];

export default function Home() {
  const lb = useLightbox(flyers);

  return (
    <>
      {/* Accroche : image en arrière-plan, style des flyers */}
      <section className="f-hero" style={{ backgroundImage: `url(${img('2025/09/imagerie_medicale_2025_09_03_16_59_original.png')})` }}>
        <div className="wrap f-hero__in">
          <div className="f-hero__text">
            <span className="f-label">Inscriptions ouvertes · Rentrée {site.rentreeYear}</span>
            <h1>Sciences paramédicales et santé visuelle : Licence et Master</h1>
            <p className="f-hero__desc">Agréé par l'État togolais, ISAGES vous forme aux métiers de la santé. La rentrée est prévue le {site.rentree}.</p>
            <ul className="f-hero__list">
              <li>Imagerie médicale</li>
              <li>Kinésithérapie</li>
              <li>Auxiliaire en pharmacie</li>
              <li>Gestion hospitalière</li>
              <li>Délégation médicale</li>
              <li>Optique – Lunetterie</li>
            </ul>
            <div className="actions">
              <Link to="/inscription/" className="btn btn--green">S'inscrire</Link>
              <Link to="/formation/" className="btn btn--light">Nos formations</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Présentation */}
      <section className="section">
        <div className="wrap r-about">
          <Reveal>
            <p className="r-about__statement">
              Agréé par l'État togolais et coté <em>institut de bonne qualité</em>, ISAGES forme aux métiers de la santé, de la gestion et de l'administration.
            </p>
            <div className="r-facts">
              <div><strong>Licence – Master</strong><span>Reconnus par le CAMES</span></div>
              <div><strong>Double diplôme</strong><span>Avec SUP'MANAGEMENT Burkina</span></div>
              <div><strong>Bourses 100 %</strong><span>Aux 100 premiers inscrits</span></div>
            </div>
          </Reveal>
          <Reveal className="prose">
            <p>
              ISAGES (Institut Supérieur d'Administration des Sciences Économiques et de Gestion de Santé) est reconnu dans la sous-région pour la particularité de son offre de formations en Licence et en Master dans les spécialités de la délégation médicale, de la gestion pharmaceutique et de la gestion des structures hospitalières.
            </p>
            <p>
              De par la qualité de sa formation à l'échelle nationale et internationale, ISAGES offre également des possibilités de double diplomation avec des écoles supérieures comme SUP'MANAGEMENT Burkina, membre du Réseau Universitaire International Libre (Maroc), très bien représenté en Afrique, en Europe et aux États-Unis.
            </p>
            <p><Link to="/institut/" className="link-arrow">Découvrir l'institut →</Link>&nbsp;&nbsp; <Link to="/accreditation-des-filieres/" className="link-arrow">Les accréditations →</Link></p>
          </Reveal>
        </div>
      </section>

      {/* Rentrée */}
      <section className="r-rentree">
        <div className="wrap r-rentree__in">
          <p>La rentrée académique {site.rentreeYear} est prévue pour le <strong>{site.rentree}</strong>.</p>
          <Link to="/inscription/" className="btn btn--gold">Pré-inscription en ligne</Link>
        </div>
      </section>

      {/* Flyers */}
      <section className="section">
        <div className="wrap">
          <div className="stitle"><h2 className="r-title">Nos flyers de rentrée</h2></div>
          <div className="r-flyers">
            {flyers.map((f, i) => (
              <Reveal key={f.src} style={{ transitionDelay: `${i * 80}ms` }}>
                <button className="zoom" onClick={() => lb.open(i)} aria-label={`Agrandir : ${f.alt}`}>
                  <img src={f.src} alt={f.alt} loading="lazy" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Formations */}
      <section className="section">
        <div className="wrap">
          <div className="stitle"><h2 className="r-title">Nos Licences et Masters</h2></div>
          {homeGroups.map((g) => (
            <div className="r-group" key={g.id}>
              <div className="r-group__head">
                <h3>{g.id === 'masters' ? g.title : `Licences et Masters en ${g.title}`}</h3>
                <p>{groupInfo[g.id]}</p>
              </div>
              <div className="cards">
                {g.items.map((it, i) => (
                  <Reveal key={it.name} style={{ transitionDelay: `${i * 70}ms` }}>
                    <Link to={it.to} className="card-link">
                      <span className="zoom"><img src={it.image} alt="" loading="lazy" /></span>
                      <h3>{it.name}</h3>
                      {it.detail && <p>{it.detail}</p>}
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
          <p style={{ marginTop: 16 }}><Link to="/formation/" className="btn btn--line">Toutes les formations</Link></p>
        </div>
      </section>

      {/* Double diplomation + bourses */}
      <section className="section section--soft">
        <div className="wrap duo">
          <Reveal className="card">
            <h2 className="group__title">Double diplomation en Master avec SUP'MANAGEMENT Burkina</h2>
            <ul className="list">
              {doubleDiplome.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </Reveal>
          <Reveal className="duo__cta">
            <p>Avec une rigueur pédagogique et un corps enseignant qualifié des universités publiques du Togo, <strong>ISAGES assure votre avenir professionnel</strong>.</p>
            <p className="duo__alert"><strong>Attention :</strong> des bourses d'études allant jusqu'à 100 % sont octroyées aux 100 premiers inscrits.</p>
            <div className="actions">
              <Link to="/inscription/" className="btn btn--gold">Inscrivez-vous maintenant</Link>
              <a href={site.brochure} className="btn btn--line-light" target="_blank" rel="noreferrer">Télécharger la brochure</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pourquoi choisir ISAGES */}
      <section className="section section--soft">
        <div className="wrap">
          <div className="stitle"><h2 className="r-title">Pourquoi choisir ISAGES ?</h2></div>
          <ul className="r-why">
            {why.map((t) => (
              <li key={t}><Link to="/des-prix-dexcellence-gagnes/">{t}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <Lightbox images={flyers} index={lb.index} onClose={lb.close} onMove={lb.move} />
    </>
  );
}
