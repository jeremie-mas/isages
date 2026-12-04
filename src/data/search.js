// Index de la recherche du site : pages, formations (spécialités) et informations pratiques
import { site } from './site';
import { licences, masters, nouvellesFilieres } from './formations';

const pages = [
  { title: 'Accueil', type: 'Page', to: '/', text: `${site.slogan} ISAGES ex-ISFODEME Lomé institut santé gestion administration` },
  { title: 'Toutes les formations', type: 'Page', to: '/formation/', text: 'Formation LMD licence master domaines filières compétences métiers débouchés' },
  { title: 'Licences professionnelles (Bac+3)', type: 'Formation', to: '/formation/licences-professionnelles/', text: 'Licence Bac+3 six semestres spécialités stages' },
  { title: 'Masters professionnels (Bac+5)', type: 'Formation', to: '/formation/masters-professionnels/', text: "Master Bac+5 quatre semestres double diplôme SUP'MANAGEMENT Burkina anesthésie" },
  { title: 'Nouvelle filière paramédicale : imagerie médicale', type: 'Formation', to: '/formation/nouvelle-filiere-paramedicale/', text: 'Imagerie médicale licence génie biomédical radiologie 6 semestres admission débouchés' },
  { title: 'Master en imagerie médicale', type: 'Formation', to: '/formation/imagerie-medicale/', text: 'Master imagerie médicale compétences techniques admission dossier' },
  { title: "À propos d'ISAGES", type: 'Page', to: '/a-propos/', text: 'Présentation mission objectifs qualité insertion enseignants professeurs méthodes' },
  { title: 'Témoignages', type: 'Page', to: '/a-propos/#temoignages', text: 'Anciens étudiants diplômés avis témoignages' },
  { title: 'Inscription et pré-inscription', type: 'Page', to: '/inscription/', text: `Inscription pré-inscription dossier admission frais bourses rentrée ${site.rentree}` },
  { title: 'Bourses d’études', type: 'Info', to: '/inscription/', text: "Bourses d'études jusqu'à 100 % pour les 100 premiers inscrits" },
  { title: 'Accréditations des filières', type: 'Page', to: '/accreditation-des-filieres/', text: 'Accréditation CAMES agrément État togolais reconnaissance' },
  { title: 'Vie étudiante et prix d’excellence', type: 'Page', to: '/des-prix-dexcellence-gagnes/', text: 'Vie étudiante prix excellence activités sorties' },
  { title: 'Galerie photos', type: 'Page', to: '/galerie/', text: 'Galerie photos images campus étudiants' },
  { title: 'Contact et plan d’accès', type: 'Page', to: '/contact/', text: `Contact ${site.address} ${site.city} ${site.bp} ${site.phones.join(' ')} ${site.email} carte itinéraire` },
  { title: 'Brochure des formations (PDF)', type: 'Document', href: site.brochure, text: 'Brochure PDF télécharger formations' },
];

const specialites = (list, niveau, to) =>
  list.flatMap((d) => d.mentions.flatMap((m) => m.specialites.map((s) => ({
    title: s,
    type: niveau,
    to,
    text: `${niveau} ${m.mention} ${d.domaine}`,
    meta: `${m.mention} · ${d.domaine}`,
  }))));

const filieres = nouvellesFilieres.map((f) => ({ title: f.title, type: f.tag, to: f.to, text: f.text }));

export const searchIndex = [
  ...pages,
  ...filieres,
  ...specialites(licences, 'Licence', '/formation/licences-professionnelles/'),
  ...specialites(masters, 'Master', '/formation/masters-professionnels/'),
];

// Recherche sans tenir compte des accents ni des majuscules
export const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function search(query, limit = 8) {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return searchIndex
    .map((item) => {
      const title = norm(item.title);
      const hay = `${title} ${norm(item.text || '')}`;
      if (!words.every((w) => hay.includes(w))) return null;
      // les correspondances dans le titre passent en premier
      const score = words.reduce((n, w) => n + (title.startsWith(w) ? 4 : title.includes(w) ? 2 : 0), 0) + (item.type === 'Page' || item.type === 'Formation' ? 1 : 0);
      return { item, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.item);
}
