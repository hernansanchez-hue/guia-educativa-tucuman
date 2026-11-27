# Oficios en GET público
La vista de ciudad se inserta desde el servidor después del bloque institucional. La muestra y sus tres recorridos viven únicamente en lib/oficios/demo.mjs, no en el catálogo versionado. La marca TM y las fotografías son ilustrativas. La simulación usa un elemento details nativo: sin formularios, recolección, requests ni conversiones.

## Para publicar un primer centro real
1. Verificar el centro, sede, ciudad, autoridad para publicar, derechos sobre imágenes y contenido de cada capacitación. No clasificar por nombre ni usar la muestra como registro.
2. Conectar un adaptador de lectura a lib/oficios/catalog.mjs: centers referencian la sede territorial por venueId, programs el programa estable y offerings unen sede y programa. Usar slug por oferta y sede, identificadores únicos, vertical oficios y status published. La oferta y su sede deben compartir ciudad. Los programas docentes y las carreras permanecen separados. Los campos durationBand, modality y category son normalizados; no inferirlos de textos libres.
3. Extender el Centro de Control existente en una etapa autorizada: borrador, vista previa, revisión, publicación y reversión. Mantener roles, MFA, RLS y trazabilidad. Aprobar SEO caso por caso: completar metadata, probar URLs/canonicals e incorporar al generador de sitemap e índices únicamente las fichas reales aprobadas. El directorio vacío y toda ruta /oficios/demo quedan fuera.
4. Separar plan vigente (Básico / Profesional / Premium / pendiente), destacado editorial y permiso efectivo. Todos pueden tener ficha básica. No habilitar un formulario hasta verificar el derecho territorial vigente, la selección/habilitación específica, el consentimiento y el mapeo privado de sede y programa con el mismo tenant. Reutilizar las validaciones en servidor, no confiar en datos del navegador. No hay envío ni credenciales CRM en este módulo.
5. Estadísticas de ofertas reales y acceso a GET Instituciones requieren autorización y comprobaciones por tenant. La muestra nunca entra a métricas comerciales, resultados, leads ni totales académicos.

## Imágenes
Generación integrada con un prompt editorial común: fotografía horizontal 3:2, luz natural de ventana, materiales con textura, sin texto ni marcas. Motivos: banco de taller con tornillo de banco y delantal; cables, pinza aislada e interruptor desconectado; manómetros y serpentín de cobre; manos formando pan sobre madera. Cuatro archivos WebP bajo public/assets/oficios, sin dependencias de un proveedor externo.

## Archivos de esta implementación (rutas relativas a next-app)
- Navegación y ciudad: app/data/publicSiteContent.js, app/components/PublicEditorialContext.js, app/components/ApprovedHomeClient.js, app/[ciudad]/page.js y app/[ciudad]/CityPageClient.js.
- Exclusiones y fondo: app/sitemap.js, lib/analytics/public-tracking.mjs y app/components/PublicSiteBackground.js.
- Presentación: app/oficios/layout.js, app/oficios/page.js, app/oficios/TradeCards.js, app/oficios/TradeProfile.js y app/oficios/trades.css.
- Rutas reales preparadas (sin registros): app/oficios/[ciudad]/[centro]/page.js y app/oficios/[ciudad]/[centro]/capacitaciones/[oficio]/page.js.
- Rutas de demostración: app/oficios/demo/concepcion/taller-de-muestra-get/page.js y su capacitaciones/[oficio]/page.js.
- Datos y metadata: lib/oficios/catalog.mjs, lib/oficios/demo.mjs y lib/oficios/metadata.js.
- Recursos: public/assets/oficios/taller.webp, electricidad.webp, refrigeracion.webp y panaderia.webp.
- Pruebas y documentación: tests/oficios.test.mjs, tests/public-navigation.test.mjs, tests/city-template-consistency.test.mjs y docs/OFICIOS.md.
