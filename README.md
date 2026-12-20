# Proyecto final de calidad de software - SauceDemo

ESEIT · Pruebas de Software · Docente: Francisco Samacá · Diciembre de 2026

Página elegida: **SauceDemo** (https://www.saucedemo.com)
API local: **http://127.0.0.1:3035**. El docente no envió `Recursos_QA.zip` (con `api.cjs`), así que las pruebas de API se hicieron sobre una **API de reemplazo hecha por el equipo** (`05_Postman/api_reemplazo/api_reemplazo.cjs`), que sigue lo que describe la guía. En el informe la API oficial figura como bloqueada.

## Integrantes y aportes

| Integrante | Aportes |
|---|---|
| Emanuel Echeverria | Plan de pruebas, diseño y ejecución de los 10 casos, registro de los 5 hallazgos, pruebas de Playwright, colección de Postman, scripts de k6, informe final y video. |

## Repositorio en GitHub

Enlace: **https://github.com/echeverriaalvaradoemanuel-commits/proyecto-qa-saucedemo**

Hallazgos (Issues): https://github.com/echeverriaalvaradoemanuel-commits/proyecto-qa-saucedemo/issues

Los hallazgos están en la pestaña *Issues* del repositorio (HAL-01 a HAL-05). Los enlaces de cada uno están en `03_Hallazgos/Indice_hallazgos.md`.

## Contenido del ZIP

| Carpeta | Contenido |
|---|---|
| `01_Plan` | Plan de pruebas en PDF (2 páginas). |
| `02_Casos` | Matriz de los 10 casos en Excel (hoja *Casos* y hoja *Técnicas*). |
| `03_Hallazgos` | Índice de hallazgos, un archivo por hallazgo (HAL-01 a HAL-05) y copia de sus capturas. |
| `04_Playwright` | Pruebas, configuración, `package.json`, `package-lock.json`, reporte HTML (`playwright-report`) y archivos de las fallas (`test-results`). No incluye `node_modules`. |
| `05_Postman` | Colección exportada, API de reemplazo (`api_reemplazo/`) y resumen de la ejecución (`resultados/`). |
| `06_k6` | Scripts `humo.js` y `carga.js` y sus salidas (`resultados/`). |
| `07_Evidencias` | Capturas con el ID del caso en el nombre (por ejemplo `CP-05_orden.png`). |
| `08_Informe` | Informe final en PDF. |

## Requisitos

- Windows 10 u 11 con conexión a internet.
- Node.js 20 o superior (https://nodejs.org).
- Postman de escritorio (https://www.postman.com/downloads/).
- k6 (https://grafana.com/docs/k6/latest/set-up/install-k6/).

## Cómo reproducir las pruebas

Todos los comandos son para PowerShell.

### 1. Playwright (página SauceDemo)

```powershell
cd 04_Playwright
npm ci
npx playwright install chromium
npx playwright test
npx playwright show-report
```

Resultado esperado: 8 pruebas, 6 aprobadas y 2 fallidas (CP-05 y CP-09). Las dos fallas son defectos reales de la página (HAL-01 y HAL-05), no errores del código de prueba.

### 2. API local

```powershell
cd 05_Postman\api_reemplazo
node api_reemplazo.cjs
```

Si el docente comparte `api.cjs`, se inicia esa en su lugar (`node api.cjs`) y se repiten los mismos pasos sin cambiar nada más.

Dejar esa ventana abierta y revisar en el navegador que http://127.0.0.1:3035/productos muestre un listado con un cuaderno.

### 3. Postman

1. Abrir Postman de escritorio.
2. *Import* → elegir `05_Postman/Proyecto_QA_API_local.postman_collection.json`.
3. Clic derecho en la colección → *Run collection* → *Run*.
4. Deben pasar las 5 solicitudes en orden (API-01 a API-05).

Desde la terminal también se puede ejecutar con Newman (así se generó el resumen guardado):

```powershell
cd 05_Postman
npx newman run Proyecto_QA_API_local.postman_collection.json
```

Resultado obtenido: 5 de 5 solicitudes y 16 de 16 validaciones aprobadas.

### 4. k6 (en otra ventana, con la API abierta)

```powershell
cd 06_k6
k6 run humo.js
k6 run carga.js
```

Resultado obtenido: los dos escenarios cumplieron los umbrales (p95 de 0,54 ms y 1,51 ms, 0 % de errores y 100 % de checks). Las salidas completas están en `06_k6/resultados`.

## Datos de prueba

Solo se usaron los usuarios públicos que muestra la misma página de SauceDemo (`standard_user`, `locked_out_user`, `problem_user`, clave `secret_sauce`) y datos inventados para la compra (Ana / Prueba / 110111). No se usaron datos personales ni contraseñas reales.

## Uso de inteligencia artificial

Se usó un asistente de IA (Claude, de Anthropic) como apoyo en:

- La redacción del plan de pruebas, los casos, los hallazgos y el informe.
- El código de Playwright, las validaciones de Postman y los scripts de k6.
- Un script que repite los pasos de los 10 casos y toma las capturas con el ID en el nombre.

Cómo se verificó:

- Las 8 pruebas de Playwright se ejecutaron dos veces con el mismo resultado (6 aprobadas y 2 fallidas).
- Cada hallazgo se comparó con su captura y se reprodujo siguiendo sus pasos.
- Los resultados de Postman y k6 son los que se obtuvieron al ejecutarlos sobre la API de reemplazo, porque no se recibió la API del docente.
- La API de reemplazo también se escribió con ayuda de Claude y se revisó contra lo que pide la guía (rutas, códigos y campos).
- Emanuel repitió a mano en Chrome los casos CP-01 (inicio de sesión), CP-02 (usuario bloqueado) y CP-10 (compra completa), y obtuvo los mismos resultados que aparecen en el Excel. También leyó el código de Playwright de esos tres casos para poder explicarlo.
