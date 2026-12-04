import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Formation from './pages/Formation';
import NouvelleFiliere from './pages/NouvelleFiliere';
import Imagerie from './pages/Imagerie';
import Licences from './pages/Licences';
import Masters from './pages/Masters';
import APropos from './pages/APropos';
import Inscription from './pages/Inscription';
import Galerie from './pages/Galerie';
import Contact from './pages/Contact';
import Accreditations from './pages/Accreditations';
import VieEtudiante from './pages/VieEtudiante';
import NotFound from './pages/NotFound';

// Les chemins reprennent exactement les adresses du site actuel
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="formation" element={<Formation />} />
        <Route path="formation/nouvelle-filiere-paramedicale" element={<NouvelleFiliere />} />
        <Route path="formation/imagerie-medicale" element={<Imagerie />} />
        <Route path="formation/licences-professionnelles" element={<Licences />} />
        <Route path="formation/masters-professionnels" element={<Masters />} />
        <Route path="a-propos" element={<APropos />} />
        {/* Anciennes pages « À propos » : regroupées sur /a-propos/ */}
        <Route path="institut" element={<Navigate to="/a-propos/#presentation" replace />} />
        <Route path="isages-dans-levolution-de-lassurance-qualite" element={<Navigate to="/a-propos/#qualite" replace />} />
        <Route path="profession" element={<Navigate to="/a-propos/" replace />} />
        <Route path="professeurs" element={<Navigate to="/a-propos/#enseignement" replace />} />
        <Route path="methodes" element={<Navigate to="/a-propos/#enseignement" replace />} />
        <Route path="temoignage" element={<Navigate to="/a-propos/#temoignages" replace />} />
        <Route path="inscription" element={<Inscription />} />
        <Route path="galerie" element={<Galerie />} />
        <Route path="contact" element={<Contact />} />
        <Route path="accreditation-des-filieres" element={<Accreditations />} />
        <Route path="des-prix-dexcellence-gagnes" element={<VieEtudiante />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
