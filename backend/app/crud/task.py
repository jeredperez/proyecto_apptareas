"""
crud.py - Operaciones CRUD (Create, Read, Update, Delete)

Este archivo contiene todas las funciones que interactúan con la base de datos.
Separa la lógica de base de datos de las rutas de la API (separación de concerns).

CRUD significa:
- Create: Crear nuevos registros
- Read: Leer/consultar registros existentes
- Update: Actualizar registros existentes
- Delete: Eliminar registros
"""

from sqlalchemy.orm import Session
from typing import List, Optional
from app.models.task import Task
from app.schemas.task import TaskCreate, TaskUpdate


def get_task(db: Session, task_id: int) -> Optional[Task]:
    """
    Obtiene una tarea por su ID.
    
    Args:
        db: Sesión de base de datos
        task_id: ID de la tarea a buscar
        
    Returns:
        Task si se encuentra, None si no existe
        
    Ejemplo de uso:
        task = get_task(db, task_id=1)
        if task:
            print(task.title)
    """
    # query(Task): consulta la tabla tasks
    # filter(): añade una condición WHERE
    # first(): devuelve el primer resultado o None
    return db.query(Task).filter(Task.id == task_id).first()


def get_tasks(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    completed: Optional[bool] = None
) -> List[Task]:
    """
    Obtiene una lista de tareas con paginación opcional y filtrado.
    
    Args:
        db: Sesión de base de datos
        skip: Número de registros a saltar (para paginación)
        limit: Número máximo de registros a devolver
        completed: Filtrar por estado (None = todas, True/False = filtrar)
        
    Returns:
        Lista de tareas
        
    Ejemplo de uso:
        # Obtener las primeras 10 tareas
        tasks = get_tasks(db, skip=0, limit=10)
        
        # Obtener solo tareas completadas
        completed_tasks = get_tasks(db, completed=True)
    """
    query = db.query(Task)
    
    # Si se especifica un filtro de completado, aplicarlo
    if completed is not None:
        query = query.filter(Task.completed == completed)
    
    # offset(): salta registros (para paginación)
    # limit(): limita el número de resultados
    # all(): devuelve todos los resultados que cumplen los criterios
    return query.offset(skip).limit(limit).all()


def create_task(db: Session, task: TaskCreate) -> Task:
    """
    Crea una nueva tarea en la base de datos.
    
    Args:
        db: Sesión de base de datos
        task: Datos de la tarea (schema TaskCreate)
        
    Returns:
        La tarea creada con su ID asignado
        
    Ejemplo de uso:
        new_task = TaskCreate(title="Estudiar", completed=False)
        created_task = create_task(db, new_task)
        print(created_task.id)  # ID asignado automáticamente
    """
    # model_dump(): convierte el schema Pydantic a diccionario
    # **task_data: desempaqueta el diccionario como argumentos
    # Task(**task_data): crea una instancia del modelo SQLAlchemy
    task_data = task.model_dump()
    db_task = Task(**task_data)
    
    # add(): añade el objeto a la sesión (como staging)
    db.add(db_task)
    
    # commit(): guarda los cambios en la base de datos
    db.commit()
    
    # refresh(): actualiza el objeto con datos de la BD (como el ID generado)
    db.refresh(db_task)
    
    return db_task


def update_task(
    db: Session,
    task_id: int,
    task_update: TaskUpdate
) -> Optional[Task]:
    """
    Actualiza una tarea existente.
    
    Args:
        db: Sesión de base de datos
        task_id: ID de la tarea a actualizar
        task_update: Datos a actualizar (schema TaskUpdate)
        
    Returns:
        La tarea actualizada si existe, None si no se encuentra
        
    Ejemplo de uso:
        update_data = TaskUpdate(completed=True)
        updated_task = update_task(db, task_id=1, task_update=update_data)
    """
    # Buscar la tarea
    db_task = get_task(db, task_id)
    
    if not db_task:
        return None
    
    # exclude_unset=True: solo incluye campos que fueron explícitamente establecidos
    # Esto permite actualizaciones parciales (PATCH)
    update_data = task_update.model_dump(exclude_unset=True)
    
    # Actualizar cada campo que se proporcionó
    for field, value in update_data.items():
        setattr(db_task, field, value)
    
    # Guardar cambios
    db.commit()
    db.refresh(db_task)
    
    return db_task


def delete_task(db: Session, task_id: int) -> bool:
    """
    Elimina una tarea de la base de datos.
    
    Args:
        db: Sesión de base de datos
        task_id: ID de la tarea a eliminar
        
    Returns:
        True si se eliminó, False si no existía
        
    Ejemplo de uso:
        success = delete_task(db, task_id=1)
        if success:
            print("Tarea eliminada")
    """
    db_task = get_task(db, task_id)
    
    if not db_task:
        return False
    
    # delete(): elimina el objeto de la base de datos
    db.delete(db_task)
    db.commit()
    
    return True


def get_tasks_count(db: Session, completed: Optional[bool] = None) -> int:
    """
    Cuenta el número total de tareas.
    
    Args:
        db: Sesión de base de datos
        completed: Filtrar por estado (opcional)
        
    Returns:
        Número de tareas
        
    Ejemplo de uso:
        total = get_tasks_count(db)
        completed_count = get_tasks_count(db, completed=True)
    """
    query = db.query(Task)
    
    if completed is not None:
        query = query.filter(Task.completed == completed)
    
    # count(): cuenta el número de registros
    return query.count()
