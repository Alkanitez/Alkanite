# ALKANITE — Sistema de Diseño 3D & UI/UX

## 1. Filosofía Visual
- **Estética:** Dark Mode cinematográfico de precisión industrial. Superficies oscuras profundas con iluminación ambiental sutil, profundidad espacial real (`perspective`, `translateZ`) y acabados táctiles/glassmórficos.
- **Cero diseño genérico:** Prohibidos los gradientes arcoíris, las tarjetas planas sin elevación y las grillas simétricas repetitivas tipo plantilla SaaS.

## 2. Paleta de Color y Superficies
| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--bg-base` | `#060608` | Fondo principal de la aplicación |
| `--bg-elevated` | `#0E0E12` | Superficies elevadas, tarjetas Bento y contenedores |
| `--bg-glass` | `rgba(14, 14, 18, 0.72)` | Navbar flotante y overlays translúcidos (`backdrop-filter: blur(18px)`) |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Bordes de `1px` en tarjetas, divisores y contenedores |
| `--border-highlight` | `rgba(255, 255, 255, 0.18)` | Borde activo al hover o foco |
| `--text-primary` | `#F4F4F6` | Titulares y texto de alto contraste |
| `--text-secondary` | `#9496A1` | Párrafos, descripciones y metadatos |
| `--accent-primary` | `#E2E8F0` / `#FFFFFF` | Botones sólidos de alta conversión y detalles metálicos |
| `--accent-glow` | `rgba(180, 210, 255, 0.14)` | Iluminación especular radial y halo ambiental |

## 3. Tipografía
- **Display (Titulares):** `Syne` (pesos `600`, `700`, `800`), `letter-spacing: -0.03em`, `line-height: 0.96`.
- **Cuerpo / UI:** `Plus Jakarta Sans` (pesos `400`, `500`, `600`), lectura limpia y espaciado equilibrado.
- **Monoespaciado técnico:** `JetBrains Mono` o `ui-monospace` para etiquetas de telemetría, índices (`01`, `02`, `03`) y estados de sistema.

## 4. Geometría, Profundidad y Controles
- **Border Radius:**
  - Botones primarios y secundarios: `12px` (`rounded-xl`).
  - Tarjetas Bento y paneles 3D: `20px` (`rounded-[20px]`).
  - Navbar flotante: `16px` (`rounded-2xl`).
- **Profundidad 3D:**
  - Toda tarjeta interactiva debe responder al puntero con inclinación en perspectiva (`rotateX`, `rotateY`), brillo especular dinámico y separación de capas en eje Z (`translateZ`).
- **Movimiento (Framer Motion):**
  - Curvas físicas tipo resorte (`type: "spring", stiffness: 280, damping: 24`) para micro-interacciones.
  - Entradas en viewport con `once: true` y transiciones suaves con `cubic-bezier(0.16, 1, 0.3, 1)`.
