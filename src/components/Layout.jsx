import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { nav, site } from '../data/site';
import { Icon, useAutoReveal } from './ui';
import SearchDialog from './Search';

function TopBar() {
  const tel = (p) => `tel:${p.replace(/\s/g, '')}`;
  return (
    <div className="topbar">
      <div className="wrap topbar__in">
        <div className="topbar__info">
          <span className="hide-md"><Icon name="pin" />Avenue Pya (Totsi), Lomé</span>
          <a href={tel(site.phones[0])}><Icon name="phone" />{site.phones[0]}</a>
          <a href={tel(site.phones[1])} className="hide-md">{site.phones[1]}</a>
          <a href={`mailto:${site.email}`} className="hide-sm"><Icon name="mail" />{site.email}</a>
        </div>
        <div className="topbar__right">
          <a href={site.brochure} target="_blank" rel="noreferrer" className="hide-sm"><Icon name="download" />Brochure</a>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [top, setTop] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();

  // Navbar transparente posée sur le hero (si la page en a un), fond blanc dès qu'on défile
  useEffect(() => {
    const id = requestAnimationFrame(() => setOverHero(!!document.querySelector('main .f-hero, main .page-hero')));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => { setOpen(false); setSub(null); }, [pathname]);
  // Ctrl+K (ou Cmd+K) ouvre la recherche
  useEffect(() => {
    const onKey = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(false); setSearchOpen(true); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    if (open && ref.current) setTop(ref.current.getBoundingClientRect().bottom);
  }, [open]);

  const isActive = (item) =>
    item.to === '/' ? pathname === '/' : item.children ? item.children.some((c) => pathname.startsWith(c.to)) || pathname.startsWith(item.to) : pathname.startsWith(item.to);

  return (
    <header ref={ref} style={top ? { '--hh': `${top}px` } : undefined} className={`header${overHero ? ' header--over' : ''}${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="wrap header__in">
        {/* Logo seul (sceau officiel, fond détouré) */}
        <Link to="/" className="brand brand--seal" aria-label="ISAGES, accueil">
          <img src="/images/logo-isages.webp" alt="ISAGES — Former des élites, c'est notre métier" width="217" height="240" />
          {/* Version blanche, affichée quand la navbar est transparente sur le hero */}
          <img className="brand__white" src="/images/logo-isages-blanc.webp" alt="" width="217" height="240" />
        </Link>

        <nav className="menu" aria-label="Menu principal">
          <ul>
            {nav.map((item, i) => (
              <li key={item.label} className={`${item.children ? 'has-sub' : ''}${sub === i ? ' sub-open' : ''}`}>
                {item.children ? (
                  <>
                    <button
                      className={`menu__link${isActive(item) ? ' active' : ''}`}
                      aria-expanded={sub === i}
                      onClick={() => setSub(sub === i ? null : i)}
                    >
                      {item.label}<Icon name="chevron" />
                    </button>
                    <div className="menu__sub">
                      {item.label === 'Formation' && (
                        <NavLink to="/formation/" end className="menu__subhead">Toutes les formations</NavLink>
                      )}
                      {item.children.map((c) => (
                        <NavLink key={c.to} to={c.to}>{c.label}</NavLink>
                      ))}
                    </div>
                  </>
                ) : (
                  <NavLink to={item.to} end={item.to === '/'} className="menu__link">{item.label}</NavLink>
                )}
              </li>
            ))}
          </ul>
          {/* Bouton visible dans le menu mobile uniquement */}
          <Link to="/inscription/" className="btn btn--gold menu__cta">S'inscrire</Link>
        </nav>

        <div className="header__actions">
          <button type="button" className="header__search" onClick={() => { setOpen(false); setSearchOpen(true); }} aria-label="Rechercher sur le site" title="Rechercher (Ctrl+K)">
            <Icon name="search" size={20} />
          </button>
          <Link to="/inscription/" className="btn btn--gold header__cta">S'inscrire</Link>
          <button className="burger" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          {/* Logo repris du flyer : sceau + « ISAGES » + nom complet (sans la mention d'agrément) */}
          <Link to="/" className="brand brand--flyer" aria-label="ISAGES, accueil">
            <img src="/images/sceau-blanc.png" alt="" width="194" height="200" />
            <span className="brand__text">
              <strong>ISAGES</strong>
              <small><span>Institut Supérieur d'Administration des Sciences</span> <span>Économiques et de Gestion de Santé</span></small>
            </span>
          </Link>
          <p className="footer__slogan">« {site.slogan}. »</p>
          <a className="btn btn--line-light" href={site.brochure} target="_blank" rel="noreferrer"><Icon name="download" />Brochure des formations</a>
        </div>
        {nav.filter((n) => n.children).map((n) => (
          <div key={n.label}>
            <h4>{n.label}</h4>
            <ul>
              {n.children.map((c) => <li key={c.to}><Link to={c.to}>{c.label}</Link></li>)}
            </ul>
          </div>
        ))}
        <div>
          <h4>L'institut</h4>
          <ul>
            <li><Link to="/a-propos/">À propos d'ISAGES</Link></li>
            <li><Link to="/accreditation-des-filieres/">Accréditations</Link></li>
            <li><Link to="/des-prix-dexcellence-gagnes/">Vie étudiante</Link></li>
            <li><Link to="/galerie/">Galerie</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer__contact">
            <li><Icon name="pin" /><span>{site.address}, {site.city}<br />{site.bp}</span></li>
            <li><Icon name="phone" /><span>{site.phones.join(' / ')}</span></li>
            <li><Icon name="mail" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="wrap footer__bottom-in">
          <span>Copyright © {year} ISAGES. Tous droits réservés.</span>
          <span className="footer__links">
            <Link to="/inscription/">Inscription</Link>
            <Link to="/galerie/">Galerie</Link>
            <Link to="/contact/">Contact</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      <button className={`to-top${show ? ' is-visible' : ''}`} aria-label="Retour en haut" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <Icon name="arrowUp" />
      </button>
      <nav className="mobile-bar" aria-label="Actions rapides">
        <Link to="/inscription/"><Icon name="edit" />Inscription</Link>
        <a href={site.brochure} target="_blank" rel="noreferrer"><Icon name="download" />Brochure</a>
        <Link to="/contact/"><Icon name="phone" />Contact</Link>
      </nav>
    </>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Laisse la page s'afficher, puis descend jusqu'à la section demandée
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  useAutoReveal(pathname);
  return null;
}

/* Effets liés au défilement : barre de progression en haut de l'écran
   et léger parallaxe des photos de hero (variable --py lue par le CSS) */
function ScrollFx() {
  const bar = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      if (still) return;
      document.querySelectorAll('.page-hero, .f-hero').forEach((h) => {
        const r = h.getBoundingClientRect();
        if (r.bottom > 0) h.style.setProperty('--py', `${Math.round(-r.top * 0.3)}px`);
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [pathname]);
  return <div className="scroll-progress" aria-hidden="true"><span ref={bar} /></div>;
}

export default function Layout() {
  const { pathname } = useLocation();
  return (
    <>
      <ScrollToTop />
      <ScrollFx />
      <a href="#contenu" className="skip">Aller au contenu</a>
      <TopBar />
      <Header />
      {/* Clé = adresse : chaque changement de page rejoue l'animation d'entrée */}
      <main id="contenu" key={pathname} className="page-in"><Outlet /></main>
      <Footer />
      <FloatingActions />
    </>
  );
}
