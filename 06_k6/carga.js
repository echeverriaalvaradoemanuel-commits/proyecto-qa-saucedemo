// Escenario de carga: 10 usuarios virtuales durante 60 segundos.
// Solo prueba GET /productos de la API local (no se manda carga a sitios públicos).
import http from 'k6/http';
import { check } from 'k6';

export const options = {
  scenarios: {
    carga: { executor: 'constant-vus', vus: 10, duration: '60s' },
  },
  // Umbrales definidos ANTES de medir (justificación en el informe)
  thresholds: {
    http_req_duration: ['p(95)<200'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
  },
};

export default function () {
  const res = http.get('http://127.0.0.1:3035/productos');
  check(res, {
    'estado 200': (r) => r.status === 200,
    'es un arreglo con productos': (r) => Array.isArray(r.json()) && r.json().length > 0,
    'incluye un cuaderno': (r) => r.json().some((p) => String(p.nombre).toLowerCase().includes('cuaderno')),
  });
}
