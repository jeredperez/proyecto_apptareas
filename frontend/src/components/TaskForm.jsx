/**
 * TaskForm.jsx - Componente de Formulario para Tareas
 * 
 * Este componente maneja la creación y edición de tareas.
 * Puede funcionar en dos modos:
 * 1. Crear nueva tarea (sin taskToEdit)
 * 2. Editar tarea existente (con taskToEdit)
 */

import { useState, useEffect } from 'react';

/**
 * Props del componente:
 * @param {Function} onSubmit - Callback cuando se envía el formulario
 * @param {Function} onCancel - Callback cuando se cancela (solo en modo edición)
 * @param {Object} taskToEdit - Tarea a editar (null si es nueva tarea)
 */
function TaskForm({ onSubmit, onCancel, taskToEdit = null }) {
  // useState: Hook de React para manejar estado local del componente
  // Sintaxis: const [valor, setValor] = useState(valorInicial)
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);

  // useEffect: Hook que ejecuta código cuando cambian las dependencias
  // Similar a componentDidMount, componentDidUpdate en clases
  useEffect(() => {
    // Si hay una tarea para editar, llenar el formulario con sus datos
    if (taskToEdit) {
      setTitle(taskToEdit.title || '');
      setDescription(taskToEdit.description || '');
      setCompleted(taskToEdit.completed || false);
    }
  }, [taskToEdit]); // Se ejecuta cuando taskToEdit cambia

  /**
   * Maneja el envío del formulario
   */
  const handleSubmit = (e) => {
    // preventDefault(): previene el comportamiento por defecto del form
    // (que sería recargar la página)
    e.preventDefault();

    // Validación simple
    if (!title.trim()) {
      alert('El título es requerido');
      return;
    }

    // Crear objeto con los datos del formulario
    const taskData = {
      title: title.trim(),
      description: description.trim(),
      completed,
    };

    // Llamar al callback pasado como prop
    onSubmit(taskData);

    // Limpiar el formulario (solo si es nueva tarea)
    if (!taskToEdit) {
      handleReset();
    }
  };

  /**
   * Limpia el formulario
   */
  const handleReset = () => {
    setTitle('');
    setDescription('');
    setCompleted(false);
  };

  /**
   * Maneja la cancelación (modo edición)
   */
  const handleCancel = () => {
    handleReset();
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className="card fade-in">
      <h2 className="mb-4">
        {taskToEdit ? 'Editar Tarea' : 'Nueva Tarea'}
      </h2>

      {/* 
        Formulario HTML
        onSubmit: manejador del evento submit
      */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Campo de Título */}
        <div>
          <label 
            htmlFor="title" 
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Título *
          </label>
          <input
            id="title"
            type="text"
            className="input-field"
            placeholder="Ej: Comprar leche"
            value={title}
            // onChange: se ejecuta cada vez que el input cambia
            // e.target.value contiene el nuevo valor
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength="200"
          />
        </div>

        {/* Campo de Descripción */}
        <div>
          <label 
            htmlFor="description" 
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Descripción
          </label>
          <textarea
            id="description"
            className="textarea-field"
            placeholder="Descripción detallada (opcional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
            maxLength="1000"
          />
          <p className="text-xs text-gray-500 mt-1">
            {description.length}/1000 caracteres
          </p>
        </div>

        {/* Checkbox de Completado */}
        <div className="flex items-center">
          <input
            id="completed"
            type="checkbox"
            className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          <label 
            htmlFor="completed" 
            className="ml-2 text-sm font-medium text-gray-700"
          >
            Marcar como completada
          </label>
        </div>

        {/* Botones */}
        <div className="flex gap-3">
          <button
            type="submit"
            className="btn-primary flex-1"
          >
            {taskToEdit ? 'Guardar Cambios' : 'Crear Tarea'}
          </button>

          {/* Mostrar botón cancelar solo en modo edición */}
          {taskToEdit && (
            <button
              type="button"
              onClick={handleCancel}
              className="btn-secondary flex-1"
            >
              Cancelar
            </button>
          )}

          {/* Mostrar botón limpiar solo en modo creación */}
          {!taskToEdit && (
            <button
              type="button"
              onClick={handleReset}
              className="btn-secondary"
            >
              Limpiar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default TaskForm;
