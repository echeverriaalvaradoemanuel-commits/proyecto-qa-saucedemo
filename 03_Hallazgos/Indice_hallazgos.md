# Índice de hallazgos

Los cinco registros son defectos encontrados al ejecutar los casos manuales con el usuario problem_user de SauceDemo.

| ID | Caso | Título | Categoría | Severidad | Prioridad | Evidencia | Enlace en GitHub |
|---|---|---|---|---|---|---|---|
| HAL-01 | CP-05 | El orden por precio no funciona con problem_user | Defecto | Media | Media | CP-05_orden.png | https://github.com/echeverriaalvaradoemanuel-commits/proyecto-qa-saucedemo/issues/1 |
| HAL-02 | CP-06 | Al hacer clic en un producto se abre la ficha de otro | Defecto | Alta | Alta | CP-06_detalle.png | https://github.com/echeverriaalvaradoemanuel-commits/proyecto-qa-saucedemo/issues/2 |
| HAL-03 | CP-06 | Todos los productos muestran la misma imagen | Defecto | Baja | Media | CP-06_imagenes_catalogo.png | https://github.com/echeverriaalvaradoemanuel-commits/proyecto-qa-saucedemo/issues/3 |
| HAL-04 | CP-08 | Tres botones "Add to cart" y los botones "Remove" no responden | Defecto | Alta | Alta | CP-08_agregar.png, CP-08_quitar.png | https://github.com/echeverriaalvaradoemanuel-commits/proyecto-qa-saucedemo/issues/5 |
| HAL-05 | CP-09 | El apellido se escribe en el campo Nombre y no deja terminar la compra | Defecto | Crítica | Alta | CP-09_datos.png, CP-09_continuar.png | https://github.com/echeverriaalvaradoemanuel-commits/proyecto-qa-saucedemo/issues/4 |

## Escala usada

**Severidad** (qué tanto daña al usuario o al negocio):
- Crítica: impide terminar la compra.
- Alta: el usuario puede comprar algo equivocado o no puede usar una función principal.
- Media: falla una función de apoyo, pero hay otra forma de seguir.
- Baja: problema visual que no impide usar la tienda.

**Prioridad** (qué tan pronto se debe arreglar): Alta, Media o Baja, según cuántos clientes afecta y si bloquea ventas.

## Etiquetas en GitHub

- `bug` (etiqueta que GitHub trae por defecto) para los cinco defectos.
- `severidad: crítica`, `severidad: alta`, `severidad: media`, `severidad: baja`.
- `prioridad: alta`, `prioridad: media`.
