# Frontend - TODO App con React y Tailwind CSS

Este es el frontend de la aplicación TODO, construido con React, Vite y Tailwind CSS.

## 📁 Estructura del Proyecto

```
frontend/
├── public/                  # Archivos estáticos públicos
├── src/
│   ├── components/         # Componentes React
│   │   ├── TaskForm.jsx   # Formulario crear/editar
│   │   ├── TaskItem.jsx   # Item individual de tarea
│   │   └── TaskList.jsx   # Lista y filtros
│   ├── services/          # Servicios de API
│   │   └── api.js         # Cliente HTTP (Axios)
│   ├── App.jsx            # Componente principal
│   ├── main.jsx           # Punto de entrada
│   └── index.css          # Estilos globales + Tailwind
├── index.html             # HTML base
├── package.json           # Dependencias y scripts
├── vite.config.js        # Configuración de Vite
├── tailwind.config.js    # Configuración de Tailwind
└── postcss.config.js     # Configuración de PostCSS
```

## 🚀 Instalación y Configuración

### Paso 1: Instalar dependencias

```bash
# Navegar a la carpeta frontend
cd frontend

# Instalar dependencias con npm
npm install

# O con yarn
yarn install

# O con pnpm
pnpm install
```

### Paso 2: Ejecutar el servidor de desarrollo

```bash
# Con npm
npm run dev

# Con yarn
yarn dev

# Con pnpm
pnpm dev
```

El servidor estará disponible en: `http://localhost:3000`

## 📦 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Construye para producción |
| `npm run preview` | Preview del build de producción |
| `npm run lint` | Ejecuta el linter |

## 🏗️ Arquitectura de Componentes

### Jerarquía de Componentes

```
App (Componente raíz)
├── TaskForm (Crear/Editar tareas)
└── TaskList (Visualizar tareas)
    └── TaskItem (Tarea individual)
```

### Flujo de Datos

```
Usuario interactúa
    ↓
Componente (event handler)
    ↓
Estado (useState)
    ↓
API Service (axios)
    ↓
Backend API
    ↓
Actualizar Estado
    ↓
Re-renderizar UI
```

## 🎨 Tailwind CSS

### Clases Personalizadas

El proyecto incluye clases CSS personalizadas definidas en `index.css`:

- `.btn-primary` - Botón primario
- `.btn-secondary` - Botón secundario
- `.btn-danger` - Botón de eliminación
- `.card` - Tarjeta/contenedor
- `.input-field` - Campo de input
- `.textarea-field` - Campo de textarea

### Configuración de Colores

Tailwind está configurado con una paleta de colores primarios personalizada:

```javascript
primary: {
  50: '#f0f9ff',
  100: '#e0f2fe',
  // ... hasta 900
}
```

## 📡 Comunicación con el Backend

### Servicio de API

El archivo `services/api.js` centraliza todas las llamadas HTTP:

```javascript
import taskService from './services/api';

// Obtener todas las tareas
const data = await taskService.getAllTasks();

// Crear tarea
const newTask = await taskService.createTask({
  title: "Nueva tarea",
  description: "Descripción",
  completed: false
});

// Actualizar tarea
const updated = await taskService.updateTask(1, {
  completed: true
});

// Eliminar tarea
await taskService.deleteTask(1);
```

### Configuración del Backend

Por defecto, el frontend espera que el backend esté en:
```
http://localhost:8000/api
```

Para cambiar esto, edita `src/services/api.js`:

```javascript
const API_BASE_URL = 'https://tu-backend.com/api';
```

## 🔧 Tecnologías Utilizadas

- **React 18**: Biblioteca de UI
- **Vite**: Build tool y dev server
- **Tailwind CSS**: Framework de CSS utility-first
- **Axios**: Cliente HTTP para llamadas API
- **PostCSS**: Procesador de CSS
- **Autoprefixer**: Añade prefijos de navegador automáticamente

## 📝 Conceptos de React Utilizados

### Hooks

- `useState`: Manejo de estado local
- `useEffect`: Efectos secundarios (ej: llamadas API)

### Patrones

- **Props**: Pasar datos entre componentes
- **Lifting State Up**: Estado compartido en componente padre
- **Controlled Components**: Inputs controlados por React
- **Conditional Rendering**: Renderizado condicional
- **Lists and Keys**: Renderizado de listas

## 🎯 Características Implementadas

- ✅ Crear tareas
- ✅ Editar tareas
- ✅ Eliminar tareas
- ✅ Marcar como completadas
- ✅ Filtrar por estado (todas/completadas/pendientes)
- ✅ Buscar por título/descripción
- ✅ Estadísticas en tiempo real
- ✅ Diseño responsive
- ✅ Indicadores de carga
- ✅ Manejo de errores
- ✅ Confirmación antes de eliminar

## 🔍 Debugging

### React Developer Tools

Instala la extensión de navegador "React Developer Tools" para:
- Inspeccionar componentes
- Ver props y estado
- Profiling de rendimiento

### Console Logs

El código incluye console.log estratégicos para debugging:
- Errores de API
- Confirmaciones de operaciones exitosas

## 📱 Responsive Design

La aplicación es completamente responsive usando clases de Tailwind:

- Mobile: 1 columna
- Desktop: Layout de 2 columnas (formulario + lista)
- Breakpoints de Tailwind: `sm:`, `md:`, `lg:`

## 🚀 Despliegue

### Build para Producción

```bash
npm run build
```

Esto crea una carpeta `dist/` con los archivos optimizados.

### Previsualizar Build

```bash
npm run preview
```

### Opciones de Hosting

- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop de la carpeta `dist`
- **GitHub Pages**: Configurar en settings del repo
- **Firebase Hosting**: `firebase deploy`

## 🤝 Integración con Backend

Asegúrate de que:

1. El backend esté corriendo en `http://localhost:8000`
2. CORS esté configurado correctamente en el backend
3. Los endpoints coincidan con los definidos en `api.js`

## 💡 Próximos Pasos para Aprender Más

1. Añade autenticación (login/registro)
2. Implementa persistencia en localStorage
3. Añade drag & drop para reordenar tareas
4. Implementa categorías o tags
5. Añade fechas de vencimiento
6. Implementa modo oscuro
7. Añade animaciones con Framer Motion
