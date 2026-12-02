# Plan — Portafolio profesional de Luis Borges

## Objetivo y alcance
Conservar las secciones, textos, cifras, tablas, gráficos, interacción, fragmentos de código y enlaces de contacto incluidos en `codigoparapublicarfinal.tsx`; adaptarlos al starter React/Vite y dejar una entrega estática compilable, exportable a GitHub y desplegable en Vercel. La vista previa administrada seguirá siendo un proyecto independiente del destino de publicación.

## Diseño
Se reutiliza el lenguaje visual del código fuente como referencia: paleta azul noche, azul eléctrico y cian; identidad SVG LB; estética de ingeniería de datos y analítica ejecutiva.
- Movimiento: dashboard editorial de ingeniería operacional, con superficies limpias y jerarquía de datos.
- Principios: contenido fiel al original; lectura móvil primero; densidad informativa con jerarquía; controles accesibles y claros.
- Filosofía cromática: azul noche comunica rigor y confianza; azul/cian resaltan datos y acciones; verde/ámbar/rojo preservan los semáforos operativos existentes.
- Paradigma de layout: bloques de lectura anchos, hero editorial, grillas fluidas para cifras y paneles de datos con desplazamiento horizontal controlado cuando una tabla lo requiera.
- Motivos distintivos: monograma LB con curva estadística y nodos; líneas y puntos de flujo; acentos de auditoría y mapas.
- Interacción: navegación por anclas, menú móvil, acordeón de arquitectura, vistas y filtros de tableros, pestañas de código/copia, formularios mailto, demostraciones duales/cinema y ficha imprimible.
- Animación: entradas cortas de contenido al entrar en viewport, transiciones de interacción discretas, sin movimiento continuo superfluo; se respeta `prefers-reduced-motion`.
- Tipografía: sistema sans nativo (sin descargar fuentes), monoespaciada para código y telemetría; escalas fluidas con `clamp()`.
- Esencia: perfil estadístico que transforma operaciones masivas en evidencia auditable; riguroso, práctico, claro.
- Voz: concreta y técnica, con llamados a la acción directos. Ejemplos: «Del registro en terreno a decisiones verificables» y «Explorar el sistema de control estadístico».
- Marca: monograma LB vectorial con curva estadística y nodos de datos.
- Color de marca: cian de telemetría sobre azul noche.

## Arquitectura y archivos
- `client/src/pages/Home.tsx`: componente principal, conserva el material y la lógica del fuente adjunto.
- `client/src/components/LazyDriveVideo.tsx`: iframes de Drive activados al acercarse al viewport; reserva de proporción 16:9.
- `client/src/index.css`: tema responsivo, movimiento reducido, foco visible, transiciones ligeras y tablas desplazables.
- `client/index.html`: metadatos, contenido indexable inicial y punto de montaje React.
- `client/public/manus-routes.json`: manifiesto de rutas para `/`.
- `vercel.json`: reescritura SPA y cabeceras para publicar el build estático Vite.
- `scripts/`: apoyo para producir el paquete web estático.
- `README.md`: instalación, comandos, importación a GitHub y despliegue en Vercel.
- Sin servidor ni base de datos: el portafolio y la interacción de contacto funcionan como frontend estático.

## Rendimiento, SEO y límites
Vite genera chunks minificados; se evitan fuentes remotas y librerías adicionales. Los iframes de Drive no se insertan hasta estar cerca del área visible; se difiere el trabajo visual fuera de pantalla y se limita la animación a transform/opacity. Se incluyen title, description, keywords y contenido textual inicial en `index.html`. Aún no se conoce un dominio público confirmado, por lo que no se inventa un canonical, `og:url` ni URL absoluta de sitemap: documentar la actualización al conectar dominio. Las cifras y datos del proyecto se muestran porque forman parte expresa del portafolio fuente; no se agregan credenciales privadas.

## Build / despliegue
La compilación estática de Vite produce `dist/public`; `vercel.json` enruta las rutas de la SPA. Los comandos de preview, GitHub y Vercel quedan documentados. Para checkpoint de proyecto, se verificará el remoto autorizado y la política actual; conectar/cambiar el repositorio canónico a GitHub requiere confirmación específica del titular.