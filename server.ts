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
  categoria: 'racismo' | 'machismo' | 'drogas' | 'violencia';
  instalacion: string;
  deporte: string | null;
  momento: 'antes' | 'durante' | 'despues' | 'redes';
  tipo: string;
  detalle: string;
  reportado_por: string;
  zona: string;
  location: LocationStamp | null;
  evidencia: string | null;
  estado: 'activo' | 'cerrado';
  notasResolucion?: string | null;
  cerrado_at?: string | null;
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

interface ClubConfig {
  nombre: string;
  delegado: string;
  delegadoTelefono: string;
  delegadoEmail: string;
  campoNombre: string;
  campoTelefono: string;
  campoEmail: string;
  provincia: string;
  tecnicosFormados: number;
  equiposAdheridos: number;
}

interface PactoFirma {
  id: string;
  familia: string;
  equipo: string;
  created_at: string;
}

interface DatabaseState {
  club: ClubConfig;
  incidentes: Incidente[];
  testigos: Testigo[];
  evaluaciones: Evaluacion[];
  capsulasCompletadas: string[];
  pactos: PactoFirma[];
}

const VALID_CATEGORIAS = new Set(['racismo', 'machismo', 'drogas', 'violencia']);
const VALID_MOMENTOS = new Set(['antes', 'durante', 'despues', 'redes']);
const VALID_ESTADOS = new Set(['activo', 'cerrado']);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'juegolimpio.json');

const DEFAULT_CLUB: ClubConfig = {
  nombre: 'Club Deportivo Esperanza',
  delegado: 'María López',
  delegadoTelefono: '600111222',
  delegadoEmail: 'proteccion@clubesperanza.es',
  campoNombre: 'Javier Ortiz',
  campoTelefono: '600333444',
  campoEmail: 'campo@clubesperanza.es',
  provincia: 'Madrid',
  tecnicosFormados: 18,
  equiposAdheridos: 12,
};

const SEED_DATA: DatabaseState = {
  club: { ...DEFAULT_CLUB },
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
      notasResolucion: null,
      cerrado_at: null,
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
      notasResolucion: 'Actuación realizada con el club visitante y recordatorio del Pacto de Grada.',
      cerrado_at: '2026-12-03T10:00:00.000Z',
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
      notasResolucion: 'Aviso a conserjería y refuerzo de señalización en accesos.',
      cerrado_at: '2026-11-30T09:20:00.000Z',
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
      notasResolucion: 'Denuncia formalizada con el parte de instalación.',
      cerrado_at: '2026-11-26T16:00:00.000Z',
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
      notasResolucion: 'Reunión mediada con familias y retirada del contenido.',
      cerrado_at: '2026-11-21T18:30:00.000Z',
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
  capsulasCompletadas: [],
  pactos: [
    {
      id: 'PAC-001',
      familia: 'Familia García Martín',
      equipo: 'Alevín A',
      created_at: '2026-11-15T17:00:00.000Z',
    },
    {
      id: 'PAC-002',
      familia: 'Familia Diallo Pérez',
      equipo: 'Infantil B',
      created_at: '2026-11-16T18:10:00.000Z',
    },
  ],
};

function sanitizeText(value: unknown, maxLength = 500, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
  return cleaned ? cleaned.slice(0, maxLength) : fallback;
}

function sanitizeFilename(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const base = path.basename(value).replace(/[\u0000-\u001F\u007F]/g, '').trim();
  return base ? base.slice(0, 140) : null;
}

function normalizeDb(parsed: Partial<DatabaseState>): DatabaseState {
  return {
    club: { ...DEFAULT_CLUB, ...(parsed.club || {}) },
    incidentes: Array.isArray(parsed.incidentes) ? parsed.incidentes : structuredClone(SEED_DATA.incidentes),
    testigos: Array.isArray(parsed.testigos) ? parsed.testigos : structuredClone(SEED_DATA.testigos),
    evaluaciones: Array.isArray(parsed.evaluaciones) ? parsed.evaluaciones : structuredClone(SEED_DATA.evaluaciones),
    capsulasCompletadas: Array.isArray(parsed.capsulasCompletadas) ? parsed.capsulasCompletadas : [],
    pactos: Array.isArray(parsed.pactos) ? parsed.pactos : structuredClone(SEED_DATA.pactos),
  };
}

function readDb(): DatabaseState {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initial = structuredClone(SEED_DATA);
    writeDb(initial);
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<DatabaseState>;
    return normalizeDb(parsed);
  } catch {
    const fallback = structuredClone(SEED_DATA);
    writeDb(fallback);
    return fallback;
  }
}

function writeDb(state: DatabaseState): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tempFile = `${DB_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tempFile, DB_FILE);
}

function nextSequence(ids: string[], prefixRegex: RegExp): number {
  let max = 0;
  for (const id of ids) {
    const match = id.match(prefixRegex);
    if (match && match[1]) {
      const n = Number.parseInt(match[1], 10);
      if (!Number.isNaN(n) && n > max) max = n;
    }
  }
  return max + 1;
}

function generateCodigo(existing: Incidente[]): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const prefix = `INC-${y}${m}${d}-`;
  const todaySeq = nextSequence(
    existing.map((i) => i.codigo).filter((c) => c.startsWith(prefix)),
    /-(\d+)$/,
  );
  return `${prefix}${String(todaySeq).padStart(2, '0')}`;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '512kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    next();
  });

  // Health probe for hosting platforms
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'juegolimpio', timestamp: new Date().toISOString() });
  });

  // Incidentes
  app.get('/api/incidentes', (_req, res) => {
    const db = readDb();
    res.json(db.incidentes);
  });

  app.post('/api/incidentes', (req, res) => {
    const body = req.body ?? {};
    const rawCat = sanitizeText(body.categoria, 30, 'racismo').toLowerCase();
    const categoria = (VALID_CATEGORIAS.has(rawCat) ? rawCat : 'racismo') as Incidente['categoria'];
    const rawMomento = sanitizeText(body.momento, 20, 'durante').toLowerCase();
    const momento = (VALID_MOMENTOS.has(rawMomento) ? rawMomento : 'durante') as Incidente['momento'];

    const tipo = sanitizeText(body.tipo, 160, 'Otro');
    const instalacion = sanitizeText(body.instalacion, 160, 'Instalación no especificada');
    const deporte = sanitizeText(body.deporte, 80, '') || null;
    const detalle = sanitizeText(body.detalle, 2000, '');
    const reportado_por = sanitizeText(body.reportado_por, 40, 'tecnico');
    const zona = sanitizeText(body.zona, 60, 'Zona Centro');

    let location: LocationStamp | null = null;
    if (
      body.location &&
      typeof body.location.lat === 'number' &&
      typeof body.location.lng === 'number' &&
      Number.isFinite(body.location.lat) &&
      Number.isFinite(body.location.lng) &&
      body.location.lat >= -90 &&
      body.location.lat <= 90 &&
      body.location.lng >= -180 &&
      body.location.lng <= 180
    ) {
      location = {
        lat: Number(body.location.lat.toFixed(6)),
        lng: Number(body.location.lng.toFixed(6)),
        timestamp: sanitizeText(body.location.timestamp, 80, new Date().toLocaleString('es-ES')),
      };
    }

    const db = readDb();
    const codigo = generateCodigo(db.incidentes);
    const nuevo: Incidente = {
      id: codigo,
      codigo,
      categoria,
      instalacion,
      deporte,
      momento,
      tipo,
      detalle,
      reportado_por,
      zona,
      location,
      evidencia: sanitizeFilename(body.evidencia),
      estado: 'activo',
      notasResolucion: null,
      cerrado_at: null,
      created_at: new Date().toISOString(),
    };

    db.incidentes.unshift(nuevo);
    writeDb(db);
    res.status(201).json(nuevo);
  });

  app.get('/api/incidentes/:id', (req, res) => {
    const db = readDb();
    const id = sanitizeText(req.params.id, 60);
    const incidente = db.incidentes.find((i) => i.id === id || i.codigo === id);
    if (!incidente) {
      res.status(404).json({ error: 'Incidente no encontrado' });
      return;
    }
    const testigos = db.testigos.filter((t) => t.incidenteId === incidente.codigo);
    res.json({ ...incidente, testigos });
  });

  app.patch('/api/incidentes/:id', (req, res) => {
    const db = readDb();
    const id = sanitizeText(req.params.id, 60);
    const incidente = db.incidentes.find((i) => i.id === id || i.codigo === id);
    if (!incidente) {
      res.status(404).json({ error: 'Incidente no encontrado' });
      return;
    }

    const rawEstado = sanitizeText(req.body?.estado, 20);
    if (rawEstado && !VALID_ESTADOS.has(rawEstado)) {
      res.status(400).json({ error: 'Estado no válido' });
      return;
    }
    if (rawEstado) {
      incidente.estado = rawEstado as Incidente['estado'];
      incidente.cerrado_at = rawEstado === 'cerrado' ? new Date().toISOString() : null;
    }
    if (typeof req.body?.notasResolucion === 'string') {
      incidente.notasResolucion = sanitizeText(req.body.notasResolucion, 1000, '') || null;
    }

    writeDb(db);
    const testigos = db.testigos.filter((t) => t.incidenteId === incidente.codigo);
    res.json({ ...incidente, testigos });
  });

  // Safe tracking summary lookup by exact code (does not expose witness names or private evidence)
  app.get('/api/seguimiento/:codigo', (req, res) => {
    const db = readDb();
    const codigo = sanitizeText(req.params.codigo, 60).toUpperCase();
    const incidente = db.incidentes.find((i) => i.codigo.toUpperCase() === codigo);
    if (!incidente) {
      res.status(404).json({ error: 'No existe ningún expediente con ese código' });
      return;
    }
    const testigosCount = db.testigos.filter((t) => t.incidenteId === incidente.codigo).length;
    res.json({
      codigo: incidente.codigo,
      categoria: incidente.categoria,
      estado: incidente.estado,
      created_at: incidente.created_at,
      cerrado_at: incidente.cerrado_at ?? null,
      notasResolucion: incidente.notasResolucion ?? null,
      testigosCount,
    });
  });

  // Testigos
  app.post('/api/incidentes/:id/testigos', (req, res) => {
    const db = readDb();
    const id = sanitizeText(req.params.id, 60);
    const incidente = db.incidentes.find((i) => i.id === id || i.codigo === id);
    if (!incidente) {
      res.status(404).json({ error: 'Incidente no encontrado' });
      return;
    }
    const name = sanitizeText(req.body?.name, 120);
    const role = sanitizeText(req.body?.role, 80, 'Testigo');
    if (!name) {
      res.status(400).json({ error: 'El nombre del testigo es obligatorio' });
      return;
    }

    const seq = nextSequence(db.testigos.map((t) => t.id), /^TES-(\d+)$/);
    const testigo: Testigo = {
      id: `TES-${String(seq).padStart(3, '0')}`,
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
    const id = sanitizeText(req.params.id, 40);
    const testigo = db.testigos.find((t) => t.id === id);
    if (!testigo) {
      res.status(404).json({ error: 'Testigo no encontrado' });
      return;
    }
    res.json(testigo);
  });

  app.post('/api/testigos/:id/declaracion', (req, res) => {
    const db = readDb();
    const id = sanitizeText(req.params.id, 40);
    const testigo = db.testigos.find((t) => t.id === id);
    if (!testigo) {
      res.status(404).json({ error: 'Testigo no encontrado' });
      return;
    }
    if (testigo.status === 'completado') {
      res.status(409).json({ error: 'Esta declaración ya fue enviada anteriormente' });
      return;
    }
    const statement = sanitizeText(req.body?.statement, 2000);
    if (!statement) {
      res.status(400).json({ error: 'La declaración no puede estar vacía' });
      return;
    }
    testigo.statement = statement;
    testigo.status = 'completado';
    writeDb(db);
    res.json(testigo);
  });

  // Evaluaciones
  app.post('/api/evaluaciones', (req, res) => {
    const body = req.body ?? {};
    const normativa = Number(body.normativa);
    const formacion = Number(body.formacion);
    const gradas = Number(body.gradas);
    const diversidad = Number(body.diversidad);

    if ([normativa, formacion, gradas, diversidad].some((n) => !Number.isFinite(n) || n < 0 || n > 3)) {
      res.status(400).json({ error: 'Valores de evaluación no válidos' });
      return;
    }

    const pct = Math.round(((normativa + formacion + gradas + diversidad) / 12) * 100);
    const db = readDb();
    const seq = nextSequence(db.evaluaciones.map((e) => e.id), /^EVAL-(\d+)$/);
    const evaluacion: Evaluacion = {
      id: `EVAL-${String(seq).padStart(3, '0')}`,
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

  // Club & Configuración
  app.get('/api/club', (_req, res) => {
    const db = readDb();
    const ultima = db.evaluaciones.length > 0 ? db.evaluaciones[db.evaluaciones.length - 1] : null;
    const incidentesActivos = db.incidentes.filter((i) => i.estado === 'activo').length;
    const pct = ultima ? ultima.pct : null;
    res.json({
      ...db.club,
      incidentesActivos,
      totalIncidentes: db.incidentes.length,
      maduezInclusiva: pct,
      madurezInclusiva: pct,
      capsulasCompletadas: db.capsulasCompletadas,
      pactosFirmados: db.pactos.length,
    });
  });

  app.patch('/api/club', (req, res) => {
    const db = readDb();
    const body = req.body ?? {};
    if (typeof body.nombre === 'string') db.club.nombre = sanitizeText(body.nombre, 140, db.club.nombre);
    if (typeof body.delegado === 'string') db.club.delegado = sanitizeText(body.delegado, 120, db.club.delegado);
    if (typeof body.delegadoTelefono === 'string') db.club.delegadoTelefono = sanitizeText(body.delegadoTelefono, 30, db.club.delegadoTelefono);
    if (typeof body.delegadoEmail === 'string') db.club.delegadoEmail = sanitizeText(body.delegadoEmail, 120, db.club.delegadoEmail);
    if (typeof body.campoNombre === 'string') db.club.campoNombre = sanitizeText(body.campoNombre, 120, db.club.campoNombre);
    if (typeof body.campoTelefono === 'string') db.club.campoTelefono = sanitizeText(body.campoTelefono, 30, db.club.campoTelefono);
    if (typeof body.campoEmail === 'string') db.club.campoEmail = sanitizeText(body.campoEmail, 120, db.club.campoEmail);
    if (typeof body.provincia === 'string') db.club.provincia = sanitizeText(body.provincia, 60, db.club.provincia);
    if (typeof body.tecnicosFormados === 'number' && Number.isFinite(body.tecnicosFormados) && body.tecnicosFormados >= 0) {
      db.club.tecnicosFormados = Math.min(9999, Math.round(body.tecnicosFormados));
    }
    if (typeof body.equiposAdheridos === 'number' && Number.isFinite(body.equiposAdheridos) && body.equiposAdheridos >= 0) {
      db.club.equiposAdheridos = Math.min(999, Math.round(body.equiposAdheridos));
    }

    writeDb(db);
    res.json(db.club);
  });

  // Cápsulas formativas
  app.get('/api/capsulas', (_req, res) => {
    const db = readDb();
    res.json({ completadas: db.capsulasCompletadas, totalTemporada: 4 });
  });

  app.post('/api/capsulas/completar', (req, res) => {
    const id = sanitizeText(req.body?.id, 80, 'pacto-grada');
    const db = readDb();
    if (!db.capsulasCompletadas.includes(id)) {
      db.capsulasCompletadas.push(id);
      writeDb(db);
    }
    res.json({ completadas: db.capsulasCompletadas, totalTemporada: 4 });
  });

  // Pacto de convivencia
  app.get('/api/pactos', (_req, res) => {
    const db = readDb();
    res.json({ total: db.pactos.length, recientes: db.pactos.slice(0, 10) });
  });

  app.post('/api/pactos', (req, res) => {
    const familia = sanitizeText(req.body?.familia, 120);
    const equipo = sanitizeText(req.body?.equipo, 80, 'General');
    if (!familia) {
      res.status(400).json({ error: 'Indica el nombre o apellidos de la familia/deportista' });
      return;
    }
    const db = readDb();
    const seq = nextSequence(db.pactos.map((p) => p.id), /^PAC-(\d+)$/);
    const firma: PactoFirma = {
      id: `PAC-${String(seq).padStart(3, '0')}`,
      familia,
      equipo,
      created_at: new Date().toISOString(),
    };
    db.pactos.unshift(firma);
    writeDb(db);
    res.status(201).json({ firma, total: db.pactos.length });
  });

  // Observatorio
  app.get('/api/observatorio', (_req, res) => {
    const db = readDb();
    const zonas = ['Zona Norte', 'Zona Centro', 'Zona Sur', 'Zona Este'];
    const categorias: Array<Incidente['categoria']> = ['racismo', 'machismo', 'drogas', 'violencia'];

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
      tecnicosFormados: 318 + Math.max(0, db.club.tecnicosFormados - 18),
      protocolosActivados: db.incidentes.length,
      pctGradaAdulta,
      porZona,
      porCategoria,
    });
  });

  // Return JSON 404 for unknown API paths
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Endpoint no encontrado' });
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
    app.use(express.static(distDir, { maxAge: '1h' }));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  // Global error handler
  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('Unhandled server error:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  });

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JuegoLimpio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
