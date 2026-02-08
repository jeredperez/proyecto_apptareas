"""
tasks.py - Rutas de la API (Endpoints)

Este archivo define todos los endpoints HTTP para las operaciones de tareas.
Cada función decorada con @router es un endpoint que responde a peticiones HTTP.

Métodos HTTP:
- GET: Obtener/leer datos
- POST: Crear nuevos datos
- PUT/PATCH: Actualizar datos existentes
- DELETE: Eliminar datos
"""

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from app.core.database import get_db
from app.schemas.task import TaskCreate, TaskUpdate, TaskResponse, TaskList
from app.crud import task as task_crud

# APIRouter agrupa endpoints relacionados
# prefix="/tasks": todos los endpoints empiezan con /tasks
# tags: agrupa endpoints en la documentación automática
router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.post(
    "/",
    response_model=TaskResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Crear una nueva tarea"
)
def create_task(
    task: TaskCreate,
    db: Session = Depends(get_db)
) -> TaskResponse:
    """
    Crea una nueva tarea.
    
    - **title**: Título de la tarea (requerido)
    - **description**: Descripción detallada (opcional)
    - **completed**: Estado inicial (por defecto: false)
    
    Ejemplo de petición:
    ```json
    POST /api/tasks/
    {
        "title": "Estudiar FastAPI",
        "description": "Completar el tutorial",
        "completed": false
    }
    ```
    
    Respuesta exitosa (201):
    ```json
    {
        "id": 1,
        "title": "Estudiar FastAPI",
        "description": "Completar el tutorial",
        "completed": false,
        "created_at": "2024-01-15T10:30:00",
        "updated_at": null
    }
    ```
    """
    # Depends(get_db): inyección de dependencia - FastAPI pasa automáticamente
    # una sesión de BD y la cierra al terminar
    
    return task_crud.create_task(db=db, task=task)


@router.get(
    "/",
    response_model=TaskList,
    summary="Obtener lista de tareas"
)
def read_tasks(
    skip: int = Query(0, ge=0, description="Número de tareas a saltar"),
    limit: int = Query(100, ge=1, le=100, description="Número máximo de tareas"),
    completed: Optional[bool] = Query(None, description="Filtrar por estado"),
    db: Session = Depends(get_db)
) -> TaskList:
    """
    Obtiene una lista de tareas con paginación y filtros opcionales.
    
    Parámetros de consulta:
    - **skip**: Saltar N tareas (para paginación)
    - **limit**: Máximo de tareas a devolver (1-100)
    - **completed**: Filtrar por estado (true/false, o no especificar)
    
    Ejemplos de uso:
    ```
    GET /api/tasks/                    # Primeras 100 tareas
    GET /api/tasks/?skip=10&limit=5    # 5 tareas saltando las primeras 10
    GET /api/tasks/?completed=true     # Solo tareas completadas
    GET /api/tasks/?completed=false    # Solo tareas pendientes
    ```
    
    Respuesta exitosa (200):
    ```json
    {
        "tasks": [
            {
                "id": 1,
                "title": "Tarea 1",
                ...
            }
        ],
        "total": 10
    }
    ```
    """
    # Query(): valida y documenta parámetros de query string
    # ge=0: mayor o igual a 0
    # le=100: menor o igual a 100
    
    tasks = task_crud.get_tasks(
        db=db,
        skip=skip,
        limit=limit,
        completed=completed
    )
    
    total = task_crud.get_tasks_count(db=db, completed=completed)
    
    return TaskList(tasks=tasks, total=total)


@router.get(
    "/{task_id}",
    response_model=TaskResponse,
    summary="Obtener una tarea específica"
)
def read_task(
    task_id: int,
    db: Session = Depends(get_db)
) -> TaskResponse:
    """
    Obtiene una tarea específica por su ID.
    
    Parámetros de ruta:
    - **task_id**: ID de la tarea
    
    Ejemplo de uso:
    ```
    GET /api/tasks/1
    ```
    
    Respuesta exitosa (200):
    ```json
    {
        "id": 1,
        "title": "Estudiar FastAPI",
        "description": "Completar el tutorial",
        "completed": false,
        "created_at": "2024-01-15T10:30:00",
        "updated_at": null
    }
    ```
    
    Error si no existe (404):
    ```json
    {
        "detail": "Tarea no encontrada"
    }
    ```
    """
    # {task_id} en la ruta se convierte en parámetro de función
    
    db_task = task_crud.get_task(db=db, task_id=task_id)
    
    if db_task is None:
        # HTTPException lanza un error HTTP
        # status_code: código de respuesta HTTP
        # detail: mensaje de error
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Tarea no encontrada"
        )
    
    return db_task


@router.put(
    "/{task_id}",
    response_model=TaskResponse,
    summary="Actualizar una tarea"
)
def update_task(
    task_id: int,
    task: TaskUpdate,
    db: Session = Depends(get_db)
) -> TaskResponse:
    """
    Actualiza una tarea existente (actualización parcial permitida).
    
    Parámetros de ruta:
    - **task_id**: ID de la tarea a actualizar
    
    Solo se actualizan los campos que se envíen en el body.
    
    Ejemplo de uso:
    ```json
    PUT /api/tasks/1
    {
        "completed": true
    }
    ```
    
    Respuesta exitosa (200):
    ```json
    {
        "id": 1,
        "title": "Estudiar FastAPI",
        "description": "Completar el tutorial",
        "completed": true,
        "created_at": "2024-01-15T10:30:00",
        "updated_at": "2024-01-15T11:00:00"
    }
    ```
    
    Error si no existe (404):
    ```json
    {
        "detail": "Tarea no encontrada"
    }
    ```
    """
    db_task = task_crud.update_task(
        db=db,
        task_id=task_id,
        task_update=task
    )
    
    if db_task is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Tarea no encontrada"
        )
    
    return db_task


@router.delete(
    "/{task_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Eliminar una tarea"
)
def delete_task(
    task_id: int,
    db: Session = Depends(get_db)
):
    """
    Elimina una tarea.
    
    Parámetros de ruta:
    - **task_id**: ID de la tarea a eliminar
    
    Ejemplo de uso:
    ```
    DELETE /api/tasks/1
    ```
    
    Respuesta exitosa (204): Sin contenido
    
    Error si no existe (404):
    ```json
    {
        "detail": "Tarea no encontrada"
    }
    ```
    """
    # status.HTTP_204_NO_CONTENT: respuesta exitosa sin contenido
    
    success = task_crud.delete_task(db=db, task_id=task_id)
    
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Tarea no encontrada"
        )
    
    # 204 no devuelve contenido, por eso no hay return
