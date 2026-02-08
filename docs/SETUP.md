# 🚀 Guía Paso a Paso - Ejecutar el Proyecto

Esta guía te llevará desde cero hasta tener la aplicación funcionando completamente.

## 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

### 1. Python 3.10+

```bash
# Verificar versión de Python
python --version
# o
python3 --version

# Debe mostrar: Python 3.10.x o superior
```

Si no tienes Python:
- **Windows**: Descarga desde [python.org](https://www.python.org/downloads/)
- **Mac**: `brew install python3`
- **Linux**: `sudo apt install python3 python3-pip python3-venv`

### 2. Node.js 16+

```bash
# Verificar versión de Node
node --version

# Debe mostrar: v16.x.x o superior
```

Si no tienes Node.js:
- Descarga desde [nodejs.org](https://nodejs.org/)
- Instala la versión LTS (recomendada)

### 3. npm (incluido con Node.js)

```bash
# Verificar npm
npm --version
```

---

## 📂 Paso 1: Obtener el Proyecto

### Opción A: Si tienes el código descargado

```bash
# Navegar a la carpeta del proyecto
cd todo-app-tutorial

# Verificar que tienes la estructura correcta
ls
# Debes ver: backend/ frontend/ docs/ README.md
```

### Opción B: Si usas Git

```bash
# Clonar el repositorio (si aplica)
git clone <url-del-repo>
cd todo-app-tutorial
```

---

## 🐍 Paso 2: Configurar el Backend (FastAPI)

### 2.1. Navegar a la carpeta backend

```bash
cd backend
```

### 2.2. Crear entorno virtual

Un entorno virtual aísla las dependencias de Python de tu proyecto.

#### Windows:

```bash
# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
venv\Scripts\activate

# Deberías ver (venv) al inicio de tu línea de comandos
```

#### Mac/Linux:

```bash
# Crear entorno virtual
python3 -m venv venv

# Activar entorno virtual
source venv/bin/activate

# Deberías ver (venv) al inicio de tu línea de comandos
```

### 2.3. Instalar dependencias

```bash
# Con el venv activado, instalar requirements
pip install -r requirements.txt

# Esto instalará:
# - fastapi
# - uvicorn
# - sqlalchemy
# - pydantic
# - etc.
```

**Espera a que termine la instalación...**

### 2.4. Verificar instalación

```bash
# Verificar que FastAPI se instaló
python -c "import fastapi; print(fastapi.__version__)"

# Debe mostrar la versión sin errores
```

### 2.5. Ejecutar el backend

```bash
# Iniciar el servidor de desarrollo
uvicorn app.main:app --reload

# O alternativamente:
python app/main.py
```

**Deberías ver algo como:**

```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

### 2.6. Verificar que funciona

Abre tu navegador y visita:

1. **Endpoint raíz**: http://localhost:8000
   - Deberías ver: `{"message": "Bienvenido a la TODO API", ...}`

2. **Documentación Swagger**: http://localhost:8000/docs
   - Deberías ver la interfaz interactiva de la API

3. **Documentación ReDoc**: http://localhost:8000/redoc
   - Documentación alternativa

**¡Si ves esto, el backend está funcionando! ✅**

### 2.7. Probar un endpoint

En la documentación de Swagger (http://localhost:8000/docs):

1. Click en `POST /api/tasks/`
2. Click en "Try it out"
3. Edita el JSON de ejemplo:
```json
{
  "title": "Primera tarea de prueba",
  "description": "Probando la API",
  "completed": false
}
```
4. Click en "Execute"
5. Deberías ver respuesta 201 con la tarea creada

**¡Perfecto! El backend está funcionando correctamente ✅**

**⚠️ Mantén esta terminal abierta con el servidor corriendo**

---

## ⚛️ Paso 3: Configurar el Frontend (React)

### 3.1. Abrir una NUEVA terminal

**⚠️ Importante: NO cierres la terminal del backend**

Abre una segunda terminal/ventana de comando.

### 3.2. Navegar al frontend

```bash
# Desde la raíz del proyecto
cd frontend

# O si estás en backend:
cd ../frontend
```

### 3.3. Instalar dependencias

```bash
# Instalar todas las dependencias de npm
npm install

# Esto instalará:
# - react
# - vite
# - tailwindcss
# - axios
# - etc.
```

**Esto puede tomar 1-2 minutos...**

### 3.4. Verificar instalación

```bash
# Verificar que React se instaló
npm list react

# Debe mostrar la versión instalada
```

### 3.5. Ejecutar el frontend

```bash
# Iniciar el servidor de desarrollo
npm run dev
```

**Deberías ver algo como:**

```
  VITE v5.0.11  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### 3.6. Abrir la aplicación en el navegador

El navegador debería abrirse automáticamente en `http://localhost:3000`

Si no se abre automáticamente:
- Abre manualmente: http://localhost:3000

**Deberías ver:**
- ✅ Header "TODO App"
- ✅ Formulario para crear tareas
- ✅ Estadísticas (0 total, 0 completadas, 0 pendientes)
- ✅ Mensaje "No hay tareas. ¡Crea tu primera tarea!"

**¡Si ves esto, el frontend está funcionando! ✅**

---

## 🎯 Paso 4: Probar la Aplicación Completa

Ahora vamos a probar que el frontend y backend se comunican correctamente.

### 4.1. Crear una tarea

1. En el formulario, ingresa:
   - **Título**: "Aprender FastAPI"
   - **Descripción**: "Completar el tutorial paso a paso"
   - **Completada**: ❌ (desmarcado)

2. Click en "Crear Tarea"

**¿Qué debería pasar?**
- ✅ La tarea aparece en la lista
- ✅ Las estadísticas se actualizan (1 total, 0 completadas, 1 pendiente)
- ✅ El formulario se limpia

### 4.2. Crear más tareas

Crea 2-3 tareas más para probar:

```
Tarea 2:
- Título: "Aprender React"
- Descripción: "Entender componentes y hooks"

Tarea 3:
- Título: "Configurar Tailwind"
- Descripción: "Personalizar colores y estilos"
```

### 4.3. Marcar como completada

1. Click en el checkbox de una tarea
2. La tarea debe:
   - ✅ Mostrar texto tachado
   - ✅ Cambiar estado a "Completada" (verde)
   - ✅ Actualizar estadísticas

### 4.4. Filtrar tareas

Prueba los botones de filtro:
- **Todas**: Muestra todas las tareas
- **Pendientes**: Solo tareas no completadas
- **Completadas**: Solo tareas completadas

### 4.5. Buscar tareas

En el campo de búsqueda:
1. Escribe "React"
2. Solo debe mostrar tareas que contengan "React" en título o descripción

### 4.6. Editar una tarea

1. Click en el ícono de lápiz (editar)
2. El formulario se llena con los datos de la tarea
3. Modifica el título o descripción
4. Click en "Guardar Cambios"
5. Los cambios se reflejan en la lista

### 4.7. Eliminar una tarea

1. Click en el ícono de basura (eliminar)
2. Confirma en el diálogo
3. La tarea desaparece
4. Las estadísticas se actualizan

**¡Si todo funciona, felicitaciones! 🎉**

---

## 🔍 Paso 5: Explorar el Código

Ahora que la aplicación funciona, explora el código:

### Backend

```bash
# Abrir en tu editor de código (VS Code, etc.)
code backend/

# Archivos clave para revisar:
backend/app/main.py           # Punto de entrada
backend/app/api/tasks.py      # Endpoints
backend/app/models/task.py    # Modelo de BD
backend/app/schemas/task.py   # Validación
backend/app/crud/task.py      # Operaciones CRUD
```

### Frontend

```bash
# Abrir en tu editor
code frontend/

# Archivos clave para revisar:
frontend/src/App.jsx                    # Componente principal
frontend/src/components/TaskForm.jsx    # Formulario
frontend/src/components/TaskList.jsx    # Lista
frontend/src/components/TaskItem.jsx    # Item individual
frontend/src/services/api.js            # Cliente HTTP
```

---

## 🛠️ Troubleshooting - Problemas Comunes

### Problema 1: "Command not found" al ejecutar Python

**Solución:**

```bash
# Intenta con python3 en lugar de python
python3 --version

# En Windows, verifica que Python está en el PATH
```

### Problema 2: Backend no arranca - "Port already in use"

**El puerto 8000 está ocupado**

**Solución:**

```bash
# Opción 1: Usar otro puerto
uvicorn app.main:app --reload --port 8001

# Opción 2: Matar el proceso que usa el puerto
# Windows:
netstat -ano | findstr :8000
taskkill /PID <process-id> /F

# Mac/Linux:
lsof -ti:8000 | xargs kill -9
```

### Problema 3: Frontend no conecta al backend

**Error: "Network Error" o "Failed to fetch"**

**Verificaciones:**

1. ✅ Backend está corriendo (http://localhost:8000 responde)
2. ✅ URL correcta en `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```
3. ✅ CORS configurado en el backend (`app/main.py`)

### Problema 4: npm install falla

**Error durante la instalación de dependencias**

**Solución:**

```bash
# Limpiar cache de npm
npm cache clean --force

# Eliminar node_modules y package-lock.json
rm -rf node_modules package-lock.json

# Reinstalar
npm install
```

### Problema 5: Cambios en el código no se reflejan

**Backend:**

```bash
# Verifica que usas --reload
uvicorn app.main:app --reload
```

**Frontend:**

```bash
# Detén el servidor (Ctrl+C) y reinicia
npm run dev

# O limpia la cache del navegador (Ctrl+Shift+R)
```

### Problema 6: Error de importación en Python

**"ModuleNotFoundError"**

**Solución:**

```bash
# Verifica que el venv está activado
# Debe mostrar (venv) en la línea de comandos

# Reinstala dependencias
pip install -r requirements.txt

# Verifica la instalación
pip list
```

### Problema 7: Base de datos vacía después de reiniciar

**Esto es normal** - SQLite crea el archivo `sql_app.db` en `backend/`.

Si quieres empezar con datos frescos:

```bash
# Eliminar la base de datos
rm backend/sql_app.db

# Reiniciar el backend - crea BD nueva
```

---

## 📊 Verificación del Flujo Completo

### Test de Integración Manual

Ejecuta esta secuencia para verificar TODO funciona:

1. ✅ Backend corriendo en http://localhost:8000
2. ✅ Frontend corriendo en http://localhost:3000
3. ✅ Crear tarea desde UI
4. ✅ Ver tarea en http://localhost:8000/docs → GET /api/tasks/
5. ✅ Editar tarea desde UI
6. ✅ Marcar como completada
7. ✅ Filtrar y buscar
8. ✅ Eliminar tarea

**Si todos estos pasos funcionan: ¡Todo está perfecto! ✅**

---

## 🎓 Próximos Pasos

Ahora que tienes todo funcionando:

### 1. Experimenta con el código

- Cambia colores en `tailwind.config.js`
- Añade validaciones en `TaskForm.jsx`
- Modifica los endpoints en `tasks.py`

### 2. Lee la documentación

- [docs/CONCEPTS.md](CONCEPTS.md) - Conceptos explicados
- [backend/README.md](../backend/README.md) - Docs del backend
- [frontend/README.md](../frontend/README.md) - Docs del frontend

### 3. Prueba añadir features

- Añadir categorías a las tareas
- Añadir fechas de vencimiento
- Implementar búsqueda avanzada
- Añadir prioridades

### 4. Aprende más

- FastAPI: https://fastapi.tiangolo.com/
- React: https://react.dev/
- Tailwind: https://tailwindcss.com/

---

## 📝 Checklist Final

Antes de considerar que terminaste:

- [ ] Backend corriendo sin errores
- [ ] Frontend corriendo sin errores
- [ ] Puedes crear tareas
- [ ] Puedes editar tareas
- [ ] Puedes eliminar tareas
- [ ] Puedes marcar como completadas
- [ ] Los filtros funcionan
- [ ] La búsqueda funciona
- [ ] Entiendes la estructura del código
- [ ] Has leído la documentación de conceptos

**¡Si marcaste todo, felicitaciones! 🎉 Has completado el tutorial exitosamente.**

---

## 🆘 ¿Necesitas Ayuda?

Si tienes problemas que no están cubiertos aquí:

1. Revisa los logs en ambas terminales (backend y frontend)
2. Verifica la consola del navegador (F12 → Console)
3. Consulta la documentación oficial de las tecnologías
4. Busca el error específico en Google/StackOverflow

**¡Buena suerte y feliz coding! 💻✨**
