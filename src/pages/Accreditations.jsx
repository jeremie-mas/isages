import { accreditations as a } from '../data/institut';
import { Reveal, PageHero, Lightbox, useLightbox } from '../components/ui';

export default function Accreditations() {
  const images = a.images.map((src, i) => ({ src, alt: `Accréditation ${i + 1}` }));
  const lb = useLightbox(images);
  return (
    <>
      <PageHero title="Accréditation des formations" />
      <section className="section">
        <div className="wrap">
          <Reveal className="lead" style={{ maxWidth: 820, marginBottom: 40 }}><p>{a.intro}</p></Reveal>
          <div className="accr">
            {images.map((im, i) => (
              <Reveal key={im.src}>
                <button onClick={() => lb.open(i)} aria-label={`Agrandir : ${im.alt}`}><img src={im.src} alt={im.alt} loading="lazy" /></button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Lightbox images={images} index={lb.index} onClose={lb.close} onMove={lb.move} />
    </>
  );
}
