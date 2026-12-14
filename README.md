# ALKANITE — Landing Page 3D & Soluciones Web a Medida

Landing page cinematográfica para **ALKANITE**, enfocada en el desarrollo de páginas web a medida, rápidas y escalables para empresas, tiendas, restaurantes, peluquerías, clínicas, veterinarias, galerías de ropa y emprendimientos.

## Tecnologías Utilizadas
- **React 19** + **TypeScript**
- **Vite 6** (code-splitting, `manualChunks` para caché óptima)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (preloader líquido, tilt 3D, cursor ambiental, tabs animadas y barra de progreso)
- **Spline** (`my.spline.design` / `@splinetool/react-spline`)
- **Lucide React**

## Instalación y Ejecución

1. Instala las dependencias:
   ```bash
   npm install
   ```

2. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

3. Genera el build de producción:
   ```bash
   npm run build
   ```

## Estructura del Proyecto
```text
alkanite-landing/
├── .agent/
│   └── rules/
│       └── design.md                       # Sistema de diseño de ALKANITE
├── public/
│   └── alkanite-logo.png                   # Isotipo oficial y favicon
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   └── HeroSplineScene.tsx         # Escena 3D del robot + fallback espacial
│   │   ├── sections/
│   │   │   ├── SectorPreviewSection.tsx    # Vista previa interactiva por rubro
│   │   │   ├── PricingSection.tsx          # Planes claros con consulta a WhatsApp
│   │   │   └── FaqAndContactSection.tsx    # FAQ acordeón + CTA directo a WhatsApp
│   │   └── ui/
│   │       ├── AlkanitePreloader.tsx       # Pantalla de carga con llenado líquido
│   │       ├── AlkaniteWordmark.tsx        # Isotipo y wordmark SVG oficiales
│   │       ├── AmbientCursor.tsx           # Aura radial reactiva al puntero
│   │       ├── SpotlightGrid.tsx           # Bento grid con iluminación radial
│   │       └── ThreeDCard.tsx              # Tarjeta 3D con brillo especular y escuadras
│   ├── App.tsx                             # Orquestación principal y navbar scroll-morphing
│   ├── index.css                           # Tokens tipográficos, glass y content-visibility
│   └── main.tsx                            # Punto de entrada React
├── index.html                              # SEO, OpenGraph y preconnect a Spline
├── package.json
├── tsconfig.json
└── vite.config.ts
```
