/**
 * main.jsx - Punto de Entrada de la Aplicación React
 * 
 * Este archivo:
 * 1. Importa React y ReactDOM
 * 2. Importa la aplicación principal (App)
 * 3. Importa los estilos globales
 * 4. Monta la aplicación en el DOM
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

/**
 * ReactDOM.createRoot():
 * - Crea un "root" de React en el elemento con id="root"
 * - El elemento #root está definido en index.html
 * 
 * .render():
 * - Renderiza la aplicación React dentro del root
 * - <React.StrictMode> es un wrapper que ayuda a detectar problemas
 *   Solo afecta en desarrollo, no en producción
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

/**
 * ¿Qué hace React.StrictMode?
 * 
 * 1. Detecta componentes con efectos secundarios no deseados
 * 2. Advierte sobre APIs deprecadas
 * 3. Detecta side-effects inesperados
 * 4. Ejecuta efectos dos veces (solo en dev) para detectar problemas
 * 
 * Es completamente opcional pero recomendado para desarrollo.
 */
