# CLAUDE.md — Tundama Labs

## Proyecto
Sitio web de servicios y presentación institucional de Tundama Labs.
Agencia de desarrollo tecnológico: Arquitectura Cloud, IA, SaaS Multitenant,
Automatización, Datos, Analítica, Seguridad, Integraciones.

---

## Comunicación

- Responde siempre en español.
- Correcciones e ideas concretas y breves; nada extenso salvo que lo pida.
- En tareas técnicas, guíame paso a paso.
- Antes de un cambio estructural o grande, muéstrame el plan y espera mi confirmación.
- Si no tienes certeza de algo, dímelo; no inventes.

---

## Stack

- Framework: Astro
- Estilos: Tailwind CSS
- Lenguaje: JavaScript (no TypeScript salvo indicación)
- Despliegue: Vercel

---

## Tono visual

Orgánico + tecnológico. Tiene personalidad y profundidad visual —
no es minimalismo frío. Usa texturas, ornamentos culturales, gradientes
verdes y tipografía con peso. Evitar estilos genéricos o corporativos planos.

---

## Diseño

- Usa la skill `design-taste-frontend` (Leonxlnx/taste-skill) para todo el trabajo de UI/diseño.
- Usa la skill `emil-design-eng` para animaciones.
- Tipografías limpias o de estilo manuscrito para el branding.

---

## Estructura de carpetas

```
src/
  pages/
    index.astro
    servicios.astro
    quienes-somos.astro
  components/
    [Componente]/
      [Componente].astro
      [Componente].module.css
  styles/
    globals.css    ← solo reset y variables CSS
public/
  images/
```

---

## Variables CSS — definir en globals.css antes de construir componentes

```css
:root {
  /* Colores */
  --color-primary: #7A9E1A;        /* verde hero */
  --color-primary-dark: #2D3A1A;   /* verde oscuro, botones */
  --color-background: #F0EFE0;     /* crema sección servicios */
  --color-surface: #FFFFFF;
  --color-text: #1A1A0F;
  --color-text-light: #FFFFFF;

  /* Tipografía */
  --font-heading: 'Georgia', serif;
  --font-body: 'Inter', sans-serif;

  /* Espaciados */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 32px;
  --spacing-xl: 64px;
  --spacing-2xl: 128px;

  /* Bordes y radios */
  --radius-sm: 4px;
  --radius-md: 12px;
  --radius-lg: 24px;
}
```

---

## Convenciones de código

### Componentes
- Un componente = una carpeta: `[Componente].astro` + `[Componente].module.css`
- Nombres en PascalCase: `Hero/`, `NavBar/`, `ServiceCard/`
- HTML semántico siempre

### CSS
- Tailwind CSS para estilos utilitarios
- Usar variables CSS de `globals.css` para tokens de diseño (colores, tipografía, espaciados)
- Sin styled-components ni otras librerías de estilos externas

### Archivos e imágenes
- Componentes en PascalCase, páginas y utilidades en kebab-case
- Imágenes en `/public/images/` con nombres en kebab-case
- Diseño responsive en todos los componentes

---

## Comportamiento de Claude Code

### Hacer siempre
- Crear el `.module.css` junto con cada componente nuevo
- Respetar las variables CSS — nunca colores ni tamaños hardcodeados
- Mantener componentes pequeños con responsabilidad única
- Antes de una tarea que afecte más de un componente: describir el plan y esperar confirmación

### No hacer nunca
- No instalar dependencias sin avisar y explicar para qué
- No usar styled-components ni otras librerías de estilos externas
- No refactorizar código no solicitado
- No crear estilos inline
- No modificar `globals.css` salvo indicación explícita
- No cambiar estructura de carpetas sin confirmación
- No generar diseños planos o genéricos — respetar el tono visual orgánico del proyecto

---

## Git

- No hacer commits por cuenta propia; preguntar antes.
- Mensajes de commit claros y descriptivos.

---

## Lo que NO es este proyecto (por ahora)

- Sin autenticación
- Sin base de datos ni backend
- Sin TypeScript
- Sin base de datos ni backend adicional
