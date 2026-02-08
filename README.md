# 📚 Tutorial Completo: TODO App con FastAPI + React + Tailwind CSS

Este proyecto es un tutorial educativo completo que demuestra cómo construir una aplicación web full-stack moderna usando las mejores prácticas.

## 🎯 Objetivo

Crear una aplicación de gestión de tareas (TODO) funcional que sirva como ejemplo educativo para entender:

- **Backend**: API REST con FastAPI y SQLAlchemy
- **Frontend**: Interfaz con React y Tailwind CSS
- **Comunicación**: Arquitectura cliente-servidor
- **Mejores prácticas**: Separación de concerns, clean code, arquitectura en capas

## 🛠️ Stack Tecnológico

### Backend
- **Python 3.10+**: Lenguaje de programación
- **FastAPI**: Framework web moderno y rápido
- **SQLAlchemy**: ORM para base de datos
- **SQLite**: Base de datos (desarrollo)
- **Pydantic**: Validación de datos
- **Uvicorn**: Servidor ASGI

### Frontend
- **React 18**: Biblioteca de UI
- **Vite**: Build tool y dev server
- **Tailwind CSS**: Framework de CSS
- **Axios**: Cliente HTTP
- **JavaScript (ES6+)**: Lenguaje

## 📁 Estructura del Proyecto

```
todo-app-tutorial/
├── backend/                    # Backend con FastAPI
│   ├── app/
│   │   ├── api/               # Endpoints de la API
│   │   │   └── tasks.py       # Rutas de tareas
│   │   ├── core/              # Configuración central
│   │   │   └── database.py    # Config de BD
│   │   ├── crud/              # Operaciones CRUD
│   │   │   └── task.py        # CRUD de tareas
│   │   ├── models/            # Modelos SQLAlchemy
│   │   │   └── task.py        # Modelo Task
│   │   ├── schemas/           # Schemas Pydantic
│   │   │   └── task.py        # Schemas de Task
│   │   └── main.py            # Aplicación principal
│   ├── requirements.txt       # Dependencias Python
│   └── README.md             # Docs del backend
│
├── frontend/                  # Frontend con React
│   ├── src/
│   │   ├── components/       # Componentes React
│   │   │   ├── TaskForm.jsx  # Formulario
│   │   │   ├── TaskItem.jsx  # Item de tarea
│   │   │   └── TaskList.jsx  # Lista de tareas
│   │   ├── services/         # Servicios
│   │   │   └── api.js        # Cliente API
│   │   ├── App.jsx           # Componente raíz
│   │   ├── main.jsx          # Punto de entrada
│   │   └── index.css         # Estilos globales
│   ├── package.json          # Dependencias Node
│   └── README.md            # Docs del frontend
│
├── docs/                     # Documentación adicional
│   ├── ARCHITECTURE.md      # Arquitectura detallada
│   ├── API.md               # Documentación de API
│   └── CONCEPTS.md          # Conceptos explicados
│
└── README.md                # Este archivo
```

## 🚀 Inicio Rápido

### Prerrequisitos

- **Python 3.10 o superior**
- **Node.js 16 o superior**
- **npm, yarn o pnpm**

### Instalación

#### 1. Clonar o descargar el proyecto

```bash
# Si usas git
git clone <url-del-repo>
cd todo-app-tutorial

# Si descargaste el ZIP
unzip todo-app-tutorial.zip
cd todo-app-tutorial
```

#### 2. Configurar Backend

```bash
# Navegar a la carpeta backend
cd backend

# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# En Windows:
venv\Scripts\activate
# En Linux/Mac:
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt
```

#### 3. Configurar Frontend

```bash
# En otra terminal, navegar a frontend
cd frontend

# Instalar dependencias
npm install
```

### Ejecutar la Aplicación

#### Terminal 1: Backend

```bash
cd backend
# Asegúrate de que el venv está activado
uvicorn app.main:app --reload
```

El backend estará en: `http://localhost:8000`

#### Terminal 2: Frontend

```bash
cd frontend
npm run dev
```

El frontend estará en: `http://localhost:3000`

### Verificar que Funciona

1. Abre el navegador en `http://localhost:3000`
2. Deberías ver la interfaz de la aplicación TODO
3. Crea una tarea de prueba
4. Verifica que aparece en la lista
5. Prueba editar, completar y eliminar tareas

## 📖 Documentación Detallada

### Backend

Ver [backend/README.md](backend/README.md) para:
- Estructura detallada
- Explicación de cada archivo
- Endpoints disponibles
- Arquitectura en capas

### Frontend

Ver [frontend/README.md](frontend/README.md) para:
- Estructura de componentes
- Flujo de datos
- Hooks de React utilizados
- Tailwind CSS personalizado

### Conceptos

Ver [docs/CONCEPTS.md](docs/CONCEPTS.md) para entender:
- ¿Qué es una API REST?
- ¿Qué es un ORM?
- ¿Cómo funciona React?
- Comunicación cliente-servidor

### Arquitectura

Ver [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para:
- Flujo completo de una petición
- Separación de responsabilidades
- Patrones de diseño utilizados
- Diagramas de arquitectura

## 🎓 Conceptos Aprendidos

### Backend
- ✅ Crear API REST con FastAPI
- ✅ Uso de decoradores y type hints en Python
- ✅ ORM con SQLAlchemy
- ✅ Validación con Pydantic
- ✅ CRUD operations
- ✅ CORS y middleware
- ✅ Inyección de dependencias
- ✅ Documentación automática (Swagger)

### Frontend
- ✅ Componentes funcionales de React
- ✅ Hooks: useState, useEffect
- ✅ Props y comunicación entre componentes
- ✅ Manejo de eventos
- ✅ Llamadas HTTP con Axios
- ✅ Renderizado condicional
- ✅ Listas y keys
- ✅ Tailwind CSS utility-first

### Full Stack
- ✅ Arquitectura cliente-servidor
- ✅ API REST
- ✅ JSON como formato de intercambio
- ✅ HTTP methods (GET, POST, PUT, DELETE)
- ✅ Status codes
- ✅ Async/await
- ✅ Error handling

## 🔍 Explorando el Código

### Flujo de una Petición Completa

1. **Usuario crea una tarea** (Frontend)
   - Ingresa datos en `TaskForm.jsx`
   - Click en "Crear Tarea"
   
2. **Validación del Formulario** (Frontend)
   - React valida campos requeridos
   - Crea objeto JavaScript con los datos
   
3. **Llamada HTTP** (Frontend → Backend)
   - `taskService.createTask()` en `api.js`
   - Axios hace POST a `http://localhost:8000/api/tasks/`
   
4. **Recepción en Backend** (Backend)
   - FastAPI recibe la petición en `tasks.py`
   - Valida datos con schema `TaskCreate` (Pydantic)
   
5. **Operación de Base de Datos** (Backend)
   - Llama a `task_crud.create_task()`
   - SQLAlchemy inserta en SQLite
   - Retorna objeto `Task` con ID generado
   
6. **Respuesta HTTP** (Backend → Frontend)
   - FastAPI serializa con schema `TaskResponse`
   - Devuelve JSON con status 201 Created
   
7. **Actualización de UI** (Frontend)
   - Axios recibe la respuesta
   - `App.jsx` actualiza el estado con `setTasks()`
   - React re-renderiza automáticamente
   - La nueva tarea aparece en la lista

## 🧪 Testing de la API

### Con curl

```bash
# Crear tarea
curl -X POST "http://localhost:8000/api/tasks/" \
  -H "Content-Type: application/json" \
  -d '{"title":"Aprender FastAPI","description":"Tutorial completo","completed":false}'

# Obtener todas las tareas
curl "http://localhost:8000/api/tasks/"

# Obtener una tarea
curl "http://localhost:8000/api/tasks/1"

# Actualizar tarea
curl -X PUT "http://localhost:8000/api/tasks/1" \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Eliminar tarea
curl -X DELETE "http://localhost:8000/api/tasks/1"
```

### Con Swagger UI

Visita `http://localhost:8000/docs` para:
- Ver todos los endpoints
- Probar las APIs interactivamente
- Ver schemas de request/response
- Ver códigos de error

## 🐛 Debugging

### Backend

```python
# Añadir prints para debugging
print(f"Task data: {task_data}")
print(f"Created task: {db_task}")

# O usar logging
import logging
logging.info(f"Creating task: {task.title}")
```

### Frontend

```javascript
// Console logs para debugging
console.log('Tasks:', tasks);
console.log('Task to edit:', taskToEdit);

// React DevTools en el navegador
// Ver estado y props de componentes
```

### Errores Comunes

#### Backend no arranca
- ✅ Verifica que el venv está activado
- ✅ Verifica que las dependencias están instaladas
- ✅ Verifica que el puerto 8000 está libre

#### Frontend no conecta al backend
- ✅ Verifica que el backend está corriendo
- ✅ Verifica la URL en `api.js`
- ✅ Verifica CORS en el backend

#### Cambios no se reflejan
- ✅ Backend: verifica `reload=True` en uvicorn
- ✅ Frontend: verifica que el dev server está corriendo
- ✅ Limpia cache del navegador (Ctrl+Shift+R)

## 🎨 Personalización

### Cambiar colores

Edita `frontend/tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Tus colores personalizados
      }
    }
  }
}
```

### Añadir campos a las tareas

1. Actualiza `backend/app/models/task.py`
2. Actualiza `backend/app/schemas/task.py`
3. Actualiza `frontend/src/components/TaskForm.jsx`
4. Recrea la base de datos o migra

## 📚 Recursos Adicionales

### Documentación Oficial

- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [React Docs](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [SQLAlchemy Docs](https://www.sqlalchemy.org/)

### Tutoriales Recomendados

- FastAPI Tutorial oficial
- React Quick Start
- Tailwind CSS from Scratch

## 🤝 Contribuir

Este es un proyecto educativo. Siéntete libre de:
- Hacer fork del proyecto
- Proponer mejoras
- Reportar bugs
- Compartir con otros estudiantes

## 📝 Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

## ✨ Próximos Pasos

Después de entender este proyecto, puedes:

1. **Añadir funcionalidades**:
   - Autenticación de usuarios
   - Categorías de tareas
   - Fechas de vencimiento
   - Prioridades
   - Adjuntar archivos

2. **Mejorar el stack**:
   - PostgreSQL en lugar de SQLite
   - Redis para caché
   - Docker para containerización
   - Tests unitarios y de integración

3. **Desplegar en producción**:
   - Backend en Heroku/Railway
   - Frontend en Vercel/Netlify
   - Base de datos en cloud

## 💬 Preguntas Frecuentes

**P: ¿Por qué SQLite en lugar de PostgreSQL?**
R: SQLite es más simple para aprender y no requiere instalación de servidor de BD.

**P: ¿Puedo usar TypeScript?**
R: ¡Sí! Es un excelente paso siguiente. Convierte los archivos .jsx a .tsx

**P: ¿Cómo añado autenticación?**
R: Necesitarás JWT tokens, usuarios en BD, y proteger rutas. Es un tema más avanzado.

**P: ¿Funciona en Windows?**
R: Sí, funciona en Windows, Mac y Linux.

## 🎉 ¡Felicitaciones!

Si llegaste hasta aquí y la aplicación funciona, has aprendido:
- Arquitectura cliente-servidor
- API REST con FastAPI
- React moderno con Hooks
- Integración Frontend-Backend
- Mejores prácticas de desarrollo

¡Sigue practicando y construyendo proyectos!

---

**Creado con 💙 para aprender desarrollo full-stack**
