# JuegoLimpio · Sport-safe

**JuegoLimpio** es un prototipo web progresivo (PWA) para promover entornos seguros en el deporte base y escolar. Incluye contenidos formativos, protocolos orientativos y formularios para registrar situaciones de racismo, machismo, drogas, robos y violencia.

> **Aviso importante:** es una demostración técnica, no un canal profesional de protección ni un servicio de emergencias. En su estado actual no garantiza confidencialidad, notificación a responsables ni respuesta ante un incidente. **No introduzcas datos reales, especialmente datos de menores, testigos, salud, ubicación o denuncias.**

## Qué incluye

- Interfaz adaptable e instalable como PWA, con selección de perfil para técnicos, familias, jóvenes/deportistas, árbitros, docentes y aficionados.
- Formularios de reporte diferenciados para adultos, jóvenes y árbitros, con categorías y momento del incidente.
- Modo Encuentro con pautas de actuación antes, durante y después de una actividad deportiva.
- Consulta del estado de un reporte mediante código y flujo de declaración de testigos.
- Panel de club/centro para consultar incidentes, actualizar su estado y editar datos de contacto.
- Pacto de convivencia, cápsulas formativas, autoevaluación del club, protocolos, contactos y recursos de apoyo.
- Captura opcional de geolocalización desde el navegador cuando la persona usuaria da permiso.
- API Express para incidentes, seguimiento, testigos, evaluaciones, configuración del club, cápsulas, pactos y estadísticas.

## Tecnologías

- React 19, React Router y Vite 8.
- TypeScript y JavaScript (el proyecto permite archivos `.jsx`).
- Tailwind CSS 4, Motion y Lucide React.
- Express 4 para la API.
- PWA mediante `vite-plugin-pwa`.
- Persistencia de la API en un archivo JSON local; **no usa una base de datos de producción**.

## Requisitos

- Node.js actualizado y compatible con Vite 8 (se recomienda Node 22.12 o posterior).
- npm o Bun. El repositorio incluye `bun.lock`.

## Desarrollo local

Con Bun:

```bash
bun install
bun run dev
```

O con npm:

```bash
npm install
npm run dev
```

El servidor de desarrollo inicia Express y Vite en el puerto `3000`. Abre [http://localhost:3000](http://localhost:3000). La comprobación de salud de la API está en `/api/health`.

## Compilar y comprobar tipos

```bash
npm run build
npm run lint
```

- `build` genera la aplicación web en `dist/`.
- `lint` ejecuta `tsc --noEmit` (comprobación de TypeScript; no es un linter de estilo).
- No hay un script `test` configurado actualmente en `package.json`.

La configuración PWA puede almacenar en caché recursos del cliente, pero los reportes y demás datos requieren que la API Express esté disponible; no se debe asumir que el servicio funciona sin conexión.

### Ejecución con la compilación de producción

El servidor sirve `dist/` cuando `NODE_ENV=production` y la API sigue atendiendo las rutas `/api/*`. El script `start` actual ejecuta `node server.ts`; al ser un archivo TypeScript, comprueba que el runtime de Node de despliegue pueda ejecutarlo o ajusta el comando de arranque para usar un runner compatible, como `tsx`. El entorno de producción también necesita almacenamiento persistente y escribible para `data/`.

## Datos de demostración y persistencia

En la primera lectura de datos de la API, el servidor crea `data/juegolimpio.json` con registros de muestra de club, incidentes, testigos, evaluaciones y pactos. La carpeta `data/` está excluida de Git. Los cambios enviados a la API se guardan en ese archivo, en el servidor, y no en una base de datos independiente por persona usuaria.

Los nombres, contactos, incidentes, declaraciones y estadísticas iniciales son **datos ficticios de demostración**. Sustitúyelos antes de cualquier presentación y no los interpretes como contactos reales ni como estadísticas verificadas.

## Estructura del proyecto

```text
src/
├── App.tsx                 # Rutas principales
├── AppContext.jsx          # Perfil elegido en el navegador
├── api.js                  # Cliente de la API
├── components/             # Shell, geolocalización, instalación PWA y QR
└── pages/                  # Inicio, reportes, protocolos, seguimiento, club…
server.ts                   # API Express y persistencia JSON
public/                     # Iconos y recursos públicos de la PWA
index.html                  # Entrada de Vite y metadatos
vite.config.ts              # Vite, Tailwind y configuración PWA
```

## Seguridad, privacidad y limitaciones conocidas

Esta versión no está preparada para gestionar denuncias reales ni información sensible:

- **La API no implementa autenticación ni autorización.** El perfil elegido se conserva en `localStorage` del navegador; no verifica la identidad ni restringe el acceso. Las rutas de la API permiten consultar y modificar datos sin un control de acceso por usuario.
- El servidor guarda datos en `data/juegolimpio.json` como texto JSON local. No hay cifrado de base de datos ni un sistema de retención, auditoría de accesos o separación de expedientes por club.
- La pantalla puede indicar que un caso ha sido notificado, pero la API actual solo lo guarda en el archivo local: **no envía correos, SMS, avisos a un delegado, federación o servicios de emergencia**.
- Los formularios aceptan el nombre de un archivo adjunto, pero el servidor solo almacena ese nombre; no implementa la carga ni el almacenamiento del archivo.
- La geolocalización es opcional, pero si se acepta se envía con el reporte a la API. Trátala como dato sensible.
- El observatorio mezcla datos de muestra y cifras configuradas en el código; no debe usarse como estadística real.
- Las guías y textos legales incluidos requieren revisión contextual por profesionales de protección de menores y asesoría jurídica.

Antes de cualquier despliegue real harían falta, como mínimo, control de acceso y roles en el servidor, almacenamiento y transporte seguros, protección y retención de datos, revisión de los flujos de menores, supervisión operativa y pruebas de seguridad. No publiques el servidor de desarrollo en Internet. Ante peligro inmediato, contacta directamente con los servicios de emergencia locales (en España, 112); la aplicación no transmite alertas.

## Variables de entorno y claves

`.env.example` contiene valores de plantilla para `GEMINI_API_KEY` y `APP_URL`. No se necesitan para las funciones implementadas actualmente en `src/` y `server.ts`; no uses los valores de ejemplo como credenciales ni subas claves reales al repositorio.

## Licencia

No se incluye un archivo `LICENSE`. Consulta con la persona titular antes de reutilizar, modificar o redistribuir el código.
