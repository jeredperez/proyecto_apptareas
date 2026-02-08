"""
schemas.py - Esquemas de Pydantic (Data Validation & Serialization)

Los schemas de Pydantic definen la estructura de los datos que:
1. ENTRAN a la API (request body) - validación automática
2. SALEN de la API (response) - serialización automática

La diferencia con los Models:
- Models (SQLAlchemy): Estructura de la TABLA en la base de datos
- Schemas (Pydantic): Estructura de los DATOS en las peticiones HTTP
"""

from pydantic import BaseModel, Field, ConfigDict
from typing import Optional
from datetime import datetime


# Schema BASE - Atributos compartidos
class TaskBase(BaseModel):
    """
    Schema base con atributos comunes a todas las operaciones.
    Otros schemas heredarán de este.
    """
    title: str = Field(
        ...,  # ... significa que es requerido
        min_length=1,
        max_length=200,
        description="Título de la tarea",
        examples=["Comprar leche"]
    )
    description: Optional[str] = Field(
        None,  # None significa que es opcional
        max_length=1000,
        description="Descripción detallada de la tarea",
        examples=["Comprar leche descremada en el supermercado"]
    )
    completed: bool = Field(
        default=False,
        description="Estado de completado de la tarea"
    )


# Schema para CREAR una tarea (POST request)
class TaskCreate(TaskBase):
    """
    Schema para crear una nueva tarea.
    
    Hereda de TaskBase y no añade campos adicionales.
    Se usa cuando el cliente envía datos para crear una tarea.
    
    Ejemplo JSON:
    {
        "title": "Estudiar FastAPI",
        "description": "Completar el tutorial",
        "completed": false
    }
    """
    pass


# Schema para ACTUALIZAR una tarea (PUT/PATCH request)
class TaskUpdate(BaseModel):
    """
    Schema para actualizar una tarea existente.
    
    Todos los campos son opcionales porque el cliente puede
    querer actualizar solo algunos campos, no todos.
    
    Ejemplo JSON (actualizar solo el título):
    {
        "title": "Nuevo título"
    }
    """
    title: Optional[str] = Field(
        None,
        min_length=1,
        max_length=200
    )
    description: Optional[str] = Field(
        None,
        max_length=1000
    )
    completed: Optional[bool] = None


# Schema para LEER una tarea (GET response)
class TaskResponse(TaskBase):
    """
    Schema para devolver una tarea al cliente.
    
    Incluye todos los campos de TaskBase MÁS los campos
    que se generan automáticamente (id, created_at, updated_at).
    
    Ejemplo JSON response:
    {
        "id": 1,
        "title": "Estudiar FastAPI",
        "description": "Completar el tutorial",
        "completed": false,
        "created_at": "2024-01-15T10:30:00",
        "updated_at": "2024-01-15T10:30:00"
    }
    """
    id: int = Field(
        ...,
        description="ID único de la tarea"
    )
    created_at: datetime = Field(
        ...,
        description="Fecha y hora de creación"
    )
    updated_at: Optional[datetime] = Field(
        None,
        description="Fecha y hora de última actualización"
    )
    
    # Configuración de Pydantic v2
    # from_attributes=True permite convertir objetos SQLAlchemy a Pydantic
    model_config = ConfigDict(from_attributes=True)


# Schema para lista de tareas
class TaskList(BaseModel):
    """
    Schema para devolver una lista de tareas.
    
    Útil para endpoints que devuelven múltiples tareas.
    """
    tasks: list[TaskResponse]
    total: int = Field(
        ...,
        description="Número total de tareas"
    )
    
    model_config = ConfigDict(from_attributes=True)
