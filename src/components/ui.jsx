import { Fragment, useEffect, useRef, useState, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site, img } from '../data/site';

/* Icônes au trait (SVG) */
const paths = {
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 2-10 7L2 6',
  pin: 'M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  chevron: 'm6 9 6 6 6-6',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  arrowLeft: 'M19 12H5M11 18l-6-6 6-6',
  arrowUp: 'M12 19V5M6 11l6-6 6 6',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  check: 'M20 6 9 17l-5-5',
  close: 'M18 6 6 18M6 6l12 12',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  quote: 'M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6a5 5 0 0 1-5 5M20 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6a5 5 0 0 1-5 5',
  award: 'M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM8.2 13.9 7 23l5-3 5 3-1.2-9.1',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  book: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',
  briefcase: 'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16',
  flag: 'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  calendar: 'M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM16 2v4M8 2v4M3 10h18',
};
/* Icônes pleines, dans le style du site en ligne : combiné de téléphone, enveloppe, repère */
const solid = {
  phone: 'M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.32.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z',
  mail: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z',
};
export function Icon({ name, size = 18 }) {
  if (solid[name]) {
    return (
      <svg className="icon icon--solid" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={solid[name]} />
      </svg>
    );
  }
  if (name === 'search') {
    // loupe épaisse, comme celle du site en ligne
    return (
      <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" />
      </svg>
    );
  }
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

/* Apparition douce au défilement (désactivée si l'utilisateur réduit les animations) */
const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export function Reveal({ as: Tag = 'div', delay, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(reduce);
  useEffect(() => {
    if (reduce || !ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: '0px 0px -40px 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal${seen ? ' in' : ''} ${className}`.trim()} {...rest}>{children}</Tag>;
}

/* Chiffre qui défile jusqu'à sa valeur quand il apparaît (« 88,75 % », « 100 % »).
   Les années et les textes sans nombre restent fixes. */
export function CountUp({ value, duration = 1400 }) {
  const m = /^(\d+)(?:,(\d+))?(.*)$/.exec(value);
  const target = m ? parseFloat(`${m[1]}.${m[2] || 0}`) : NaN;
  const animate = !reduce && m && target < 1900;
  const decimals = m && m[2] ? m[2].length : 0;
  const ref = useRef(null);
  const [n, setN] = useState(animate ? 0 : target);
  useEffect(() => {
    if (!animate || !ref.current) return;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration);
        setN(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [animate, target, duration]);
  if (!m) return value;
  return <span ref={ref}>{n.toFixed(decimals).replace('.', ',')}{m[3]}</span>;
}

/* Apparition automatique des blocs de texte des pages (titres, listes, cartes, paragraphes) */
const AUTO = '.stitle, .page-hero h1, .prose > p, .list > li, .card, .dipl__card, .dd, .domain, .block, .step, .person, .feature, .mention, .stats tbody tr, .notice, .quote-figure';
export function useAutoReveal(key) {
  useEffect(() => {
    if (reduce) return;
    let io;
    const t = setTimeout(() => {
      // Listes placées dans un bloc déjà animé : leurs lignes arrivent en cascade
      document.querySelectorAll('.reveal .list > li').forEach((li) => {
        li.style.setProperty('--i', Math.min([...li.parentElement.children].indexOf(li), 8));
        li.classList.add('si');
      });
      const els = [...document.querySelectorAll(AUTO)].filter((el) => !el.closest('.reveal, .aa'));
      io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), { rootMargin: '0px 0px -40px 0px' });
      els.forEach((el) => {
        const sibs = el.parentElement ? [...el.parentElement.children] : [];
        el.style.setProperty('--i', Math.min(sibs.indexOf(el), 8));
        el.classList.add('aa');
        io.observe(el);
      });
    }, 30);
    return () => { clearTimeout(t); io?.disconnect(); };
  }, [key]);
}


/* Titre animé mot par mot (chaque mot remonte derrière un masque) */
export function Words({ children }) {
  if (typeof children !== 'string') return children;
  return children.split(' ').map((w, i) => (
    <Fragment key={i}>{i > 0 && ' '}<span className="wd"><span style={{ '--w': i }}>{w}</span></span></Fragment>
  ));
}

/* En-tête de page : titre + fil d'Ariane */
/* Photo de fond du hero de chaque page : images du site en ligne,
   ou photos libres Unsplash (À propos, Inscription, Galerie, Contact) */
const HERO_IMAGES = [
  ['/formation/imagerie-medicale', img('2025/09/imagerie_medicale_2025_09_03_11_49.png')],
  ['/formation/nouvelle-filiere-paramedicale', img('2025/09/imagerie_medicale_2025_09_03_11_49.png')],
  ['/formation/licences-professionnelles', img('2025/09/visite_medicale_original.png')],
  ['/formation/masters-professionnels', img('2025/09/science_de_la_sante_original.png')],
  ['/formation', img('2018/08/gestion-equipement-sanitaires-min.jpg')],
  ['/a-propos', 'https://images.unsplash.com/photo-1731357266501-fc8594f84707?w=1920&q=75&auto=format&fit=crop', 'center 35%'],
  ['/inscription', 'https://images.unsplash.com/photo-1765650114706-6f71e3cc904a?w=1920&q=75&auto=format&fit=crop', 'center 30%'],
  ['/galerie', 'https://images.unsplash.com/photo-1584365098838-50ccef838f4a?w=1920&q=75&auto=format&fit=crop', 'center 30%'],
  ['/contact', 'https://images.unsplash.com/photo-1758876202167-f81c995c3fdc?w=1920&q=75&auto=format&fit=crop', 'center 30%'],
  ['/accreditation-des-filieres', img('2017/09/remise_diplome10.jpg')],
  ['/des-prix-dexcellence-gagnes', img('2019/09/Remise-des-medailles-min-1.jpg')],
];

export function PageHero({ title, crumbs = [], image }) {
  const { pathname } = useLocation();
  const entry = HERO_IMAGES.find(([p]) => pathname.startsWith(p));
  const bg = image || entry?.[1] || img('2018/08/visite-Tongmei-min.jpg');
  return (
    <section className="page-hero page-hero--img">
      <div className="page-hero__bg" style={{ backgroundImage: `url(${bg})`, backgroundPosition: (!image && entry?.[2]) || undefined }} aria-hidden="true" />
      <div className="wrap">
        <nav className="crumbs" aria-label="Fil d'Ariane">
          <Link to="/">Accueil</Link>
          {crumbs.map((c) => (
            <span key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : c.label}</span>
          ))}
          <span aria-current="page">{title}</span>
        </nav>
        <h1><Words>{title}</Words></h1>
      </div>
    </section>
  );
}

export function SectionTitle({ title, intro, center = false }) {
  return (
    <div className={`stitle${center ? ' stitle--center' : ''}`}>
      <h2><Words>{title}</Words></h2>
      {intro && <p className="stitle__intro">{intro}</p>}
    </div>
  );
}

export function CheckList({ items, className = '' }) {
  return (
    <ul className={`list ${className}`}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

/* Bandeau « bourses + inscription » */
/* Bloc de fin de page (avant le pied de page) : rentrée, bourses, étapes d'inscription */
const etapes = [
  ['Pré-inscription', 'En ligne, en quelques minutes'],
  ['Dossier', "À déposer au secrétariat de l'institut"],
  ['Rentrée', 'Déjà commencée : rejoignez-nous'],
];
export function CtaBand() {
  return (
    <section className="pf">
      <div className="pf__bg" aria-hidden="true" style={{ backgroundImage: `url(${img('2018/08/visite-Tongmei-3-min.jpg')})` }} />
      <div className="wrap pf__in">
        <Reveal className="pf__main">
          <p className="pf__eyebrow"><span className="pf__dot" />Pré-inscriptions ouvertes</p>
          <h2 className="pf__title">La rentrée a commencé, <span>les inscriptions continuent</span></h2>
          <p className="pf__text">Avec une rigueur pédagogique et des enseignants issus des universités publiques du Togo, ISAGES prépare votre avenir professionnel.</p>
          <ol className="pf__steps">
            {etapes.map(([t, d], i) => (
              <li key={t} style={{ '--i': i }}>
                <span className="pf__num">{i + 1}</span>
                <span><strong>{t}</strong><small>{d}</small></span>
              </li>
            ))}
          </ol>
          <div className="pf__actions">
            <Link to="/inscription/" className="btn pf__btn">Pré-inscription en ligne <Icon name="arrow" size={17} /></Link>
            <a href={site.brochure} className="btn pf__btn--ghost" target="_blank" rel="noreferrer"><Icon name="download" size={17} /> Télécharger la brochure</a>
          </div>
        </Reveal>
        <Reveal className="pf__side" style={{ transitionDelay: '150ms' }}>
          <div className="pf__bourse">
            <p className="pf__bourse-label">Bourses d'études</p>
            <p className="pf__bourse-num">jusqu'à <strong><CountUp value="100 %" /></strong></p>
            <p className="pf__bourse-text">Octroyées aux <strong>100 premiers inscrits</strong>. Ne tardez pas à déposer votre dossier.</p>
          </div>
          <ul className="pf__contact">
            <li><Icon name="phone" size={17} /><span>{site.phones.map((t) => <a key={t} href={`tel:${t.replace(/\s/g, '')}`}>{t}</a>)}</span></li>
            <li><Icon name="mail" size={17} /><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><Icon name="pin" size={17} /><span>{site.city}</span></li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* Visionneuse de photos */
export function Lightbox({ images, index, onClose, onMove }) {
  const open = index !== null;
  const key = useCallback((e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowRight') onMove(1);
    if (e.key === 'ArrowLeft') onMove(-1);
  }, [onClose, onMove]);
  useEffect(() => {
    if (!open) return;
    document.addEventListener('keydown', key);
    document.body.classList.add('no-scroll');
    return () => { document.removeEventListener('keydown', key); document.body.classList.remove('no-scroll'); };
  }, [open, key]);
  if (!open) return null;
  const im = images[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo agrandie" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button className="lightbox__btn lightbox__close" onClick={onClose} aria-label="Fermer"><Icon name="close" size={22} /></button>
      {images.length > 1 && <button className="lightbox__btn lightbox__prev" onClick={() => onMove(-1)} aria-label="Photo précédente"><Icon name="arrowLeft" size={22} /></button>}
      <figure key={im.src}>
        <img src={im.src} alt={im.alt} />
        {im.alt && <figcaption>{im.alt} <span>{index + 1} / {images.length}</span></figcaption>}
      </figure>
      {images.length > 1 && <button className="lightbox__btn lightbox__next" onClick={() => onMove(1)} aria-label="Photo suivante"><Icon name="arrow" size={22} /></button>}
    </div>
  );
}
export function useLightbox(images) {
  const [index, setIndex] = useState(null);
  return {
    index,
    open: (i) => setIndex(i),
    close: () => setIndex(null),
    move: (d) => setIndex((i) => (i + d + images.length) % images.length),
  };
}

/* Formulaire : les champs reprennent ceux du site. L'envoi doit être relié au serveur. */
export function FormNote({ sent }) {
  return sent ? (
    <p className="form-note form-note--ok" role="status">Merci, votre demande a bien été enregistrée. L'institut vous recontactera.</p>
  ) : null;
}
