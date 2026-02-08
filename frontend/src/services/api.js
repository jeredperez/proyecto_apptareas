/**
 * api.js - Servicio de API para comunicación con el Backend
 * 
 * Este archivo centraliza todas las llamadas HTTP al backend.
 * Usa Axios para hacer peticiones HTTP de manera más cómoda que fetch().
 * 
 * Ventajas de centralizar las llamadas API:
 * 1. Código más limpio y reutilizable
 * 2. Fácil cambiar la URL base si es necesario
 * 3. Manejo centralizado de errores
 * 4. Fácil añadir headers, autenticación, etc.
 */

import axios from 'axios';

// URL base del backend
// En desarrollo: http://localhost:8000/api
// En producción: cambiar a la URL de tu servidor
const API_BASE_URL = 'http://localhost:8000/api';

// Crear instancia de axios con configuración base
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // timeout: tiempo máximo de espera para una petición (en ms)
  timeout: 10000,
});

// Interceptor de respuestas para manejo centralizado de errores
apiClient.interceptors.response.use(
  (response) => response, // Si la respuesta es exitosa, simplemente la devuelve
  (error) => {
    // Manejo de errores
    if (error.response) {
      // El servidor respondió con un código de error (4xx, 5xx)
      console.error('Error de respuesta:', error.response.data);
      console.error('Código de estado:', error.response.status);
    } else if (error.request) {
      // La petición se hizo pero no hubo respuesta
      console.error('No hay respuesta del servidor:', error.request);
    } else {
      // Algo salió mal al configurar la petición
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * Servicio de API para Tareas
 */
const taskService = {
  /**
   * Obtener todas las tareas
   * 
   * @param {Object} params - Parámetros de consulta (opcional)
   * @param {number} params.skip - Número de tareas a saltar (paginación)
   * @param {number} params.limit - Número máximo de tareas
   * @param {boolean} params.completed - Filtrar por estado
   * @returns {Promise} Promesa con la respuesta
   * 
   * Ejemplo de uso:
   * const { data } = await taskService.getAllTasks({ completed: false });
   * console.log(data.tasks); // Array de tareas
   */
  getAllTasks: async (params = {}) => {
    try {
      // axios.get() hace una petición GET
      // params se convierten automáticamente en query string (?skip=0&limit=10)
      const response = await apiClient.get('/tasks/', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Obtener una tarea específica por ID
   * 
   * @param {number} taskId - ID de la tarea
   * @returns {Promise} Promesa con la tarea
   * 
   * Ejemplo de uso:
   * const task = await taskService.getTask(1);
   */
  getTask: async (taskId) => {
    try {
      const response = await apiClient.get(`/tasks/${taskId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Crear una nueva tarea
   * 
   * @param {Object} taskData - Datos de la tarea
   * @param {string} taskData.title - Título de la tarea (requerido)
   * @param {string} taskData.description - Descripción (opcional)
   * @param {boolean} taskData.completed - Estado (opcional, por defecto false)
   * @returns {Promise} Promesa con la tarea creada
   * 
   * Ejemplo de uso:
   * const newTask = await taskService.createTask({
   *   title: "Estudiar React",
   *   description: "Completar tutorial",
   *   completed: false
   * });
   */
  createTask: async (taskData) => {
    try {
      // axios.post() hace una petición POST
      // taskData se envía como JSON en el body
      const response = await apiClient.post('/tasks/', taskData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Actualizar una tarea existente
   * 
   * @param {number} taskId - ID de la tarea
   * @param {Object} taskData - Datos a actualizar (puede ser parcial)
   * @returns {Promise} Promesa con la tarea actualizada
   * 
   * Ejemplo de uso:
   * const updated = await taskService.updateTask(1, { completed: true });
   */
  updateTask: async (taskId, taskData) => {
    try {
      // axios.put() hace una petición PUT
      const response = await apiClient.put(`/tasks/${taskId}`, taskData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Eliminar una tarea
   * 
   * @param {number} taskId - ID de la tarea a eliminar
   * @returns {Promise} Promesa vacía
   * 
   * Ejemplo de uso:
   * await taskService.deleteTask(1);
   */
  deleteTask: async (taskId) => {
    try {
      // axios.delete() hace una petición DELETE
      // 204 No Content no devuelve datos, solo confirma el éxito
      await apiClient.delete(`/tasks/${taskId}`);
    } catch (error) {
      throw error;
    }
  },
};

// Exportar el servicio para usarlo en los componentes
export default taskService;
