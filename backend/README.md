# Backend - TODO API con FastAPI

Este es el backend de la aplicación TODO, construido con FastAPI, SQLAlchemy y SQLite.

## 📁 Estructura del Proyecto

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # Punto de entrada principal
│   ├── api/                 # Endpoints de la API
│   │   ├── __init__.py
│   │   └── tasks.py         # Rutas para tareas
│   ├── core/                # Configuración central
│   │   ├── __init__.py
│   │   └── database.py      # Configuración de BD
│   ├── models/              # Modelos SQLAlchemy (tablas)
│   │   ├── __init__.py
│   │   └── task.py          # Modelo Task
│   ├── schemas/             # Esquemas Pydantic (validación)
│   │   ├── __init__.py
│   │   └── task.py          # Schemas de Task
│   └── crud/                # Operaciones de base de datos
│       ├── __init__.py
│       └── task.py          # CRUD para Task
├── requirements.txt         # Dependencias Python
├── .env.example            # Variables de entorno ejemplo
└── .gitignore              # Archivos a ignorar en git
```

## 🚀 Instalación y Configuración

### Paso 1: Crear entorno virtual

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
```

### Paso 2: Instalar dependencias

```bash
pip install -r requirements.txt
```

### Paso 3: Configurar variables de entorno (opcional)

```bash
# Copiar archivo de ejemplo
cp .env.example .env

# Editar .env si es necesario
```

### Paso 4: Ejecutar el servidor

```bash
# Opción 1: Usando uvicorn directamente
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Opción 2: Ejecutando el archivo main.py
python app/main.py
```

El servidor estará disponible en: `http://localhost:8000`

## 📚 Documentación de la API

Una vez que el servidor esté corriendo, puedes acceder a:

- **Swagger UI (interactiva)**: http://localhost:8000/docs
- **ReDoc (alternativa)**: http://localhost:8000/redoc

## 🔌 Endpoints Disponibles

### Tareas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/tasks/` | Obtener lista de tareas |
| GET | `/api/tasks/{id}` | Obtener una tarea específica |
| POST | `/api/tasks/` | Crear nueva tarea |
| PUT | `/api/tasks/{id}` | Actualizar tarea |
| DELETE | `/api/tasks/{id}` | Eliminar tarea |

### Ejemplos de uso

**Crear tarea:**
```bash
curl -X POST "http://localhost:8000/api/tasks/" \
  -H "Content-Type: application/json" \
  -d '{"title":"Estudiar FastAPI","description":"Completar tutorial","completed":false}'
```

**Obtener todas las tareas:**
```bash
curl "http://localhost:8000/api/tasks/"
```

**Actualizar tarea:**
```bash
curl -X PUT "http://localhost:8000/api/tasks/1" \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

## 🏗️ Arquitectura y Patrones

### Separación de Concerns

El proyecto sigue una arquitectura en capas:

1. **API Layer** (`api/`): Define los endpoints HTTP
2. **Schema Layer** (`schemas/`): Validación de entrada/salida
3. **CRUD Layer** (`crud/`): Lógica de base de datos
4. **Model Layer** (`models/`): Definición de tablas

### Flujo de una petición

```
Cliente HTTP
    ↓
Endpoint (api/tasks.py)
    ↓
Schema Validation (schemas/task.py)
    ↓
CRUD Operation (crud/task.py)
    ↓
Database Model (models/task.py)
    ↓
SQLite Database
```

## 🔧 Tecnologías Utilizadas

- **FastAPI**: Framework web moderno y rápido
- **SQLAlchemy**: ORM para interacción con base de datos
- **Pydantic**: Validación de datos
- **Uvicorn**: Servidor ASGI
- **SQLite**: Base de datos (desarrollo)

## 📝 Notas de Desarrollo

- La base de datos SQLite se crea automáticamente al iniciar el servidor
- El archivo `sql_app.db` contiene todos los datos
- `reload=True` recarga el servidor automáticamente al guardar cambios
- CORS está configurado para permitir peticiones desde `localhost:3000`
