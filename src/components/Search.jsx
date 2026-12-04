import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from './ui';
import { search } from '../data/search';

const suggestions = ['Imagerie médicale', 'Licence', 'Master', 'Bourses', 'Inscription', 'Délégation médicale'];

/* Fenêtre de recherche : s'ouvre avec l'icône loupe ou Ctrl+K, se ferme avec Échap */
export default function SearchDialog({ open, onClose }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const navigate = useNavigate();
  const results = useMemo(() => search(q), [q]);

  useEffect(() => {
    if (!open) return;
    setQ(''); setSel(0);
    const t = setTimeout(() => input.current?.focus(), 30);
    document.body.classList.add('no-scroll');
    return () => { clearTimeout(t); document.body.classList.remove('no-scroll'); };
  }, [open]);
  useEffect(() => setSel(0), [q]);

  if (!open) return null;

  const go = (r) => {
    onClose();
    if (r.href) window.open(r.href, '_blank', 'noopener');
    else navigate(r.to);
  };
  const onKey = (e) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter' && results[sel]) go(results[sel]);
  };

  return (
    <div className="srch" role="dialog" aria-modal="true" aria-label="Rechercher sur le site" onKeyDown={onKey}>
      <div className="srch__backdrop" onClick={onClose} />
      <div className="srch__box">
        <div className="srch__field">
          <Icon name="search" size={20} />
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher une formation, une page, une information…"
            aria-label="Rechercher"
            aria-controls="srch-results"
          />
          <button type="button" className="srch__close" onClick={onClose} aria-label="Fermer la recherche"><Icon name="close" size={18} /></button>
        </div>

        {!q.trim() ? (
          <div className="srch__empty">
            <p>Recherches fréquentes</p>
            <div className="srch__chips">
              {suggestions.map((s) => <button type="button" key={s} onClick={() => setQ(s)}>{s}</button>)}
            </div>
          </div>
        ) : results.length ? (
          <ul className="srch__list" id="srch-results" role="listbox">
            {results.map((r, i) => (
              <li key={`${r.title}-${r.type}-${i}`} role="option" aria-selected={i === sel}>
                <button type="button" className={i === sel ? 'on' : ''} onMouseEnter={() => setSel(i)} onClick={() => go(r)}>
                  <span className="srch__type">{r.type}</span>
                  <span className="srch__title">{r.title}{r.meta && <small>{r.meta}</small>}</span>
                  <Icon name="arrow" size={16} />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="srch__empty"><p>Aucun résultat pour « {q} ». Essayez « licence », « master » ou « inscription ».</p></div>
        )}

        <div className="srch__foot"><span><kbd>↑</kbd><kbd>↓</kbd> naviguer</span><span><kbd>Entrée</kbd> ouvrir</span><span><kbd>Échap</kbd> fermer</span></div>
      </div>
    </div>
  );
}
