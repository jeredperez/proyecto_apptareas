"""
models.py - Modelos de Base de Datos (SQLAlchemy ORM Models)

Los modelos definen la estructura de las tablas en la base de datos.
Cada clase representa una tabla, y cada atributo representa una columna.
"""

from sqlalchemy import Boolean, Column, Integer, String, DateTime
from sqlalchemy.sql import func
from app.core.database import Base


class Task(Base):
    """
    Modelo Task - Representa la tabla 'tasks' en la base de datos
    
    Attributes:
        id: Identificador único de la tarea (Primary Key)
        title: Título de la tarea
        description: Descripción detallada (opcional)
        completed: Estado de completado (True/False)
        created_at: Fecha y hora de creación
        updated_at: Fecha y hora de última actualización
    """
    
    # Nombre de la tabla en la base de datos
    __tablename__ = "tasks"
    
    # Columnas de la tabla
    # Integer: tipo de dato entero
    # primary_key=True: esta columna es la clave primaria
    # index=True: crea un índice para búsquedas más rápidas
    id = Column(Integer, primary_key=True, index=True)
    
    # String: tipo de dato texto
    # index=True: permite búsquedas rápidas por título
    title = Column(String, index=True, nullable=False)
    
    # nullable=True: este campo puede estar vacío
    description = Column(String, nullable=True)
    
    # Boolean: tipo de dato verdadero/falso
    # default=False: por defecto las tareas no están completadas
    completed = Column(Boolean, default=False)
    
    # DateTime: tipo de dato fecha y hora
    # server_default: el valor se establece automáticamente en el servidor
    # func.now(): función SQL para obtener la fecha/hora actual
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # onupdate: se actualiza automáticamente cada vez que se modifica el registro
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    def __repr__(self):
        """
        Representación string del objeto (útil para debugging)
        """
        return f"<Task(id={self.id}, title='{self.title}', completed={self.completed})>"
