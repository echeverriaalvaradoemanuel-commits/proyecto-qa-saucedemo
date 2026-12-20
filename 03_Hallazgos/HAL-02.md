# HAL-02 - Al hacer clic en un producto se abre la ficha de otro

| Campo | Valor |
|---|---|
| ID del hallazgo | HAL-02 |
| ID del caso | CP-06 |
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
2. Hacer clic en el nombre "Sauce Labs Backpack"

**Comportamiento observado**
Se abre la ficha de "Sauce Labs Fleece Jacket" (inventory-item.html?id=5).

**Comportamiento esperado**
Se abre la ficha de "Sauce Labs Backpack".

**Impacto**
El cliente puede ver precio y descripción de otro producto y comprar algo que no quería.

**Justificación de la prioridad**
Alta: afecta la información que lleva a la compra.

**Evidencia**
![CP-06_detalle.png](evidencias/CP-06_detalle.png)
