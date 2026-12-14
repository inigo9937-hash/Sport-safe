import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './AppContext';
import Home from './pages/Home';
import ModoEncuentro from './pages/ModoEncuentro';
import Reportar from './pages/Reportar';
import Apoyo from './pages/Apoyo';
import EvaluaClub from './pages/EvaluaClub';
import Capsula from './pages/Capsula';
import Protocolos from './pages/Protocolos';
import MiClub from './pages/MiClub';
import Datos from './pages/Datos';
import Legal from './pages/Legal';
import LegalDatos from './pages/LegalDatos';
import LegalPacto from './pages/LegalPacto';
import Certificado from './pages/Certificado';
import Testigos from './pages/Testigos';
import TestigoDeclaracion from './pages/TestigoDeclaracion';
import ReportarArbitro from './pages/ReportarArbitro';
import Contactos from './pages/Contactos';
import ModoAficionado from './pages/ModoAficionado';
import Compartir from './pages/Compartir';
import Seguimiento from './pages/Seguimiento';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/modo-encuentro" element={<ModoEncuentro />} />
          <Route path="/reportar" element={<Reportar />} />
          <Route path="/apoyo" element={<Apoyo />} />
          <Route path="/evalua-club" element={<EvaluaClub />} />
          <Route path="/capsula" element={<Capsula />} />
          <Route path="/protocolos" element={<Protocolos />} />
          <Route path="/mi-club" element={<MiClub />} />
          <Route path="/datos" element={<Datos />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/legal/datos" element={<LegalDatos />} />
          <Route path="/legal/pacto" element={<LegalPacto />} />
          <Route path="/certificado" element={<Certificado />} />
          <Route path="/testigos" element={<Testigos />} />
          <Route path="/testigos/declarar/:id" element={<TestigoDeclaracion />} />
          <Route path="/reportar-arbitro" element={<ReportarArbitro />} />
          <Route path="/contactos" element={<Contactos />} />
          <Route path="/aficionado" element={<ModoAficionado />} />
          <Route path="/compartir" element={<Compartir />} />
          <Route path="/seguimiento" element={<Seguimiento />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}
