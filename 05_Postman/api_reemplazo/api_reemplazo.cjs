// API DE REEMPLAZO hecha por el equipo.
// No es la API del docente: Recursos_QA.zip no se recibió.
// Sigue lo que describe la guía: puerto 3035, ruta /productos,
// GET, POST, GET por ID, PUT y DELETE, con nombre (texto no vacío) y precio (número positivo).
// Al reiniciar el proceso se vuelve a los datos iniciales.
const http = require('http');

let productos = [{ id: 1, nombre: 'Cuaderno', precio: 4500 }];
let siguienteId = 2;

function responder(res, codigo, datos) {
  res.writeHead(codigo, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(datos));
}

function datosValidos(d) {
  return d && typeof d.nombre === 'string' && d.nombre.trim() !== '' &&
    typeof d.precio === 'number' && d.precio > 0;
}

function leerCuerpo(req) {
  return new Promise((ok) => {
    let texto = '';
    req.on('data', (parte) => (texto += parte));
    req.on('end', () => {
      try { ok(JSON.parse(texto)); } catch { ok(null); }
    });
  });
}

const servidor = http.createServer(async (req, res) => {
  const partes = req.url.split('?')[0].split('/').filter(Boolean);
  if (partes[0] !== 'productos' || partes.length > 2) return responder(res, 404, { error: 'Ruta no encontrada' });

  if (partes.length === 1) {
    if (req.method === 'GET') return responder(res, 200, productos);
    if (req.method === 'POST') {
      const d = await leerCuerpo(req);
      if (!datosValidos(d)) return responder(res, 400, { error: 'nombre y precio son obligatorios' });
      const nuevo = { id: siguienteId++, nombre: d.nombre, precio: d.precio };
      productos.push(nuevo);
      return responder(res, 201, nuevo);
    }
    return responder(res, 405, { error: 'Método no permitido' });
  }

  const id = Number(partes[1]);
  const p = productos.find((x) => x.id === id);
  if (!p) return responder(res, 404, { error: 'Producto no encontrado' });
  if (req.method === 'GET') return responder(res, 200, p);
  if (req.method === 'PUT') {
    const d = await leerCuerpo(req);
    if (!datosValidos(d)) return responder(res, 400, { error: 'nombre y precio son obligatorios' });
    p.nombre = d.nombre;
    p.precio = d.precio;
    return responder(res, 200, p);
  }
  if (req.method === 'DELETE') {
    productos = productos.filter((x) => x.id !== id);
    return responder(res, 200, { eliminado: id });
  }
  return responder(res, 405, { error: 'Método no permitido' });
});

servidor.listen(3035, '127.0.0.1', () => {
  console.log('API de reemplazo en http://127.0.0.1:3035 (GET /productos)');
});
