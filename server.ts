import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

interface LocationStamp {
  lat: number;
  lng: number;
  timestamp: string;
}

interface Incidente {
  id: string;
  codigo: string;
  categoria: string;
  instalacion: string;
  deporte: string | null;
  momento: string;
  tipo: string;
  detalle: string;
  reportado_por: string;
  zona: string;
  location: LocationStamp | null;
  evidencia: string | null;
  estado: 'activo' | 'cerrado';
  created_at: string;
}

interface Testigo {
  id: string;
  incidenteId: string;
  name: string;
  role: string;
  status: 'pendiente' | 'completado';
  statement: string | null;
  created_at: string;
}

interface Evaluacion {
  id: string;
  normativa: number;
  formacion: number;
  gradas: number;
  diversidad: number;
  pct: number;
  created_at: string;
}

interface DatabaseState {
  incidentes: Incidente[];
  testigos: Testigo[];
  evaluaciones: Evaluacion[];
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'juegolimpio.json');

const SEED_DATA: DatabaseState = {
  incidentes: [
    {
      id: 'INC-20261204-07',
      codigo: 'INC-20261204-07',
      categoria: 'racismo',
      instalacion: 'Campo Municipal La Esperanza',
      deporte: 'Fútbol',
      momento: 'durante',
      tipo: 'Insulto o expresión racista',
      detalle: 'Partido Alevín vs C.D. Norte — Comentario racista desde la grada durante el encuentro',
      reportado_por: 'tecnico',
      zona: 'Zona Norte',
      location: null,
      evidencia: null,
      estado: 'activo',
      created_at: '2026-12-04T11:30:00.000Z',
    },
    {
      id: 'INC-20261202-04',
      codigo: 'INC-20261202-04',
      categoria: 'machismo',
      instalacion: 'Pabellón Central',
      deporte: 'Baloncesto',
      momento: 'antes',
      tipo: 'Comentario o insulto sexista',
      detalle: 'Comentario despectivo en la entrada al pabellón antes del partido cadete.',
      reportado_por: 'familia',
      zona: 'Zona Centro',
      location: null,
      evidencia: null,
      estado: 'cerrado',
      created_at: '2026-12-02T17:15:00.000Z',
    },
    {
      id: 'INC-20261129-02',
      codigo: 'INC-20261129-02',
      categoria: 'drogas',
      instalacion: 'Polideportivo Sur',
      deporte: 'Balonmano',
      momento: 'durante',
      tipo: 'Consumo visible de alcohol o drogas',
      detalle: 'Consumo de sustancias en la zona exterior próxima al acceso de vestuarios.',
      reportado_por: 'docente',
      zona: 'Zona Sur',
      location: null,
      evidencia: null,
      estado: 'cerrado',
      created_at: '2026-11-29T18:45:00.000Z',
    },
    {
      id: 'INC-20261125-01',
      codigo: 'INC-20261125-01',
      categoria: 'violencia',
      instalacion: 'Complejo Deportivo Este',
      deporte: 'Voleibol',
      momento: 'despues',
      tipo: 'Robo o hurto de pertenencias',
      detalle: 'Sustracción de mochilas en vestuario visitante al término del encuentro.',
      reportado_por: 'tecnico',
      zona: 'Zona Este',
      location: null,
      evidencia: null,
      estado: 'cerrado',
      created_at: '2026-11-25T20:10:00.000Z',
    },
    {
      id: 'INC-20261120-03',
      codigo: 'INC-20261120-03',
      categoria: 'racismo',
      instalacion: 'Campo Municipal La Esperanza',
      deporte: 'Fútbol',
      momento: 'redes',
      tipo: 'Insulto o expresión racista',
      detalle: 'Mensajes discriminatorios en grupo de mensajería tras partido infantil.',
      reportado_por: 'joven',
      zona: 'Zona Norte',
      location: null,
      evidencia: null,
      estado: 'cerrado',
      created_at: '2026-11-20T19:00:00.000Z',
    },
  ],
  testigos: [
    {
      id: 'TES-001',
      incidenteId: 'INC-20261204-07',
      name: 'Carlos Méndez',
      role: 'Árbitro/a',
      status: 'completado',
      statement: 'En el minuto 38 detuve el encuentro tras escuchar un insulto racista procedente de la banda izquierda y activé la Fase 2 del protocolo con el delegado de campo.',
      created_at: '2026-12-04T12:10:00.000Z',
    },
    {
      id: 'TES-002',
      incidenteId: 'INC-20261204-07',
      name: 'Laura Gómez',
      role: 'Familia',
      status: 'pendiente',
      statement: null,
      created_at: '2026-12-04T12:25:00.000Z',
    },
  ],
  evaluaciones: [
    {
      id: 'EVAL-001',
      normativa: 3,
      formacion: 1.5,
      gradas: 3,
      diversidad: 1.5,
      pct: 75,
      created_at: '2026-12-01T10:00:00.000Z',
    },
  ],
};

function readDb(): DatabaseState {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(SEED_DATA, null, 2), 'utf-8');
    return structuredClone(SEED_DATA);
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw) as DatabaseState;
  } catch {
    fs.writeFileSync(DB_FILE, JSON.stringify(SEED_DATA, null, 2), 'utf-8');
    return structuredClone(SEED_DATA);
  }
}

function writeDb(state: DatabaseState): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2), 'utf-8');
}

function generateCodigo(count: number): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const seq = String(count + 1).padStart(2, '0');
  return `INC-${y}${m}${d}-${seq}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // API Routes
  app.get('/api/incidentes', (_req, res) => {
    const db = readDb();
    res.json(db.incidentes);
  });

  app.post('/api/incidentes', (req, res) => {
    const body = req.body ?? {};
    const categoria = typeof body.categoria === 'string' && body.categoria.trim() ? body.categoria.trim() : 'racismo';
    const tipo = typeof body.tipo === 'string' && body.tipo.trim() ? body.tipo.trim() : 'Otro';
    const momento = typeof body.momento === 'string' && body.momento.trim() ? body.momento.trim() : 'durante';

    const db = readDb();
    const codigo = generateCodigo(db.incidentes.length);
    const nuevo: Incidente = {
      id: codigo,
      codigo,
      categoria,
      instalacion: typeof body.instalacion === 'string' && body.instalacion.trim() ? body.instalacion.trim() : 'Instalación no especificada',
      deporte: typeof body.deporte === 'string' && body.deporte.trim() ? body.deporte.trim() : null,
      momento,
      tipo,
      detalle: typeof body.detalle === 'string' ? body.detalle.trim() : '',
      reportado_por: typeof body.reportado_por === 'string' ? body.reportado_por.trim() : 'tecnico',
      zona: typeof body.zona === 'string' && body.zona.trim() ? body.zona.trim() : 'Zona Centro',
      location: body.location && typeof body.location.lat === 'number' && typeof body.location.lng === 'number'
        ? {
            lat: body.location.lat,
            lng: body.location.lng,
            timestamp: String(body.location.timestamp || new Date().toLocaleString('es-ES')),
          }
        : null,
      evidencia: typeof body.evidencia === 'string' && body.evidencia.trim() ? body.evidencia.trim() : null,
      estado: 'activo',
      created_at: new Date().toISOString(),
    };

    db.incidentes.unshift(nuevo);
    writeDb(db);
    res.status(201).json(nuevo);
  });

  app.get('/api/incidentes/:id', (req, res) => {
    const db = readDb();
    const incidente = db.incidentes.find(
      (i) => i.id === req.params.id || i.codigo === req.params.id,
    );
    if (!incidente) {
      res.status(404).json({ error: 'Incidente no encontrado' });
      return;
    }
    const testigos = db.testigos.filter((t) => t.incidenteId === incidente.codigo);
    res.json({ ...incidente, testigos });
  });

  app.post('/api/incidentes/:id/testigos', (req, res) => {
    const db = readDb();
    const incidente = db.incidentes.find(
      (i) => i.id === req.params.id || i.codigo === req.params.id,
    );
    if (!incidente) {
      res.status(404).json({ error: 'Incidente no encontrado' });
      return;
    }
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const role = typeof req.body?.role === 'string' ? req.body.role.trim() : 'Testigo';
    if (!name) {
      res.status(400).json({ error: 'El nombre del testigo es obligatorio' });
      return;
    }

    const testigo: Testigo = {
      id: `TES-${String(db.testigos.length + 1).padStart(3, '0')}`,
      incidenteId: incidente.codigo,
      name,
      role,
      status: 'pendiente',
      statement: null,
      created_at: new Date().toISOString(),
    };
    db.testigos.push(testigo);
    writeDb(db);
    res.status(201).json(testigo);
  });

  app.get('/api/testigos/:id', (req, res) => {
    const db = readDb();
    const testigo = db.testigos.find((t) => t.id === req.params.id);
    if (!testigo) {
      res.status(404).json({ error: 'Testigo no encontrado' });
      return;
    }
    res.json(testigo);
  });

  app.post('/api/testigos/:id/declaracion', (req, res) => {
    const db = readDb();
    const testigo = db.testigos.find((t) => t.id === req.params.id);
    if (!testigo) {
      res.status(404).json({ error: 'Testigo no encontrado' });
      return;
    }
    const statement = typeof req.body?.statement === 'string' ? req.body.statement.trim() : '';
    if (!statement) {
      res.status(400).json({ error: 'La declaración no puede estar vacía' });
      return;
    }
    testigo.statement = statement;
    testigo.status = 'completado';
    writeDb(db);
    res.json(testigo);
  });

  app.post('/api/evaluaciones', (req, res) => {
    const body = req.body ?? {};
    const normativa = Number(body.normativa);
    const formacion = Number(body.formacion);
    const gradas = Number(body.gradas);
    const diversidad = Number(body.diversidad);

    if ([normativa, formacion, gradas, diversidad].some((n) => Number.isNaN(n) || n < 0 || n > 3)) {
      res.status(400).json({ error: 'Valores de evaluación no válidos' });
      return;
    }

    const pct = Math.round(((normativa + formacion + gradas + diversidad) / 12) * 100);
    const db = readDb();
    const evaluacion: Evaluacion = {
      id: `EVAL-${String(db.evaluaciones.length + 1).padStart(3, '0')}`,
      normativa,
      formacion,
      gradas,
      diversidad,
      pct,
      created_at: new Date().toISOString(),
    };
    db.evaluaciones.push(evaluacion);
    writeDb(db);
    res.status(201).json(evaluacion);
  });

  app.get('/api/evaluaciones/ultima', (_req, res) => {
    const db = readDb();
    const ultima = db.evaluaciones.length > 0 ? db.evaluaciones[db.evaluaciones.length - 1] : null;
    res.json(ultima);
  });

  app.get('/api/club', (_req, res) => {
    const db = readDb();
    const ultima = db.evaluaciones.length > 0 ? db.evaluaciones[db.evaluaciones.length - 1] : null;
    const incidentesActivos = db.incidentes.filter((i) => i.estado === 'activo').length;
    res.json({
      nombre: 'Club Deportivo Esperanza',
      delegado: 'María López',
      incidentesActivos,
      tecnicosFormados: 18,
      maduezInclusiva: ultima ? ultima.pct : null,
      equiposAdheridos: 12,
    });
  });

  app.get('/api/observatorio', (_req, res) => {
    const db = readDb();
    const zonas = ['Zona Norte', 'Zona Centro', 'Zona Sur', 'Zona Este'];
    const categorias = ['racismo', 'machismo', 'drogas', 'violencia'];

    const porZona = zonas.map((zona) => ({
      zona,
      total: db.incidentes.filter((i) => i.zona === zona).length,
    }));

    const porCategoria = categorias.map((categoria) => ({
      categoria,
      total: db.incidentes.filter((i) => i.categoria === categoria).length,
    }));

    const antesODurante = db.incidentes.filter(
      (i) => i.momento === 'antes' || i.momento === 'durante',
    ).length;
    const pctGradaAdulta = db.incidentes.length > 0
      ? Math.round((antesODurante / db.incidentes.length) * 100)
      : 0;

    res.json({
      totalClubes: 42,
      tecnicosFormados: 318,
      protocolosActivados: db.incidentes.length,
      pctGradaAdulta,
      porZona,
      porCategoria,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JuegoLimpio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
