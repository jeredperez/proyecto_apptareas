"""
database.py - Configuración de la Base de Datos

Este archivo configura la conexión a la base de datos usando SQLAlchemy.
SQLAlchemy es un ORM que nos permite trabajar con la base de datos usando
objetos de Python en lugar de escribir SQL directamente.
"""

from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# URL de conexión a la base de datos
# sqlite:/// indica que usamos SQLite (base de datos en archivo)
# ./sql_app.db es el nombre del archivo donde se guardará la BD
SQLALCHEMY_DATABASE_URL = "sqlite:///./sql_app.db"

# Crear el "engine" - el objeto que maneja la conexión a la BD
# check_same_thread: False es necesario para SQLite en FastAPI
# porque FastAPI puede usar múltiples threads
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    connect_args={"check_same_thread": False}
)

# SessionLocal es una clase factory para crear sesiones de BD
# autocommit=False: Los cambios no se guardan automáticamente
# autoflush=False: No se envían cambios automáticamente a la BD
# bind=engine: Asocia las sesiones a nuestro engine
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base es la clase base para todos nuestros modelos
# Todos los modelos heredarán de esta clase
Base = declarative_base()


def get_db():
    """
    Generador de dependencia para obtener sesiones de base de datos.
    
    Esta función se usa con FastAPI's Depends() para inyectar
    una sesión de BD en las rutas. Garantiza que la sesión se
    cierre después de cada petición.
    
    Yields:
        Session: Una sesión de base de datos
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
