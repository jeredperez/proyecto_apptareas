# 📖 Conceptos Fundamentales Explicados

Esta guía explica en detalle los conceptos clave utilizados en el proyecto.

## Índice

1. [API REST](#api-rest)
2. [Cliente-Servidor](#cliente-servidor)
3. [ORM (Object-Relational Mapping)](#orm)
4. [React y Componentes](#react-y-componentes)
5. [Hooks de React](#hooks-de-react)
6. [Estado (State)](#estado-state)
7. [Props](#props)
8. [Async/Await y Promesas](#asyncawait-y-promesas)
9. [HTTP Methods y Status Codes](#http-methods-y-status-codes)
10. [CORS](#cors)

---

## API REST

### ¿Qué es?

**REST** (Representational State Transfer) es un estilo arquitectónico para diseñar APIs web.

### Principios Clave

1. **Recursos**: Todo es un recurso (ej: una tarea, un usuario)
2. **URLs únicas**: Cada recurso tiene una URL única
3. **Métodos HTTP**: Operaciones estándar (GET, POST, PUT, DELETE)
4. **Stateless**: Cada petición es independiente
5. **Formato estándar**: Generalmente JSON

### Ejemplo en nuestro proyecto

```
Recurso: Tarea (Task)

Operaciones:
GET    /api/tasks/     → Obtener todas las tareas
GET    /api/tasks/1    → Obtener tarea #1
POST   /api/tasks/     → Crear nueva tarea
PUT    /api/tasks/1    → Actualizar tarea #1
DELETE /api/tasks/1    → Eliminar tarea #1
```

### Ventajas

- ✅ **Escalable**: Fácil de escalar horizontalmente
- ✅ **Flexible**: Cliente y servidor independientes
- ✅ **Estándar**: Ampliamente adoptado y comprendido
- ✅ **Cache**: Soporte nativo de cacheo
- ✅ **Múltiples clientes**: Web, móvil, IoT pueden usar la misma API

---

## Cliente-Servidor

### ¿Qué es?

Arquitectura donde:
- **Cliente**: Solicita servicios (navegador, app móvil)
- **Servidor**: Provee servicios (backend, base de datos)

### En nuestro proyecto

```
┌─────────────┐          ┌─────────────┐
│   Cliente   │          │  Servidor   │
│   (React)   │ ◄──────► │  (FastAPI)  │
│  Port 3000  │   HTTP   │  Port 8000  │
└─────────────┘          └─────────────┘
      │                         │
      │                         │
  Interfaz                Base de Datos
  de Usuario                 (SQLite)
```

### Flujo de Comunicación

1. Usuario interactúa con la UI (Cliente)
2. Cliente hace petición HTTP al Servidor
3. Servidor procesa la petición
4. Servidor consulta/modifica la Base de Datos
5. Servidor envía respuesta al Cliente
6. Cliente actualiza la UI

### Ventajas

- ✅ **Separación**: Frontend y Backend independientes
- ✅ **Escalabilidad**: Escalar cada parte por separado
- ✅ **Flexibilidad**: Cambiar tecnologías sin afectar la otra parte
- ✅ **Múltiples clientes**: Varios clientes usando el mismo servidor

---

## ORM

### ¿Qué es?

**ORM** (Object-Relational Mapping) es una técnica para interactuar con bases de datos usando objetos en lugar de SQL.

### Sin ORM (SQL directo)

```python
# SQL directo - propenso a errores
cursor.execute("INSERT INTO tasks (title, completed) VALUES (?, ?)", 
               ("Estudiar", False))
```

### Con ORM (SQLAlchemy)

```python
# ORM - código Python limpio
task = Task(title="Estudiar", completed=False)
db.add(task)
db.commit()
```

### Ventajas

- ✅ **Seguridad**: Previene SQL injection automáticamente
- ✅ **Portabilidad**: Cambiar de BD sin reescribir queries
- ✅ **Productividad**: Código más limpio y mantenible
- ✅ **Type Safety**: Validación de tipos en tiempo de desarrollo
- ✅ **Abstracción**: No necesitas ser experto en SQL

### En nuestro proyecto

```python
# Modelo (representa una tabla)
class Task(Base):
    __tablename__ = "tasks"
    id = Column(Integer, primary_key=True)
    title = Column(String)
    completed = Column(Boolean)

# Usar el modelo
task = Task(title="Aprender ORM", completed=False)
db.add(task)  # INSERT
db.commit()   # Guardar cambios

# Consultar
tasks = db.query(Task).all()  # SELECT *
```

---

## React y Componentes

### ¿Qué es React?

Biblioteca de JavaScript para construir interfaces de usuario usando componentes reutilizables.

### Componentes

Bloques de construcción de la UI. Cada componente:
- Tiene su propia lógica y apariencia
- Puede recibir datos (props)
- Puede tener estado interno (state)
- Retorna JSX (HTML + JavaScript)

### Ejemplo

```jsx
function TaskItem({ task }) {  // Componente funcional
  return (                     // Retorna JSX
    <div className="task">
      <h3>{task.title}</h3>    {/* JavaScript en JSX */}
      <p>{task.description}</p>
    </div>
  );
}
```

### Tipos de Componentes

#### 1. Componentes Funcionales (Recomendado)

```jsx
function MiComponente(props) {
  return <div>{props.mensaje}</div>;
}
```

#### 2. Componentes de Clase (Legacy)

```jsx
class MiComponente extends React.Component {
  render() {
    return <div>{this.props.mensaje}</div>;
  }
}
```

### Ventajas

- ✅ **Reutilizable**: Usa el componente en múltiples lugares
- ✅ **Mantenible**: Código organizado y modular
- ✅ **Testeable**: Fácil de testear individualmente
- ✅ **Composable**: Combinar componentes pequeños en grandes

---

## Hooks de React

### ¿Qué son?

Funciones especiales que permiten usar características de React en componentes funcionales.

### useState

Maneja estado local del componente.

```jsx
const [count, setCount] = useState(0);
//     valor   setter    valor inicial

// Actualizar estado
setCount(count + 1);  // count ahora es 1
```

**Ejemplo en nuestro proyecto:**

```jsx
function TaskForm() {
  const [title, setTitle] = useState('');
  
  return (
    <input 
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />
  );
}
```

### useEffect

Ejecuta código cuando el componente se monta o cuando cambian dependencias.

```jsx
useEffect(() => {
  // Este código se ejecuta:
  // 1. Cuando el componente se monta
  // 2. Cuando 'count' cambia
  
  console.log('Count changed:', count);
  
  // Cleanup (opcional)
  return () => {
    console.log('Cleanup');
  };
}, [count]);  // Dependencias
```

**Ejemplo en nuestro proyecto:**

```jsx
useEffect(() => {
  // Cargar tareas cuando el componente se monta
  fetchTasks();
}, []);  // [] = solo al montar
```

### Reglas de los Hooks

1. ⚠️ Solo llamar en el nivel superior (no en loops, ifs, etc.)
2. ⚠️ Solo llamar desde componentes funcionales o custom hooks
3. ⚠️ Los nombres de hooks deben empezar con "use"

---

## Estado (State)

### ¿Qué es?

Datos que pueden cambiar durante la vida del componente y que causan re-renderizado cuando cambian.

### Estado vs Variables Normales

```jsx
// ❌ Mal - No causa re-renderizado
let count = 0;
count = count + 1;  // Cambia pero no re-renderiza

// ✅ Bien - Causa re-renderizado
const [count, setCount] = useState(0);
setCount(count + 1);  // React re-renderiza el componente
```

### Inmutabilidad

El estado debe tratarse como inmutable:

```jsx
// ❌ Mal - Mutación directa
tasks.push(newTask);
setTasks(tasks);

// ✅ Bien - Crear nuevo array
setTasks([...tasks, newTask]);

// ❌ Mal - Mutar objeto
task.completed = true;
setTask(task);

// ✅ Bien - Crear nuevo objeto
setTask({ ...task, completed: true });
```

### Lifting State Up

Cuando múltiples componentes necesitan compartir estado, se "eleva" al ancestro común.

```jsx
function App() {
  const [tasks, setTasks] = useState([]);  // Estado compartido
  
  return (
    <>
      <TaskForm onSubmit={(task) => setTasks([...tasks, task])} />
      <TaskList tasks={tasks} onDelete={(id) => ...} />
    </>
  );
}
```

---

## Props

### ¿Qué son?

Datos que se pasan de un componente padre a un componente hijo.

### Características

- **Inmutables**: El hijo no puede modificar las props
- **Unidireccionales**: Fluyen de padre a hijo
- **Dinámicas**: Pueden cambiar cuando el padre re-renderiza

### Sintaxis

```jsx
// Pasar props
<TaskItem 
  task={task}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>

// Recibir props
function TaskItem({ task, onEdit, onDelete }) {
  // Usar props
  return (
    <div>
      <h3>{task.title}</h3>
      <button onClick={() => onEdit(task)}>Editar</button>
      <button onClick={() => onDelete(task.id)}>Eliminar</button>
    </div>
  );
}
```

### Props vs State

| Props | State |
|-------|-------|
| Datos del padre | Datos del componente |
| Inmutable | Mutable (con setState) |
| Lectura | Lectura y escritura |
| Re-renderiza cuando cambian | Re-renderiza cuando cambia |

---

## Async/Await y Promesas

### ¿Qué es asíncrono?

Código que no bloquea la ejecución mientras espera una operación (ej: llamada HTTP).

### Promesas

Representan un valor que estará disponible en el futuro.

```javascript
// Crear promesa
const promise = fetch('/api/tasks');

// Estados de una promesa
// 1. Pending (pendiente)
// 2. Fulfilled (completada exitosamente)
// 3. Rejected (error)

// Usar promesa
promise
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

### Async/Await

Sintaxis más limpia para trabajar con promesas.

```javascript
// Sin async/await (callbacks anidados - "callback hell")
fetch('/api/tasks')
  .then(res => res.json())
  .then(data => {
    fetch(`/api/tasks/${data[0].id}`)
      .then(res => res.json())
      .then(task => console.log(task));
  });

// Con async/await (código limpio y legible)
async function getTasks() {
  const res = await fetch('/api/tasks');
  const data = await res.json();
  
  const taskRes = await fetch(`/api/tasks/${data[0].id}`);
  const task = await taskRes.json();
  
  console.log(task);
}
```

### Manejo de Errores

```javascript
async function createTask(taskData) {
  try {
    const response = await axios.post('/api/tasks/', taskData);
    return response.data;
  } catch (error) {
    console.error('Error:', error);
    throw error;  // Re-lanzar para que el llamador lo maneje
  }
}
```

---

## HTTP Methods y Status Codes

### HTTP Methods

| Método | Uso | Idempotente | Body |
|--------|-----|-------------|------|
| GET | Obtener datos | Sí | No |
| POST | Crear recurso | No | Sí |
| PUT | Actualizar completo | Sí | Sí |
| PATCH | Actualizar parcial | No | Sí |
| DELETE | Eliminar | Sí | No |

### Status Codes

#### 2xx - Éxito

- **200 OK**: Petición exitosa (GET, PUT)
- **201 Created**: Recurso creado (POST)
- **204 No Content**: Éxito sin contenido (DELETE)

#### 4xx - Errores del Cliente

- **400 Bad Request**: Datos inválidos
- **401 Unauthorized**: No autenticado
- **403 Forbidden**: No autorizado
- **404 Not Found**: Recurso no existe
- **422 Unprocessable Entity**: Validación falló

#### 5xx - Errores del Servidor

- **500 Internal Server Error**: Error del servidor
- **503 Service Unavailable**: Servicio no disponible

### Ejemplo en nuestro proyecto

```python
# FastAPI - Definir status codes
@router.post("/", status_code=status.HTTP_201_CREATED)
def create_task(...):
    ...

@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(...):
    ...

# Lanzar errores con códigos específicos
raise HTTPException(
    status_code=status.HTTP_404_NOT_FOUND,
    detail="Tarea no encontrada"
)
```

---

## CORS

### ¿Qué es?

**CORS** (Cross-Origin Resource Sharing) es un mecanismo de seguridad del navegador que controla qué dominios pueden hacer peticiones a tu API.

### Problema

```
Frontend en:  http://localhost:3000
Backend en:   http://localhost:8000

El navegador bloquea la petición por diferentes orígenes (puertos)
```

### Solución en FastAPI

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Orígenes permitidos
    allow_credentials=True,
    allow_methods=["*"],      # GET, POST, PUT, DELETE, etc.
    allow_headers=["*"],      # Todos los headers
)
```

### Configuración para Desarrollo vs Producción

```python
# Desarrollo - Permisivo
allow_origins=["*"]  # ⚠️ Solo para desarrollo

# Producción - Restrictivo
allow_origins=[
    "https://miapp.com",
    "https://www.miapp.com"
]
```

### Headers CORS

El servidor añade estos headers a las respuestas:

```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type
```

---

## Resumen

### Backend (FastAPI)

- **API REST**: Endpoints para operaciones CRUD
- **ORM**: SQLAlchemy para base de datos
- **Validación**: Pydantic schemas
- **CORS**: Permitir peticiones del frontend

### Frontend (React)

- **Componentes**: Bloques reutilizables de UI
- **Hooks**: useState, useEffect para funcionalidad
- **Props**: Pasar datos entre componentes
- **Estado**: Datos reactivos que causan re-renderizado
- **Async/Await**: Llamadas HTTP asíncronas

### Comunicación

- **HTTP**: Protocolo de comunicación
- **JSON**: Formato de intercambio de datos
- **Axios**: Cliente HTTP en frontend
- **REST**: Patrón de diseño de API

---

## Próximos Conceptos a Aprender

1. **TypeScript**: Tipado estático para JavaScript
2. **Testing**: Unit tests, integration tests
3. **State Management**: Redux, Zustand, Context API
4. **Authentication**: JWT, OAuth, sesiones
5. **Database Migrations**: Alembic para SQLAlchemy
6. **Docker**: Containerización
7. **CI/CD**: Integración y despliegue continuo
8. **WebSockets**: Comunicación en tiempo real

---

**¡Sigue practicando estos conceptos construyendo proyectos!**
