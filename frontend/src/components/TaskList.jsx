/**
 * TaskList.jsx - Componente de Lista de Tareas
 * 
 * Este componente muestra una lista de tareas con:
 * - Filtros por estado (todas/completadas/pendientes)
 * - Búsqueda por título
 * - Renderizado de TaskItem para cada tarea
 */

import { useState } from 'react';
import TaskItem from './TaskItem';

/**
 * Props del componente:
 * @param {Array} tasks - Array de tareas a mostrar
 * @param {Function} onToggleComplete - Callback para cambiar estado
 * @param {Function} onEdit - Callback para editar
 * @param {Function} onDelete - Callback para eliminar
 */
function TaskList({ tasks, onToggleComplete, onEdit, onDelete }) {
  // Estado para filtros
  const [filter, setFilter] = useState('all'); // 'all' | 'completed' | 'pending'
  const [searchTerm, setSearchTerm] = useState('');

  /**
   * Filtra las tareas según los criterios actuales
   */
  const getFilteredTasks = () => {
    let filtered = tasks;

    // Filtrar por estado
    if (filter === 'completed') {
      filtered = filtered.filter(task => task.completed);
    } else if (filter === 'pending') {
      filtered = filtered.filter(task => !task.completed);
    }

    // Filtrar por búsqueda
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(search) ||
        (task.description && task.description.toLowerCase().includes(search))
      );
    }

    return filtered;
  };

  const filteredTasks = getFilteredTasks();

  /**
   * Calcula estadísticas de las tareas
   */
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
  };

  return (
    <div className="space-y-6">
      {/* Estadísticas */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <p className="text-2xl font-bold text-primary-600">{stats.total}</p>
          <p className="text-sm text-gray-600">Total</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
          <p className="text-sm text-gray-600">Completadas</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
          <p className="text-sm text-gray-600">Pendientes</p>
        </div>
      </div>

      {/* Barra de búsqueda y filtros */}
      <div className="card">
        <div className="space-y-4">
          {/* Campo de búsqueda */}
          <div>
            <label htmlFor="search" className="sr-only">
              Buscar tareas
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg 
                  className="h-5 w-5 text-gray-400" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                  />
                </svg>
              </div>
              <input
                id="search"
                type="text"
                className="input-field pl-10"
                placeholder="Buscar tareas por título o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Botones de filtro */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Todas ({stats.total})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'pending'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Pendientes ({stats.pending})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'completed'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Completadas ({stats.completed})
            </button>
          </div>
        </div>
      </div>

      {/* Lista de tareas */}
      <div className="space-y-4">
        {filteredTasks.length === 0 ? (
          // Mensaje cuando no hay tareas
          <div className="card text-center py-12">
            <svg 
              className="mx-auto h-12 w-12 text-gray-400 mb-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" 
              />
            </svg>
            <p className="text-gray-500 text-lg">
              {searchTerm || filter !== 'all'
                ? 'No se encontraron tareas con estos filtros'
                : 'No hay tareas. ¡Crea tu primera tarea!'}
            </p>
          </div>
        ) : (
          // Renderizar cada tarea
          // map(): itera sobre el array y retorna un nuevo componente para cada elemento
          // key: identificador único requerido por React para optimizar renderizado
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>

      {/* Información de resultados */}
      {filteredTasks.length > 0 && (
        <div className="text-center text-sm text-gray-600">
          Mostrando {filteredTasks.length} de {tasks.length} tareas
        </div>
      )}
    </div>
  );
}

export default TaskList;
