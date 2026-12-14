# ALKANITE — Landing Page 3D & Sistema de Diseño

Landing page cinematográfica para **ALKANITE** (ingeniería de software, inteligencia artificial aplicada y experiencias 3D interactivas), construida con un sistema de diseño dark-mode de precisión industrial, micro-interacciones físicas y soporte nativo para escenas 3D de Spline.

## Tecnologías Utilizadas
- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (tilt 3D en perspectiva, botones magnéticos, timeline vinculado al scroll)
- **Spline** (`@splinetool/react-spline` + `@splinetool/runtime`)
- **Lucide React**

## Instalación y Ejecución

1. Instala las dependencias:
   ```bash
   npm install
   ```

2. Conecta tu escena 3D exportada desde Spline abriendo `src/components/3d/HeroSplineScene.tsx` y pegando tu enlace `.splinecode` en la constante `SPLINE_SCENE_URL`:
   ```ts
   export const SPLINE_SCENE_URL = 'https://prod.spline.design/TU_ESCENA/scene.splinecode';
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Genera el build de producción:
   ```bash
   npm run build
   ```

## Estructura del Proyecto
```text
alkanite-landing/
├── .agent/
│   └── rules/
│       └── design.md              # Sistema de diseño obligatorio de ALKANITE
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   └── HeroSplineScene.tsx # Wrapper con Suspense, fallback y fundido inferior
│   │   └── ui/
│   │       ├── SpotlightGrid.tsx   # Bento grid con iluminación radial reactiva al cursor
│   │       └── ThreeDCard.tsx      # Tarjeta con tilt 3D, brillo especular y translateZ
│   ├── App.tsx                     # Landing page completa de ALKANITE
│   ├── index.css                   # Tokens tipográficos y utilidades glassmórficas
│   └── main.tsx                    # Punto de entrada React
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
