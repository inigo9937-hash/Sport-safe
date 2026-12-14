import { FileLock2, Lock } from 'lucide-react';
import { Page } from '../components/Shell';

export default function LegalDatos() {
  return (
    <Page title="Protección de datos" back narrow>
      <div className="kicker">RGPD · LOPDGDD</div>
      <h1 className="page-title">Cláusula informativa de protección de datos</h1>
      <p className="page-desc">
        Texto legal mostrado antes de enviar un reporte o al registrar un club.
      </p>

      <div className="card">
        <div className="card-title"><FileLock2 size={18} aria-hidden="true" /> Responsable del tratamiento</div>
        <div className="card-sub">
          El Club / Centro Educativo / Entidad Gestora, actuando a través de su Delegado/a de
          Protección del Menor.
        </div>
      </div>

      <div className="card">
        <div className="card-title">Finalidad</div>
        <div className="card-sub">
          Gestión confidencial de alertas sobre discriminación y racismo, activación de medidas de
          protección a menores, acompañamiento psicosocial/jurídico a víctimas y generación de
          estadísticas agregadas y anónimas para el Observatorio de Convivencia.
        </div>
      </div>

      <div className="card">
        <div className="card-title">Legitimación</div>
        <div className="card-sub">
          Cumplimiento de una obligación legal (art. 6.1.c RGPD) derivada de la LOPIVI (LO 8/2021),
          la Ley 19/2007 contra la violencia y el racismo en el deporte, y la Ley 15/2022 integral
          para la igualdad de trato.
        </div>
      </div>

      <div className="banner privacy">
        <Lock size={16} aria-hidden="true" />
        <span>
          Garantías para menores: los reportes emitidos por menores de 14 años se tramitan bajo el
          principio del interés superior del menor, restringiendo el acceso exclusivamente al
          Delegado/a de Protección. Queda prohibida la difusión pública de imágenes o audios donde
          aparezcan menores identificables; todo archivo multimedia se custodia solo como prueba
          pericial o disciplinaria.
        </span>
      </div>

      <div className="card">
        <div className="card-title">Conservación y destinatarios</div>
        <div className="card-sub">
          Los datos identificativos se conservan bloqueados durante el plazo de prescripción de las
          acciones disciplinarias o penales (art. 510 Código Penal) y solo se ceden a federaciones
          deportivas, administraciones educativas, Fuerzas y Cuerpos de Seguridad o Fiscalía cuando
          exista obligación legal o consentimiento expreso de la víctima/representantes legales.
        </div>
      </div>
    </Page>
  );
}
