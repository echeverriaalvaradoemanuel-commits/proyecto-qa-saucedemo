# HAL-05 - El apellido se escribe en el campo Nombre y no deja terminar la compra

| Campo | Valor |
|---|---|
| ID del hallazgo | HAL-05 |
| ID del caso | CP-09 |
| Categoría | Defecto |
| Severidad | Crítica |
| Prioridad | Alta |
| Fecha | 20/12/2026 |
| Reportado por | Emanuel Echeverria |

**Entorno**
- Página: https://www.saucedemo.com (versión pública, 20/12/2026)
- Usuario de prueba: problem_user (clave pública secret_sauce)
- Navegador: Chromium 1280x800, Windows 11

**Pasos para reproducir**
1. Entrar con problem_user / secret_sauce
2. Agregar Sauce Labs Bike Light e ir al carrito
3. Clic en Checkout
4. Escribir Ana, Prueba y 110111
5. Clic en Continue

**Comportamiento observado**
Lo escrito en "Last Name" aparece en "First Name" y el apellido queda vacío. Sale "Error: Last Name is required".

**Comportamiento esperado**
Cada campo guarda su dato y se pasa al resumen de la compra.

**Impacto**
El cliente no puede terminar ninguna compra con este usuario.

**Justificación de la prioridad**
Alta: bloquea el objetivo principal de la tienda.

**Evidencia**
![CP-09_datos.png](evidencias/CP-09_datos.png)
![CP-09_continuar.png](evidencias/CP-09_continuar.png)
