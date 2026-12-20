# HAL-03 - Todos los productos muestran la misma imagen

| Campo | Valor |
|---|---|
| ID del hallazgo | HAL-03 |
| ID del caso | CP-06 |
| Categoría | Defecto |
| Severidad | Baja |
| Prioridad | Media |
| Fecha | 20/12/2026 |
| Reportado por | Emanuel Echeverria |

**Entorno**
- Página: https://www.saucedemo.com (versión pública, 20/12/2026)
- Usuario de prueba: problem_user (clave pública secret_sauce)
- Navegador: Chromium 1280x800, Windows 11

**Pasos para reproducir**
1. Entrar con problem_user / secret_sauce
2. Mirar las imágenes del catálogo

**Comportamiento observado**
Los 6 productos muestran la misma foto de un perro (archivo sl-404).

**Comportamiento esperado**
Cada producto muestra su propia imagen, como con standard_user.

**Impacto**
No bloquea la compra, pero confunde y da mala imagen de la tienda.

**Justificación de la prioridad**
Media: es muy visible para todos los clientes aunque el arreglo sea sencillo.

**Evidencia**
![CP-06_imagenes_catalogo.png](evidencias/CP-06_imagenes_catalogo.png)
