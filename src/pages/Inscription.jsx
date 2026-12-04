import { useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../data/site';
import { Reveal, PageHero, SectionTitle, FormNote } from '../components/ui';

const pieces = [
  "Scan de l'acte de naissance",
  'Scan du certificat de nationalité',
  'Scan du relevé de notes du BAC',
  "Une photo d'identité numérique (format passeport)",
];

export default function Inscription() {
  const [sent, setSent] = useState(false);
  // À relier au traitement serveur du site (Contact Form 7 ou API) avant la mise en ligne
  const submit = (e) => { e.preventDefault(); setSent(true); e.target.reset(); };

  return (
    <>
      <PageHero title="Procédure de pré-inscription" />

      <section className="section">
        <div className="wrap grid-2">
          <div>
            <SectionTitle title="Pièces pour l'inscription" />
            <Reveal><ol className="pieces">{pieces.map((p) => <li key={p}>{p}</li>)}</ol></Reveal>
            <Reveal className="notice" style={{ marginTop: 26 }}>
              <div>
                <h3>Finaliser à l'institut</h3>
                <p>Après la pré-inscription en ligne, vous devez vous rendre à l'institut pour finaliser votre inscription.</p>
              </div>
            </Reveal>
            <Reveal className="card" style={{ marginTop: 26 }}>
              <h3>Rentrée académique {site.rentreeYear}</h3>
              <p>Pour la rentrée académique prévue le <strong>{site.rentree}</strong>, les inscriptions, qui ont déjà commencé, se poursuivent au secrétariat de l'institut, au siège académique :</p>
              <ul className="footer__contact" style={{ listStyle: 'none', display: 'grid', gap: 10, marginTop: 16 }}>
                <li><span>{site.address}, {site.city} · {site.bp}</span></li>
                <li><span>{site.phones.join(' / ')}</span></li>
                <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              </ul>
            </Reveal>
          </div>

          <Reveal className="card">
            <h3>Formulaire de pré-inscription</h3>
            <p style={{ marginBottom: 22, color: 'var(--muted)' }}>Remplissez le formulaire ci-dessous et joignez vos pièces scannées.</p>
            <form className="form" onSubmit={submit}>
              <div className="field"><label htmlFor="nom">Votre nom <em>(obligatoire)</em></label><input id="nom" name="nom" required autoComplete="name" /></div>
              <div className="field"><label htmlFor="email">Votre e-mail <em>(obligatoire)</em></label><input id="email" name="email" type="email" required autoComplete="email" /></div>
              <div className="field">
                <label htmlFor="niveau">Niveau d'entrée <em>(obligatoire)</em></label>
                <select id="niveau" name="niveau" required defaultValue="">
                  <option value="" disabled>Choisir…</option>
                  <option>BTS</option>
                  <option>Licence</option>
                  <option>Master</option>
                </select>
              </div>
              <div className="field"><label htmlFor="fichiers">Vos fichiers scannés</label><input id="fichiers" name="fichiers" type="file" multiple /></div>
              <div className="field"><label htmlFor="message">Votre message</label><textarea id="message" name="message" /></div>
              <button className="btn btn--green" type="submit">Envoyer ma pré-inscription</button>
              <FormNote sent={sent} />
            </form>
          </Reveal>
        </div>
      </section>

      <section className="section section--tight section--soft">
        <div className="wrap" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/formation/" className="btn btn--line">Formation</Link>
          <Link to="/formation/imagerie-medicale/" className="btn btn--line">Imagerie médicale</Link>
          <Link to="/a-propos/" className="btn btn--line">À propos d'ISAGES</Link>
          <a href={site.brochure} target="_blank" rel="noreferrer" className="btn btn--gold">Brochure des formations</a>
        </div>
      </section>
    </>
  );
}
