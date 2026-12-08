import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { img, site } from '../data/site';
import { homeGroups, doubleDiplome } from '../data/formations';
import { temoignages, vieEtudiante } from '../data/institut';
import { Reveal, CountUp, Icon, CtaBand, Words } from '../components/ui';

/*
  Accueil — ordre pensé pour un futur étudiant :
  1. Accroche  2. Chiffres clés  3. Formations  4. L'institut  5. Bourses et double diplôme
  6. Vie étudiante  7. Témoignages  8. Inscription et contact
*/

const chiffres = [
  ['2014', 'Année de création, sous le nom ISFODEME'],
  ['88,75 %', "Taux moyen d'intégration professionnelle de nos diplômés"],
  ['100 %', 'Des étudiants bénéficient d’un stage'],
  ['CAMES', 'Nos Licences et Masters sont reconnus par le CAMES'],
];

const domainLabels = {
  'sante-visuelle': 'Santé visuelle et technologie médicale',
  marketing: 'Marketing de la santé',
  administration: 'Sciences administratives et de gestion',
  masters: 'Masters professionnels (Bac+5)',
};

const domainLinks = {
  'sante-visuelle': '/formation/',
  marketing: '/formation/licences-professionnelles/',
  administration: '/formation/licences-professionnelles/',
  masters: '/formation/masters-professionnels/',
};

const slides = [
  {
    // Photo de la jeune femme du flyer, fournie en version originale (public/images)
    image: '/images/hero-etudiante.webp',
    pos: 'center 18%',
    side: true, // photo verticale : affichée sur la partie droite du hero
    light: true, // diapositive claire : fond blanc, texte foncé
    eyebrow: 'ISAGES · Lomé, depuis 2014',
    title: `${site.slogan}.`,
    text: "Agréé par l'État togolais et coté institut de bonne qualité, ISAGES (ex-ISFODEME) forme depuis 2014 aux métiers de la santé, de la gestion et de l'administration.",
    cta: ["Découvrir l'institut", '/a-propos/'],
  },
  {
    image: img('2025/09/imagerie_medicale_2025_09_03_11_49.png'),
    title: 'Nouvelle filière paramédicale : imagerie médicale',
    text: "Prise en charge des patients, interprétation des images, maintenance des équipements : une formation en 6 semestres tournée vers la pratique.",
    cta: ['Découvrir la filière', '/formation/nouvelle-filiere-paramedicale/'],
  },
  {
    image: img('2025/09/visite_medicale_original.png'),
    title: 'Des Licences et des Masters reconnus par le CAMES',
    text: "Santé visuelle, marketing de la santé, sciences administratives et de gestion, avec la possibilité d'une double diplomation en Master avec SUP'MANAGEMENT Burkina.",
    cta: ['Nos formations', '/formation/'],
  },
];

function Hero() {
  const [cur, setCur] = useState(0);
  const [pause, setPause] = useState(false);
  const touch = useRef(null);
  const go = (i) => setCur((i + slides.length) % slides.length);

  useEffect(() => {
    if (pause || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(cur + 1), 7000);
    return () => clearTimeout(t);
  }, [cur, pause]);

  // Diapositive claire : la navbar transparente passe en texte foncé (classe posée sur <body>)
  const light = !!slides[cur].light;
  useEffect(() => {
    document.body.classList.toggle('hero-light', light);
    return () => document.body.classList.remove('hero-light');
  }, [light]);

  return (
    <section
      className={`f-hero${light ? ' f-hero--light' : ''}${pause ? ' is-paused' : ''}`}
      aria-roledescription="carrousel"
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
        if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
      }}
    >
      {slides.map((s, i) => (
        <div key={s.title} className={`f-hero__bg${s.side ? ' f-hero__bg--side' : ''}${i === cur ? ' on' : ''}`} style={{ backgroundImage: `url(${s.image})`, backgroundPosition: s.pos }} aria-hidden="true" />
      ))}
      <div className="wrap f-hero__in">
        <div className="f-hero__stack">
          {slides.map((s, i) => (
            <div key={s.title} className={`f-hero__slide${i === cur ? ' on' : ''}`} aria-hidden={i !== cur}>
              {s.eyebrow && <p className="f-hero__eyebrow">{s.eyebrow}</p>}
              {i === 0 ? <h1><Words>{s.title}</Words></h1> : <h2 className="f-hero__title"><Words>{s.title}</Words></h2>}
              <p className="f-hero__desc">{s.text}</p>
              <div className="actions">
                <Link to={s.cta[1]} className="btn btn--green" tabIndex={i === cur ? 0 : -1}>{s.cta[0]}</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="f-hero__nav">
          {slides.map((s, i) => (
            <button key={s.title} className={`f-hero__dot${i === cur ? ' on' : ''}`} onClick={() => go(i)} aria-label={`Diapositive ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Spot vidéo de la rentrée (hébergé sur le site actuel). La vidéo ne se charge qu'au clic.
const SPOT_VIDEO = img('2024/08/ISAGES-SPOT-VIDEO-RENTREE-ACADEMIQUE-2024-2025-HD-official.mp4');
const SPOT_POSTER = img('2018/08/visite-Tongmei-3-min.jpg');

function VideoSpot() {
  const [play, setPlay] = useState(false);
  return (
    <section className="section h-video">
      <div className="wrap h-video__grid">
        <Reveal className="h-video__text">
          <p className="slogan">ISAGES en vidéo</p>
          <h2><Words>Découvrez l'institut en quelques minutes</Words></h2>
          <p>Nos salles de cours, nos travaux pratiques, nos enseignants et nos étudiants : le spot de la rentrée académique vous fait vivre une journée à ISAGES.</p>
          <div className="actions">
            <Link to="/inscription/" className="btn btn--green">Je m'inscris</Link>
            <Link to="/galerie/" className="link-arrow">Voir la galerie →</Link>
          </div>
        </Reveal>
        <Reveal className="h-video__player">
          {play ? (
            <video src={SPOT_VIDEO} controls autoPlay playsInline preload="auto" />
          ) : (
            <button type="button" className="h-video__poster" onClick={() => setPlay(true)} aria-label="Lire le spot vidéo de la rentrée ISAGES">
              <img src={SPOT_POSTER} alt="" loading="lazy" />
              <span className="h-video__play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
              </span>
              <span className="h-video__label">Spot de la rentrée académique</span>
            </button>
          )}
        </Reveal>
      </div>
    </section>
  );
}

const extrait =(t, n = 210) => (t.length > n ? `${t.slice(0, t.lastIndexOf(' ', n))}…` : t);

export default function Home() {
  const vie = vieEtudiante.slice(0, 4);

  return (
    <>
      {/* 1. Accroche : 3 diapositives */}
      <Hero />

      {/* 2. Chiffres clés */}
      <section className="h-stats">
        <div className="wrap h-stats__grid">
          {chiffres.map(([n, t], i) => (
            <Reveal key={n} style={{ transitionDelay: `${i * 80}ms` }}>
              <strong><CountUp value={n} /></strong><span>{t}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Formations, par domaine */}
      <section className="section">
        <div className="wrap">
          <div className="stitle"><h2><Words>Nos domaines de formation</Words></h2></div>
          <div className="h-domains">
            {homeGroups.map((g, i) => (
              <Reveal className="h-domain" key={g.id} style={{ transitionDelay: `${i * 100}ms` }}>
                <Link to={domainLinks[g.id]} className="h-domain__link">
                  <span className="h-domain__media zoom">
                    <img src={g.items[0].image} alt="" loading="lazy" />
                    <span className="h-domain__count">{g.items.length} filières</span>
                  </span>
                  <span className="h-domain__body">
                    <span className="h-domain__num">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{domainLabels[g.id]}</h3>
                    <span className="h-domain__more">Découvrir <Icon name="arrow" size={15} /></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="h-center"><Link to="/formation/" className="btn btn--line">Voir toutes les formations</Link></p>
        </div>
      </section>

      {/* 4. L'institut */}
      <section className="section section--soft">
        <div className="wrap r-about">
          <Reveal>
            <p className="slogan">{site.slogan}</p>
            <p className="r-about__statement">
              Un institut <em>coté de bonne qualité</em>, reconnu dans la sous-région pour ses formations aux métiers de la santé et de la gestion.
            </p>
            <ul className="h-facts">
              {[
                ['calendar', 'Depuis 2014', 'Ex-ISFODEME, à Lomé'],
                ['award', 'Rang B minimum', 'Pour tous nos enseignants'],
                ['briefcase', 'Stages', 'Hôpitaux, pharmacies, agences'],
              ].map(([icon, t, d], i) => (
                <li key={t} style={{ '--i': i }}>
                  <span className="h-facts__icon"><Icon name={icon} size={22} /></span>
                  <span className="h-facts__txt"><strong>{t}</strong><span>{d}</span></span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="prose">
            <p>
              ISAGES (Institut Supérieur d'Administration des Sciences Économiques et de Gestion de Santé) est reconnu pour la particularité de son offre de formations en Licence et en Master dans les spécialités de la délégation médicale, de la gestion pharmaceutique et de la gestion des structures hospitalières.
            </p>
            <p>
              Le corps professoral est composé de médecins et de pharmaciens, enseignants-chercheurs dans les facultés des sciences de la santé des universités du Togo, et de spécialistes du marketing et de la communication.
            </p>
            <p><Link to="/a-propos/" className="link-arrow">Découvrir l'institut →</Link>&nbsp;&nbsp; <Link to="/accreditation-des-filieres/" className="link-arrow">Les accréditations →</Link></p>
          </Reveal>
        </div>
      </section>

      {/* 4 bis. Spot vidéo */}
      <VideoSpot />

      {/* 5. Bourses + double diplomation */}
      <section className="section">
        <div className="wrap duo">
          <Reveal className="duo__cta">
            <p className="duo__alert"><strong>Attention :</strong> des bourses d'études allant jusqu'à 100 % sont octroyées aux 100 premiers inscrits.</p>
            <p>Avec une rigueur pédagogique et un corps enseignant qualifié des universités publiques du Togo, <strong>ISAGES assure votre avenir professionnel</strong>.</p>
            <div className="actions">
              <Link to="/inscription/" className="btn btn--green">Inscrivez-vous maintenant</Link>
              <a href={site.brochure} className="btn btn--line-light" target="_blank" rel="noreferrer">Télécharger la brochure</a>
            </div>
          </Reveal>
          <Reveal className="card">
            <h2 className="group__title">Double diplomation en Master avec SUP'MANAGEMENT Burkina</h2>
            <ul className="list">
              {doubleDiplome.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 6. Vie étudiante */}
      <section className="section section--soft">
        <div className="wrap">
          <div className="stitle"><h2><Words>La vie à ISAGES</Words></h2></div>
          <div className="h-vie">
            {vie.map((v, i) => (
              <Reveal key={v.title} style={{ transitionDelay: `${i * 80}ms` }}>
                <Link to="/des-prix-dexcellence-gagnes/" className="h-vie__card">
                  <span className="zoom"><img src={v.photos[0][0]} alt={v.photos[0][1]} loading="lazy" /></span>
                  <h3>{v.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Témoignages */}
      <section className="section">
        <div className="wrap">
          <div className="stitle"><h2><Words>Ils ont été formés chez nous</Words></h2></div>
          <div className="h-testis">
            {temoignages.map((t, i) => (
              <Reveal as="figure" className="h-testi" key={t.name} style={{ transitionDelay: `${i * 80}ms` }}>
                <blockquote>« {extrait(t.text)} »</blockquote>
                <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
              </Reveal>
            ))}
          </div>
          <p className="h-center"><Link to="/a-propos/#temoignages" className="link-arrow">Lire les témoignages →</Link></p>
        </div>
      </section>

      {/* 8. Rentrée, bourses et inscription */}
      <CtaBand />

    </>
  );
}
