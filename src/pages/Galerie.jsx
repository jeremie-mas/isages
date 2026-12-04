import { useState } from 'react';
import { galerie } from '../data/institut';
import { Reveal, PageHero, Lightbox, useLightbox } from '../components/ui';

const filters = [
  ['tout', 'Toutes les photos'],
  ['diplome', 'Remise des diplômes'],
  ['visite', 'Visites'],
];

export default function Galerie() {
  const [f, setF] = useState('tout');
  const list = galerie.filter((g) => f === 'tout' || (f === 'diplome' ? g.src.includes('remise') : g.src.includes('visite')));
  const lb = useLightbox(list);

  return (
    <>
      <PageHero title="Galerie" />
      <section className="section">
        <div className="wrap">
          <div className="filter" role="tablist">
            {filters.map(([k, l]) => (
              <button key={k} className="tab" role="tab" aria-selected={f === k} onClick={() => setF(k)}>{l}</button>
            ))}
          </div>
          <div className="gallery" key={f}>
            {list.map((g, i) => (
              <Reveal key={g.src}>
                <button onClick={() => lb.open(i)} aria-label={`Agrandir : ${g.alt}`}>
                  <img src={g.src} alt={g.alt} loading="lazy" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Lightbox images={list} index={lb.index} onClose={lb.close} onMove={lb.move} />
    </>
  );
}
