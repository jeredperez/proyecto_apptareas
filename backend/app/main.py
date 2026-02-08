"""
main.py - Punto de Entrada Principal de la Aplicación FastAPI

Este es el archivo principal que:
1. Crea la aplicación FastAPI
2. Configura CORS (Cross-Origin Resource Sharing)
3. Registra los routers
4. Inicializa la base de datos
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.database import engine, Base
from app.api import tasks

# Crear todas las tablas en la base de datos
# Base.metadata.create_all(): crea tablas para todos los modelos
# que heredan de Base (definidos en models/)
Base.metadata.create_all(bind=engine)

# Crear instancia de la aplicación FastAPI
app = FastAPI(
    title="TODO API",
    description="API REST para gestión de tareas con FastAPI",
    version="1.0.0",
    docs_url="/docs",  # Documentación interactiva en /docs
    redoc_url="/redoc"  # Documentación alternativa en /redoc
)

# Configurar CORS (Cross-Origin Resource Sharing)
# CORS permite que el frontend (en otro puerto/dominio) haga peticiones al backend
app.add_middleware(
    CORSMiddleware,
    # allow_origins: lista de orígenes permitidos
    # ["*"] permite TODOS los orígenes (útil para desarrollo, NO para producción)
    allow_origins=[
        "http://localhost:3000",  # React dev server
        "http://localhost:5173",  # Vite dev server (alternativa)
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
    ],
    # allow_credentials: permite cookies y autenticación
    allow_credentials=True,
    # allow_methods: métodos HTTP permitidos
    # ["*"] permite todos (GET, POST, PUT, DELETE, etc.)
    allow_methods=["*"],
    # allow_headers: headers HTTP permitidos
    # ["*"] permite todos los headers
    allow_headers=["*"],
)


# Endpoint raíz para verificar que la API está funcionando
@app.get("/", tags=["root"])
def read_root():
    """
    Endpoint de bienvenida.
    
    Útil para verificar que el servidor está funcionando.
    
    Ejemplo:
    ```
    GET http://localhost:8000/
    ```
    
    Respuesta:
    ```json
    {
        "message": "Bienvenido a la TODO API",
        "docs": "/docs",
        "version": "1.0.0"
    }
    ```
    """
    return {
        "message": "Bienvenido a la TODO API",
        "docs": "/docs",
        "version": "1.0.0"
    }


# Health check endpoint
@app.get("/health", tags=["health"])
def health_check():
    """
    Endpoint de health check.
    
    Útil para monitoreo y verificar que la aplicación está saludable.
    
    Ejemplo:
    ```
    GET http://localhost:8000/health
    ```
    
    Respuesta:
    ```json
    {
        "status": "healthy"
    }
    ```
    """
    return {"status": "healthy"}


# Incluir routers
# prefix="/api": todos los endpoints del router tendrán este prefijo
# tasks.router ya tiene prefix="/tasks", entonces las rutas quedan: /api/tasks
app.include_router(tasks.router, prefix="/api")


# Este bloque se ejecuta solo si corremos este archivo directamente
# (no cuando lo importamos como módulo)
if __name__ == "__main__":
    import uvicorn
    
    # Ejecutar el servidor con uvicorn
    # host="0.0.0.0": escucha en todas las interfaces de red
    # port=8000: puerto donde escucha el servidor
    # reload=True: recarga automáticamente cuando cambia el código
    #              (útil para desarrollo, NO usar en producción)
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
