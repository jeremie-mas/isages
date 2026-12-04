import { useState, useId } from 'react';
import { Reveal, Icon } from './ui';

/* Briques communes aux pages Formation : chiffres, sommaire, onglets, accordéon, explorateur. */

/* Bandeau de repères (durée, crédits, diplôme…) */
export function FactsBar({ items }) {
  return (
    <div className="fx-facts">
      <div className="wrap fx-facts__grid">
        {items.map(([k, v], i) => (
          <Reveal key={k} style={{ transitionDelay: `${i * 70}ms` }}>
            <strong>{k}</strong><span>{v}</span>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* Sommaire collant de la page */
export function PageNav({ items }) {
  return (
    <nav className="ap-nav" aria-label="Sommaire de la page">
      <div className="wrap ap-nav__in">
        {items.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </div>
    </nav>
  );
}

/* Onglets */
export function Tabs({ tabs }) {
  const [cur, setCur] = useState(0);
  const id = useId();
  return (
    <div className="fx-tabs">
      <div className="fx-tabs__list" role="tablist">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={i === cur}
            aria-controls={`${id}-p${i}`}
            className="fx-tabs__btn"
            onClick={() => setCur(i)}
          >
            {t.label}{t.count != null && <span>{t.count}</span>}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.label} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== cur} className="fx-tabs__panel">
          {t.content}
        </div>
      ))}
    </div>
  );
}

/* Accordéon : un seul élément ouvert à la fois */
export function Accordion({ items, first = 0 }) {
  const [open, setOpen] = useState(first);
  return (
    <div className="fx-acc">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <Reveal className={`fx-acc__item${on ? ' on' : ''}`} key={it.title} style={{ transitionDelay: `${i * 60}ms` }}>
            <button className="fx-acc__head" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
              <span className="fx-acc__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="fx-acc__title">{it.title}</span>
              <span className="fx-acc__sign" aria-hidden="true" />
            </button>
            <div className="fx-acc__body"><div>{it.content}</div></div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* Explorateur des domaines (Licences / Masters) : liste des domaines à gauche, détail à droite */
export function DomainExplorer({ data }) {
  const [cur, setCur] = useState(0);
  const d = data[cur];
  const total = (x) => x.mentions.reduce((n, m) => n + m.specialites.length, 0);
  return (
    <Reveal className="fx-explorer">
      <div className="fx-explorer__nav" role="tablist" aria-label="Domaines">
        {data.map((x, i) => (
          <button key={x.domaine} role="tab" aria-selected={i === cur} onClick={() => setCur(i)} className="fx-explorer__btn">
            <span className="fx-explorer__name">{x.domaine}{x.nouveau && <em>Nouveau</em>}</span>
            <span className="fx-explorer__count">{total(x)}</span>
          </button>
        ))}
      </div>
      <div className="fx-explorer__panel" role="tabpanel" key={cur}>
        <p className="fx-explorer__label">Domaine</p>
        <h3>{d.domaine}</h3>
        {d.mentions.map((m, j) => (
          <div className="fx-mention" key={`${m.mention}-${j}`}>
            <h4>Mention · {m.mention}</h4>
            <ul>
              {m.specialites.map((s, k) => (
                <li key={s} style={{ '--i': k }}><Icon name="check" size={14} />{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
