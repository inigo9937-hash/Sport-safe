async function request(path, options = undefined) {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`API error ${res.status} on ${path}`);
  return res.status === 204 ? null : res.json();
}

export const api = {
  crearIncidente: (data) => request('/incidentes', { method: 'POST', body: JSON.stringify(data) }),
  listarIncidentes: () => request('/incidentes'),
  obtenerIncidente: (id) => request(`/incidentes/${id}`),
  invitarTestigo: (incidenteId, data) => request(`/incidentes/${incidenteId}/testigos`, { method: 'POST', body: JSON.stringify(data) }),
  obtenerTestigo: (id) => request(`/testigos/${id}`),
  enviarDeclaracion: (id, statement) => request(`/testigos/${id}/declaracion`, { method: 'POST', body: JSON.stringify({ statement }) }),
  enviarEvaluacion: (data) => request('/evaluaciones', { method: 'POST', body: JSON.stringify(data) }),
  ultimaEvaluacion: () => request('/evaluaciones/ultima'),
  club: () => request('/club'),
  observatorio: () => request('/observatorio'),
};
