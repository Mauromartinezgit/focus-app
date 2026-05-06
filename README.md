# focus — To-Do App

> Proyecto de portfolio construido con React + Tailwind CSS + Vite.
> Diseñado para aprender frontend moderno con mentalidad profesional.

![Focus App Preview](https://via.placeholder.com/800x400/0F0F13/7C6AF7?text=focus+app)

## 🚀 Setup rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Correr en desarrollo (hot reload)
npm run dev

# 3. Build para producción
npm run build

# 4. Preview del build
npm run preview
```

Abre http://localhost:5173 en tu navegador.

---

## 🗂️ Estructura del proyecto

```
src/
├── components/
│   ├── EmptyState.jsx    # Estado vacío cuando no hay tareas
│   ├── FilterBar.jsx     # Filtros: Todas / Pendientes / Completadas
│   ├── StatCard.jsx      # Card de métrica (total, pendientes, done)
│   ├── TaskInput.jsx     # Input + botón agregar
│   ├── TaskItem.jsx      # Una tarea individual + drag & drop
│   └── TaskList.jsx      # Lista de tareas + orquesta el empty state
├── hooks/
│   ├── useLocalStorage.js  # Hook genérico para persistir estado
│   └── useTasks.js         # Toda la lógica de negocio de tareas
├── utils/
│   └── helpers.js          # Funciones puras reutilizables
├── App.jsx                 # Componente raíz — conecta todo
├── index.css               # Design system + Tailwind base
└── main.jsx                # Entry point — monta React en el DOM
```

---

## ✨ Features

- ✅ Crear, completar y eliminar tareas
- 💾 Persistencia en `localStorage`
- 🔍 Filtros: Todas / Pendientes / Completadas
- 🎯 Drag & drop para reordenar tareas
- 📊 Stats en tiempo real (total / pendientes / completadas)
- 📈 Barra de progreso animada
- ✨ Animaciones y microinteracciones
- 📱 Responsive (mobile first)

---

## 🏗️ Decisiones de arquitectura

### Por qué separar `useTasks` de `App.jsx`
La lógica de negocio vive en el hook, no en el componente. Así:
- El componente solo renderiza — fácil de leer
- La lógica es testeable sin montar componentes
- Si migramos a una API, solo cambiamos el hook

### Por qué `useLocalStorage` es un hook separado
Es genérico y reutilizable. Cualquier proyecto puede importarlo.
Encapsula el try/catch y el JSON.parse/stringify.

### Por qué `helpers.js` con funciones puras
- Sin side effects → fácil de testear unitariamente
- Sin dependencias de React → portables a cualquier proyecto
- Cada función hace una sola cosa (SRP)

### Drag & Drop con HTML5 API nativa
Sin librerías externas. Menos bundle size, más aprendizaje.
Los eventos `dragstart/dragover/drop` son suficientes para este caso.

---

## 🎨 Design System

Las variables CSS en `index.css` definen todo el tema:

```css
--accent:   #7C6AF7   /* Violeta eléctrico — acción principal */
--success:  #4ADE80   /* Verde — tareas completadas */
--danger:   #F87171   /* Rojo — eliminar */
--surface:  #1A1A24   /* Cards y contenedores */
--bg:       #0F0F13   /* Fondo app */
```

Para cambiar el tema completo, edita solo estas variables.

---

## 📚 Qué aprendiste construyendo esto

- Componentes React con Single Responsibility Principle
- Custom hooks para separar lógica de presentación
- Estado inmutable con `useState` + `useCallback` + `useMemo`
- HTML5 Drag API nativa
- CSS Custom Properties como design system
- Tailwind CSS para utilidades de layout
- Persistencia con `localStorage`
- Accesibilidad: `aria-label`, `role`, `aria-live`

---

## 🔜 Próximos pasos (para el portfolio)

- [ ] Dark mode toggle
- [ ] Categorías / etiquetas por tarea  
- [ ] Fecha límite (due date)
- [ ] Animaciones con Framer Motion
- [ ] Tests con Vitest + Testing Library
- [ ] Deploy en Vercel (gratis, en 2 minutos)

---

## 🚀 Deploy en Vercel

```bash
npm i -g vercel
vercel
```

O conecta tu repositorio en vercel.com — auto-detecta Vite.

---

Construido con ❤️ como proyecto de portfolio frontend.
