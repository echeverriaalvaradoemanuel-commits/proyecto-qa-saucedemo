# HAL-01 - El orden por precio no funciona con problem_user

| Campo | Valor |
|---|---|
| ID del hallazgo | HAL-01 |
| ID del caso | CP-05 |
| Categoría | Defecto |
| Severidad | Media |
| Prioridad | Media |
| Fecha | 20/12/2026 |
| Reportado por | Emanuel Echeverria |

**Entorno**
- Página: https://www.saucedemo.com (versión pública, 20/12/2026)
- Usuario de prueba: problem_user (clave pública secret_sauce)
- Navegador: Chromium 1280x800, Windows 11

**Pasos para reproducir**
1. Abrir https://www.saucedemo.com
2. Entrar con problem_user / secret_sauce
3. En el filtro elegir "Price (low to high)"

**Comportamiento observado**
La lista no se ordena: $29.99, $9.99, $15.99, $49.99, $7.99, $15.99.

**Comportamiento esperado**
Los precios quedan de menor a mayor, como pasa con standard_user (CP-04).

**Impacto**
El cliente no encuentra rápido los productos más baratos. No impide comprar, por eso la severidad es media.

**Justificación de la prioridad**
Media: afecta una ayuda de búsqueda, pero hay otra forma de ver todos los productos.

**Evidencia**
![CP-05_orden.png](evidencias/CP-05_orden.png)
