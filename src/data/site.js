// Informations générales et navigation — reprises du site isagestogo.com

const UP = 'https://www.isagestogo.com/wp-content/uploads';
export const img = (path) => `${UP}/${path}`;

export const site = {
  name: 'ISAGES',
  slogan: "Former des élites, c'est notre métier",
  fullName: "Institut Supérieur d'Administration des Sciences Économiques et de Gestion de Santé",
  logo: img('2017/10/logo.jpg'),
  brochure: '/documents/ISAGES-brochure-formations.pdf', // nouvelle brochure (design du site)
  address: "Avenue Pya (Totsi), non loin de la station d'essence SANOL de Totsi",
  city: 'Lomé, Togo',
  bp: '18 BP 363',
  phones: ['+228 22 51 56 57', '+228 91 78 50 14', '+228 97 37 23 28'],
  email: 'contact@isagestogo.com',
  // La rentrée a déjà commencé : les inscriptions se poursuivent
  rentree: 'En cours',
};

// Même arborescence et mêmes adresses que le site WordPress actuel
export const nav = [
  { label: 'Accueil', to: '/' },
  {
    label: 'Formation',
    to: '/formation/',
    children: [
      { label: 'Nouvelle filière paramédicale', to: '/formation/nouvelle-filiere-paramedicale/' },
      { label: 'Licences professionnelles (Bac+3)', to: '/formation/licences-professionnelles/' },
      { label: 'Masters professionnels (Bac+5)', to: '/formation/masters-professionnels/' },
    ],
  },
  { label: 'À propos', to: '/a-propos/' },
  { label: 'Inscription', to: '/inscription/' },
  { label: 'Galerie', to: '/galerie/' },
  { label: 'Contact', to: '/contact/' },
];

export const usefulLinks = [
  { label: 'Formation', to: '/formation/' },
  { label: 'Imagerie médicale', to: '/formation/imagerie-medicale/' },
  { label: 'Témoignages', to: '/a-propos/#temoignages' },
  { label: 'Inscription', to: '/inscription/' },
];
