import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="wrap">
        <h1>404</h1>
        <p className="lead" style={{ margin: '12px 0 28px' }}>Cette page n'existe pas ou a été déplacée.</p>
        <Link to="/" className="btn btn--green">Retour à l'accueil</Link>
      </div>
    </section>
  );
}
