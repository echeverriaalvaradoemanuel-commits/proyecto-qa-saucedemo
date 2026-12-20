# HAL-04 - Tres botones "Add to cart" y los botones "Remove" no responden

| Campo | Valor |
|---|---|
| ID del hallazgo | HAL-04 |
| ID del caso | CP-08 |
| Categoría | Defecto |
| Severidad | Alta |
| Prioridad | Alta |
| Fecha | 20/12/2026 |
| Reportado por | Emanuel Echeverria |

**Entorno**
- Página: https://www.saucedemo.com (versión pública, 20/12/2026)
- Usuario de prueba: problem_user (clave pública secret_sauce)
- Navegador: Chromium 1280x800, Windows 11

**Pasos para reproducir**
1. Entrar con problem_user / secret_sauce
2. Hacer clic en los 6 botones "Add to cart"
3. Hacer clic en el primer "Remove"

**Comportamiento observado**
El contador queda en 3 (Bolt T-Shirt, Fleece Jacket y Test.allTheThings() no se agregan). Al hacer clic en "Remove" el contador sigue en 3.

**Comportamiento esperado**
El contador llega a 6 y baja a 5 al quitar uno.

**Impacto**
El cliente no puede comprar la mitad de los productos ni corregir su carrito.

**Justificación de la prioridad**
Alta: afecta directamente las ventas.

**Evidencia**
![CP-08_agregar.png](evidencias/CP-08_agregar.png)
![CP-08_quitar.png](evidencias/CP-08_quitar.png)
