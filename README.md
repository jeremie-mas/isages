# Site ISAGES — refonte (version retenue)

Refonte du site isagestogo.com en React (Vite + React Router).
Les pages et leurs adresses sont les mêmes que sur le site WordPress actuel.

## Lancer le site en local

```
npm install
npm run dev
```

## Créer la version à mettre en ligne

```
npm run build
```

Le dossier `dist/` contient le site prêt à déposer sur l'hébergement.
Le fichier `.htaccess` (serveur Apache) renvoie toutes les adresses vers `index.html`, ce qui permet d'ouvrir directement une page comme `/institut/`.

## Où modifier les contenus

| Fichier | Contenu |
|---|---|
| `src/data/site.js` | Coordonnées, date de rentrée, menu |
| `src/data/formations.js` | Filières, Licences, Masters, nouvelle filière, imagerie médicale |
| `src/data/institut.js` | Institut, assurance qualité, profession, professeurs, méthodes, témoignages, galerie |

## Style

- `src/styles.css` : base commune (couleurs, menu, pages, formulaires).
- `src/refonte.css` : la refonte retenue (accueil, en-têtes de page, animations discrètes). Chargé après `styles.css`.

## Pages

| Adresse | Page |
|---|---|
| `/` | Accueil |
| `/formation/` | Formation et filières |
| `/formation/nouvelle-filiere-paramedicale/` | Nouvelle filière paramédicale |
| `/formation/imagerie-medicale/` | Imagerie médicale |
| `/formation/licences-professionnelles/` | Licences professionnelles |
| `/formation/masters-professionnels/` | Masters professionnels |
| `/isages-dans-levolution-de-lassurance-qualite/` | Assurance qualité |
| `/institut/` | Institut |
| `/profession/` | Profession |
| `/professeurs/` | Professeurs |
| `/methodes/` | Méthodes |
| `/temoignage/` | Témoignage |
| `/inscription/` | Inscription |
| `/galerie/` | Galerie |
| `/contact/` | Contact |
| `/accreditation-des-filieres/` | Accréditations |
| `/des-prix-dexcellence-gagnes/` | Vie étudiante (prix d'excellence) |

## À faire avant la mise en ligne

- **Formulaires** : les formulaires d'inscription et de contact affichent une confirmation, mais n'envoient encore rien. Il faut les relier à un service d'envoi (API du WordPress, Formspree, script PHP…).
- **Images** : elles sont chargées depuis `isagestogo.com/wp-content/uploads`. Pour un site indépendant, copiez-les dans `public/images/` et changez la fonction `img()` dans `src/data/site.js`.
