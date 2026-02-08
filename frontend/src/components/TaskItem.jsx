/**
 * TaskItem.jsx - Componente de Item de Tarea Individual
 * 
 * Este componente muestra una tarea individual con:
 * - Checkbox para marcar como completada
 * - Título y descripción
 * - Botones de editar y eliminar
 * - Fecha de creación
 */

/**
 * Props del componente:
 * @param {Object} task - Objeto de tarea con todos sus datos
 * @param {Function} onToggleComplete - Callback para cambiar estado completado
 * @param {Function} onEdit - Callback para editar tarea
 * @param {Function} onDelete - Callback para eliminar tarea
 */
function TaskItem({ task, onToggleComplete, onEdit, onDelete }) {
  /**
   * Formatea una fecha ISO a formato legible
   */
  const formatDate = (dateString) => {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  /**
   * Maneja el cambio del checkbox
   */
  const handleToggle = () => {
    onToggleComplete(task.id, !task.completed);
  };

  /**
   * Maneja el click en editar
   */
  const handleEdit = () => {
    onEdit(task);
  };

  /**
   * Maneja el click en eliminar
   */
  const handleDelete = () => {
    // Confirmación antes de eliminar
    if (window.confirm('¿Estás seguro de eliminar esta tarea?')) {
      onDelete(task.id);
    }
  };

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200 fade-in">
      <div className="flex items-start gap-4">
        {/* Checkbox de completado */}
        <div className="flex-shrink-0 pt-1">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggle}
            className="w-5 h-5 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 cursor-pointer"
            aria-label={`Marcar "${task.title}" como ${task.completed ? 'pendiente' : 'completada'}`}
          />
        </div>

        {/* Contenido de la tarea */}
        <div className="flex-1 min-w-0">
          {/* Título */}
          <h3 
            className={`text-lg font-medium mb-1 ${
              task.completed 
                ? 'line-through text-gray-500' 
                : 'text-gray-900'
            }`}
          >
            {task.title}
          </h3>

          {/* Descripción (si existe) */}
          {task.description && (
            <p 
              className={`text-sm mb-2 ${
                task.completed 
                  ? 'text-gray-400' 
                  : 'text-gray-600'
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
            {/* Fecha de creación */}
            <span className="flex items-center gap-1">
              <svg 
                className="w-4 h-4" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" 
                />
              </svg>
              {formatDate(task.created_at)}
            </span>

            {/* Estado */}
            <span 
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                task.completed
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {task.completed ? 'Completada' : 'Pendiente'}
            </span>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="flex-shrink-0 flex gap-2">
          {/* Botón Editar */}
          <button
            onClick={handleEdit}
            className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
            aria-label="Editar tarea"
            title="Editar"
          >
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" 
              />
            </svg>
          </button>

          {/* Botón Eliminar */}
          <button
            onClick={handleDelete}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            aria-label="Eliminar tarea"
            title="Eliminar"
          >
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" 
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
