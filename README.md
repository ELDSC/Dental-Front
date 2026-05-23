# 🦷 Dental-Front

¡Bienvenido al repositorio frontend de **Dental-Front**! Este proyecto es una aplicación web moderna diseñada para la gestión integral de una clínica odontológica. Proporciona una interfaz de usuario elegante, rápida y receptiva para administrar pacientes, historias clínicas, familiares y más.

## 🚀 Tecnologías Utilizadas

Este proyecto ha sido desarrollado utilizando las siguientes tecnologías:

*   **Framework:** [Angular](https://angular.dev/) (Versión 17+ con nueva sintaxis de control de flujo `@if`, `@for`).
*   **Lenguaje:** TypeScript.
*   **Estilos:** SCSS (Sass) con diseño 100% responsivo y variables globales.
*   **Iconos:** Material Symbols (Google Fonts).

## ✨ Características Principales

*   **Gestión de Pacientes:** 
    *   Creación, edición y visualización de perfiles de pacientes.
    *   Sistema de etiquetas visuales personalizadas.
*   **Filiación y Familiares:** 
    *   Registro de datos personales y asignación de familiares directos.
    *   Definición de apoderados legales.
*   **UI/UX Moderna:** 
    *   Diseño limpio con micro-interacciones.
    *   Modales personalizados, botones con estados interactivos y tablas dinámicas.
*   **Arquitectura Modular:** 
    *   Dividido en módulos funcionales (Pacientes, Filiación, Historia Clínica, Estado de Cuenta).

## 🛠️ Requisitos Previos

Asegúrate de tener instalado lo siguiente en tu entorno local:

*   [Node.js](https://nodejs.org/) (v18.x o superior recomendado).
*   [Angular CLI](https://angular.io/cli) (v17+).

## 💻 Instalación y Uso Local

Sigue estos pasos para ejecutar el proyecto en tu máquina local:

1.  **Clona el repositorio:**
    ```bash
    git clone https://github.com/ELDSC/Dental-Front.git
    cd Dental-Front
    ```

2.  **Instala las dependencias:**
    ```bash
    npm install
    ```

3.  **Ejecuta el servidor de desarrollo:**
    ```bash
    ng serve
    ```

4.  **Abre tu navegador:**
    Navega a `http://localhost:4200/`. La aplicación se recargará automáticamente si cambias cualquiera de los archivos fuente.

## 📁 Estructura del Proyecto

```text
src/
├── app/
│   ├── core/           # Modelos, guardias, interceptores y servicios globales
│   ├── features/       # Módulos de características (Pacientes, Filiación, etc.)
│   ├── layouts/        # Componentes de diseño estructural (Sidebar, Header)
│   └── shared/         # Componentes, pipes y utilidades reutilizables
├── environments/       # Variables de entorno (desarrollo y producción)
└── styles/             # Hojas de estilo globales y variables SCSS
```

---
*Desarrollado para ofrecer la mejor experiencia en la gestión odontológica.*
