# Mapa del sitio Noblelift Perú

Sitio público, estático (HTML + CSS + JS, sin dependencias), en español para el mercado peruano.
Vive en la carpeta `equipos/` y no modifica la app interna de ventas (`index.html` en la raíz).

URL al publicarse en GitHub Pages: `https://mauryedsonramospalomino-glitch.github.io/TIM-CIP/equipos/` (las direcciones antiguas `/noblelift/...` redirigen aquí, y `noblelift/docs/` conserva una copia de los PDF para los enlaces ya enviados a clientes)

## Páginas

| Página | Archivo | Objetivo | Llamado a la acción |
|---|---|---|---|
| Inicio | `index.html` | Presentar la marca, las 4 líneas de equipos y por qué litio | Cotizar / Ver equipos |
| Equipos | `productos.html` | Dos secciones: **En stock en Lima** (12 equipos con foto y ficha) y **Bajo pedido** (103 modelos de la línea Noblelift con foto, capacidad, tipo y ficha técnica) | Cotizar el modelo por WhatsApp |
| Litio vs. plomo-ácido | `blog/litio-vs-plomo-acido.html` | Artículo guía (el equivalente al ejemplo de Flux Power, con contenido propio) + tabla comparativa + calculadora de ahorro en soles + preguntas frecuentes | Pedir un cálculo / Cotizar |
| Blog | `blog/index.html` | Índice de los 4 artículos | Leer artículo |
| Transpaleta o apilador | `blog/transpaleta-o-apilador.html` | Qué medir antes de cotizar y qué modelo elegir | Hablar con un asesor |
| Cuidado de batería de litio | `blog/cuidado-bateria-litio.html` | Carga, almacenamiento, señales de alerta y checklist | Hablar con un asesor |
| Mantenimiento preventivo | `blog/mantenimiento-preventivo.html` | Checklist diario, semanal, mensual y semestral | Hablar con un asesor |
| Contacto | `contacto.html` | Formulario de cotización que arma el mensaje y lo envía por WhatsApp o correo | Enviar solicitud |

## Catálogo incluido (tomado del inventario de la app interna)

- **Transpaletas eléctricas:** PTE15N, PTE15Q2-B, PT20Q2-B, PT20N, PT20L-Li
- **Apiladores eléctricos:** PS16L, PS16N, PS20L, PS20N
- **Montacargas:** FE4P20Q
- **Plataformas y manuales:** SC12E, AC20

No se publican precios, costos ni datos de clientes. Quedaron fuera por falta de ficha técnica: PTE20N, PTE20Q2-B, PTB20-C, ET20MH, MES150, ACX 10E.

## Fotos y fichas técnicas

- `assets/equipos/`: fotos de cada modelo, recortadas del catálogo CIPTECH 2026.
- `docs/noblelift-guia-de-productos-2026.pdf`: guía de productos Noblelift 2026 en español, con los datos de contacto de Maury Ramos (reemplazó a la versión en inglés). El botón "Ficha técnica" abre la página de la serie.
- `docs/catalogo-noblelift-ciptech-2026.pdf`: catálogo CIPTECH completo.

## Archivos compartidos

- `assets/config.js` — **editar antes de publicar**: número de WhatsApp, correo y horario. Un solo lugar para todo el sitio.
- `assets/estilos.css` — diseño (mismos colores azul y naranja de la app interna).
- `assets/sitio.js` — menú móvil y enlaces de contacto.

## Pendientes sugeridos

1. Contacto configurado en `assets/config.js`: WhatsApp +51 998 101 320 y mramos@cipsa.com.pe.
2. Dominio propio (por ejemplo `noblelift.pe` o un subdominio de CIPTECH) y Google Analytics / Search Console.

## Fichas propias
- `fichas/acx-transpaleta-tijera.html`: ficha web de las transpaletas de tijera ACX10M, ACX15M y ACX10E (no están en la guía PDF). Las tarjetas de estos modelos en "Equipos bajo pedido" enlazan aquí. Sin precios.
