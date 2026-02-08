/**
 * App.jsx - Componente Principal de la Aplicación
 * 
 * Este componente:
 * 1. Maneja el estado global de las tareas
 * 2. Coordina la comunicación con el backend (API)
 * 3. Gestiona las operaciones CRUD
 * 4. Renderiza los componentes hijos
 */

import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import taskService from './services/api';

function App() {
  // Estado global de la aplicación
  // tasks: array de todas las tareas
  const [tasks, setTasks] = useState([]);
  
  // loading: indica si se está cargando datos
  const [loading, setLoading] = useState(true);
  
  // error: mensaje de error si algo falla
  const [error, setError] = useState(null);
  
  // taskToEdit: tarea que se está editando (null si no hay ninguna)
  const [taskToEdit, setTaskToEdit] = useState(null);

  /**
   * useEffect con array vacío [] se ejecuta solo una vez
   * cuando el componente se monta (similar a componentDidMount)
   */
  useEffect(() => {
    fetchTasks();
  }, []);

  /**
   * Obtiene todas las tareas del backend
   */
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Llamar a la API
      const data = await taskService.getAllTasks();
      
      // Actualizar el estado con las tareas recibidas
      setTasks(data.tasks);
    } catch (err) {
      // Manejo de errores
      console.error('Error al cargar tareas:', err);
      setError('Error al cargar las tareas. Por favor, intenta de nuevo.');
    } finally {
      // finally se ejecuta siempre, haya error o no
      setLoading(false);
    }
  };

  /**
   * Crea una nueva tarea
   */
  const handleCreateTask = async (taskData) => {
    try {
      setError(null);
      
      // Crear tarea en el backend
      const newTask = await taskService.createTask(taskData);
      
      // Actualizar estado local añadiendo la nueva tarea
      // ...tasks: spread operator, copia todas las tareas existentes
      setTasks([newTask, ...tasks]); // Añadir al inicio
      
      // Mostrar mensaje de éxito (opcional)
      console.log('Tarea creada exitosamente');
    } catch (err) {
      console.error('Error al crear tarea:', err);
      setError('Error al crear la tarea. Por favor, intenta de nuevo.');
    }
  };

  /**
   * Actualiza una tarea existente
   */
  const handleUpdateTask = async (taskData) => {
    if (!taskToEdit) return;

    try {
      setError(null);
      
      // Actualizar tarea en el backend
      const updatedTask = await taskService.updateTask(
        taskToEdit.id,
        taskData
      );
      
      // Actualizar estado local
      // map(): crea un nuevo array transformando cada elemento
      setTasks(tasks.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      ));
      
      // Limpiar el modo edición
      setTaskToEdit(null);
      
      console.log('Tarea actualizada exitosamente');
    } catch (err) {
      console.error('Error al actualizar tarea:', err);
      setError('Error al actualizar la tarea. Por favor, intenta de nuevo.');
    }
  };

  /**
   * Cambia el estado de completado de una tarea
   */
  const handleToggleComplete = async (taskId, completed) => {
    try {
      setError(null);
      
      // Actualizar en el backend
      const updatedTask = await taskService.updateTask(taskId, { completed });
      
      // Actualizar estado local
      setTasks(tasks.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      ));
    } catch (err) {
      console.error('Error al actualizar estado:', err);
      setError('Error al actualizar el estado. Por favor, intenta de nuevo.');
    }
  };

  /**
   * Elimina una tarea
   */
  const handleDeleteTask = async (taskId) => {
    try {
      setError(null);
      
      // Eliminar en el backend
      await taskService.deleteTask(taskId);
      
      // Actualizar estado local
      // filter(): crea un nuevo array con elementos que cumplen la condición
      setTasks(tasks.filter(task => task.id !== taskId));
      
      console.log('Tarea eliminada exitosamente');
    } catch (err) {
      console.error('Error al eliminar tarea:', err);
      setError('Error al eliminar la tarea. Por favor, intenta de nuevo.');
    }
  };

  /**
   * Inicia el modo de edición de una tarea
   */
  const handleEditTask = (task) => {
    setTaskToEdit(task);
    // Scroll hacia arriba para ver el formulario
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Cancela el modo de edición
   */
  const handleCancelEdit = () => {
    setTaskToEdit(null);
  };

  /**
   * Determina qué función de submit usar según el modo
   */
  const handleFormSubmit = taskToEdit ? handleUpdateTask : handleCreateTask;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-primary-600 text-white p-2 rounded-lg">
                <svg 
                  className="w-8 h-8" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" 
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  TODO App
                </h1>
                <p className="text-sm text-gray-600">
                  Tutorial FastAPI + React
                </p>
              </div>
            </div>
            
            {/* Botón de recarga */}
            <button
              onClick={fetchTasks}
              className="btn-secondary flex items-center gap-2"
              disabled={loading}
            >
              <svg 
                className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" 
                />
              </svg>
              Recargar
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mensaje de Error Global */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-start gap-3">
            <svg 
              className="w-5 h-5 mt-0.5 flex-shrink-0" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path 
                fillRule="evenodd" 
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" 
                clipRule="evenodd" 
              />
            </svg>
            <div className="flex-1">
              <p className="font-medium">{error}</p>
            </div>
            <button 
              onClick={() => setError(null)}
              className="text-red-600 hover:text-red-800"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path 
                  fillRule="evenodd" 
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" 
                  clipRule="evenodd" 
                />
              </svg>
            </button>
          </div>
        )}

        {/* Layout en Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna Izquierda: Formulario */}
          <div className="lg:col-span-1">
            <TaskForm
              onSubmit={handleFormSubmit}
              onCancel={handleCancelEdit}
              taskToEdit={taskToEdit}
            />
          </div>

          {/* Columna Derecha: Lista de Tareas */}
          <div className="lg:col-span-2">
            {loading ? (
              // Indicador de carga
              <div className="card text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
                <p className="text-gray-600">Cargando tareas...</p>
              </div>
            ) : (
              // Lista de tareas
              <TaskList
                tasks={tasks}
                onToggleComplete={handleToggleComplete}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            Tutorial de TODO App - FastAPI + React + Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
