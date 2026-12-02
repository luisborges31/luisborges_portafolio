# Portafolio profesional — Luis Borges

Sitio React + TypeScript + Vite para estadística aplicada, Business Intelligence, control de operaciones y automatización. Mantiene las secciones, textos, cifras, tablas, código e interacciones del archivo fuente `codigoparapublicarfinal.tsx`.

## Requisitos y desarrollo local

Requiere Node.js 20+ y pnpm 10.18.0. Desde la raíz del proyecto:

```bash
pnpm install --frozen-lockfile
pnpm dev:static
```

Abra `http://localhost:3000`. Para compilar el sitio estático:

```bash
pnpm build:static
```

El resultado publicable queda en `dist/public/`. `pnpm check` ejecuta la comprobación de TypeScript.

## GitHub

Cree un repositorio vacío en su cuenta de GitHub y, desde este directorio, ejecute:

```bash
git init
git add .
git commit -m "Publica portafolio profesional responsive"
git branch -M main
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```

Si la copia ya proviene de un repositorio, conserve su remoto y publique el commit en la rama correspondiente. No añada `.env`, tokens, datos privados ni vídeos pesados.

## Vercel

Importe el repositorio de GitHub en Vercel. `vercel.json` declara el comando `pnpm build:static`, el directorio `dist/public` y el fallback de SPA. No se necesitan variables de entorno, base de datos ni servidor. El formulario prepara un `mailto:` dirigido a la dirección del portafolio. Los videos se alojan en Drive y sus iframes solo se cargan al aproximarse el visitante a la sección.

También puede usar la CLI de Vercel después de iniciar sesión y elegir la cuenta/proyecto correctos: `vercel` para preview y `vercel --prod` para producción.

## Metadatos de dominio

`client/index.html` incluye título, descripción, keywords y metadatos Open Graph/Twitter. No se inventa un dominio canónico. Cuando el dominio real esté conectado, añada `link rel="canonical"`, `og:url` y `og:image` con URLs HTTPS absolutas de ese dominio; se recomienda una imagen social de 1200 × 630 px. El manifiesto de rutas está en `client/public/manus-routes.json`.

## Estructura

- `client/index.html`: documento HTML inicial, metadatos y contenido legible antes del montaje de React.
- `client/src/pages/Home.tsx`: contenido y lógica del portafolio.
- `client/src/components/LazyDriveVideo.tsx`: reproductores Drive diferidos con espacio reservado 16:9.
- `client/src/index.css`: estilo base, adaptación móvil, foco accesible y movimiento reducido.
- `client/public/`: favicon, manifiesto y assets web.
- `vercel.json`: build, reescritura de SPA y caché de assets.

Los visitantes deben tener permiso de visualización en los archivos Drive originales; el repositorio evita copiar videos de gran tamaño para que la carga inicial sea ultraligera.
