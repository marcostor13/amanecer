# Brand Identity: Amanecer

Esta es la guía visual oficial para la marca "Amanecer". Los elementos han sido seleccionados para transmitir confianza, vitalidad y profesionalismo.

## 🎨 Paleta de Colores

| Color | Hex | Uso Sugerido |
| :--- | :--- | :--- |
| **Primario (Verde Bosque)** | `#045F34` | Títulos, Fondos Principales, Branding |
| **Secundario (Amarillo Sol)** | `#FEC501` | CTAs, Destacados, Elementos de Energía |
| **Acento (Verde Lima)** | `#9DCA31` | Iconos, Micro-interacciones, Bordes |
| **Neutro (Gris)** | `#6E6E6E` | Textos de cuerpo, Subtítulos |

## Typography

### Headings (Display)
- **Fuente:** [Outfit](https://fonts.google.com/specimen/Outfit)
- **Estilo:** Bold / ExtraBold (700-900)
- **Uso:** H1 hasta H6. Transmite una estética moderna, geométrica y sólida.

### Body (Lectura)
- **Fuente:** [Inter](https://fonts.google.com/specimen/Inter)
- **Estilo:** Regular / Medium (400-500)
- **Uso:** Párrafos, botones, formularios. Diseñada para máxima legibilidad en pantallas.

## 🛠️ Implementación en Tailwind

Para usar estos colores en el código, utiliza el prefijo `brand-`:

- `bg-brand-primary` / `text-brand-primary`
- `bg-brand-secondary` / `text-brand-secondary`
- `font-heading` (Outfit)
- `font-body` (Inter)

## ✍️ Ejemplo de Uso (Astro)

```astro
---
// Componente Hero Sugerido
---
<section class="bg-brand-primary text-white py-20">
  <h1 class="font-heading text-5xl font-black">Despierta con Amanecer</h1>
  <p class="font-body text-lg mt-4 opacity-90">Transformando el futuro con energía renovada.</p>
  <button class="mt-8 bg-brand-secondary text-brand-primary px-8 py-3 rounded-full font-bold uppercase tracking-wider">
    Empezar Ahora
  </button>
</section>
```
