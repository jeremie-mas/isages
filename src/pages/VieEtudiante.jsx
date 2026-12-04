import { vieEtudiante } from '../data/institut';
import { Reveal, PageHero, Lightbox, useLightbox } from '../components/ui';

export default function VieEtudiante() {
  const all = vieEtudiante.flatMap((s) => s.photos.map(([src, alt]) => ({ src, alt })));
  const lb = useLightbox(all);
  let offset = 0;
  return (
    <>
      <PageHero title="Des prix d'excellence gagnés" />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          {vieEtudiante.map((s) => {
            const start = offset;
            offset += s.photos.length;
            return (
              <div className="story" key={s.title}>
                <Reveal className="story__text">
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                </Reveal>
                <Reveal className="story__photos">
                  {s.photos.map(([src, alt], j) => (
                    <button key={src} onClick={() => lb.open(start + j)} aria-label={`Agrandir : ${alt}`} title={alt}>
                      <img src={src} alt={alt} loading="lazy" />
                    </button>
                  ))}
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>
      <Lightbox images={all} index={lb.index} onClose={lb.close} onMove={lb.move} />
    </>
  );
}
