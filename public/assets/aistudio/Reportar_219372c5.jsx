import { useAppContext } from '../AppContext';
import ReportarJoven from './ReportarJoven';
import ReportarAdulto from './ReportarAdulto';
import ReportarArbitro from './ReportarArbitro';

export default function Reportar() {
  const { role } = useAppContext();
  if (role === 'joven') return <ReportarJoven />;
  if (role === 'arbitro') return <ReportarArbitro />;
  return <ReportarAdulto />;
}
