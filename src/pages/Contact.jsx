import { useState } from 'react';
import { site } from '../data/site';
import { Reveal, PageHero, SectionTitle, FormNote } from '../components/ui';

// Repère utilisé pour la carte : à remplacer par les coordonnées GPS exactes de l'institut si besoin
const MAP_QUERY = 'Station SANOL Totsi, Lomé, Togo';

export default function Contact() {
  const [sent, setSent] = useState(false);
  // À relier au traitement serveur du site (Contact Form 7 ou API) avant la mise en ligne
  const submit = (e) => { e.preventDefault(); setSent(true); e.target.reset(); };

  const cards = [
    ['pin', 'Siège', <>{site.address}<br />{site.city} · {site.bp}</>],
    ['phone', 'Téléphone', site.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, '')}`} style={{ display: 'block' }}>{p}</a>)],
    ['mail', 'E-mail', <a href={`mailto:${site.email}`}>{site.email}</a>],
  ];

  return (
    <>
      <PageHero title="Contact" />
      <section className="section">
        <div className="wrap grid-2">
          <div>
            <SectionTitle title="Nous trouver" />
            <div className="contact-cards">
              {cards.map(([icon, t, c], i) => (
                <Reveal className="contact-card" key={t}>
                  <div><strong>{t}</strong><div>{c}</div></div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="card">
            <h3>Formulaire de contact</h3>
            <form className="form" onSubmit={submit}>
              <div className="form__row">
                <div className="field"><label htmlFor="c-nom">Votre nom <em>(obligatoire)</em></label><input id="c-nom" required autoComplete="name" /></div>
                <div className="field"><label htmlFor="c-email">Votre e-mail <em>(obligatoire)</em></label><input id="c-email" type="email" required autoComplete="email" /></div>
              </div>
              <div className="field"><label htmlFor="c-objet">Objet</label><input id="c-objet" /></div>
              <div className="field"><label htmlFor="c-msg">Votre message</label><textarea id="c-msg" required /></div>
              <button className="btn btn--green" type="submit">Envoyer</button>
              <FormNote sent={sent} />
            </form>
          </Reveal>
        </div>
      </section>

      {/* Plan d'accès */}
      <section className="map-sec">
        <div className="wrap">
          <Reveal className="map">
            <iframe
              title="Plan d'accès à ISAGES, Totsi, Lomé"
              src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map__card">
              <strong>ISAGES</strong>
              <p>{site.address}<br />{site.city}</p>
              <a className="btn btn--green" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`} target="_blank" rel="noreferrer">Itinéraire</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
