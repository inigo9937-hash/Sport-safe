async function request(path, options = undefined) {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    let message = `Error ${res.status}`;
    try {
      const payload = await res.json();
      if (payload?.error) message = payload.error;
    } catch {
      // ignore non-JSON body
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return res.status === 204 ? null : res.json();
}

export const api = {
  crearIncidente: (data) => request('/incidentes', { method: 'POST', body: JSON.stringify(data) }),
  listarIncidentes: () => request('/incidentes'),
  obtenerIncidente: (id) => request(`/incidentes/${encodeURIComponent(id)}`),
  actualizarIncidente: (id, data) => request(`/incidentes/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(data) }),
  consultarSeguimiento: (codigo) => request(`/seguimiento/${encodeURIComponent(codigo)}`),
  invitarTestigo: (incidenteId, data) => request(`/incidentes/${encodeURIComponent(incidenteId)}/testigos`, { method: 'POST', body: JSON.stringify(data) }),
  obtenerTestigo: (id) => request(`/testigos/${encodeURIComponent(id)}`),
  enviarDeclaracion: (id, statement) => request(`/testigos/${encodeURIComponent(id)}/declaracion`, { method: 'POST', body: JSON.stringify({ statement }) }),
  enviarEvaluacion: (data) => request('/evaluaciones', { method: 'POST', body: JSON.stringify(data) }),
  ultimaEvaluacion: () => request('/evaluaciones/ultima'),
  club: () => request('/club'),
  actualizarClub: (data) => request('/club', { method: 'PATCH', body: JSON.stringify(data) }),
  capsulas: () => request('/capsulas'),
  completarCapsula: (id) => request('/capsulas/completar', { method: 'POST', body: JSON.stringify({ id }) }),
  pactos: () => request('/pactos'),
  firmarPacto: (data) => request('/pactos', { method: 'POST', body: JSON.stringify(data) }),
  observatorio: () => request('/observatorio'),
};
