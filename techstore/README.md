# TechStore - Tienda Virtual de Tecnología

## Nombre del Proyecto
Desarrollo de una Tienda Virtual de Tecnología (TechStore)

## Integrantes
- [Tu Nombre / Tu Compañero]

## Objetivo
Desarrollar una aplicación web responsiva que represente el sitio principal de TechStore utilizando React, Node.js, Express y MongoDB. El objetivo es aplicar buenas prácticas de programación, comprender la estructura de componentes, el uso de hooks (`useState`, `useEffect`), y conectar exitosamente el Frontend con una API RESTful y una base de datos local.

## Tecnologías Utilizadas
### Frontend
- **React 18** (Inicializado con Vite)
- **CSS3** (Estilos globales y responsivos)
- **HTML5**
- **JavaScript ES6**

### Backend y Base de Datos
- **Node.js**
- **Express.js**
- **MongoDB** (Local)
- **Mongoose** (Modelado de datos)

### Herramientas de Desarrollo
- **Visual Studio Code**
- **Git y GitHub**

## Estructura del Proyecto
El proyecto se divide en dos grandes carpetas: Frontend y Backend.
```
techstore/
├── backend/
│   ├── models/
│   │   └── Producto.js       # Modelo de MongoDB para productos
│   ├── package.json
│   ├── seed.js               # Script para poblar la BD
│   └── server.js             # Servidor Express y endpoints
├── src/
│   ├── assets/               # Imágenes y recursos estáticos
│   ├── components/           # Componentes de React (Navbar, Banner, etc.)
│   ├── data/                 # Archivo JSON (productos.json) para carga inicial
│   ├── App.css               # Estilos principales de layout
│   ├── App.jsx               # Componente principal y lógica de estados
│   ├── index.css             # Estilos globales y variables
│   └── main.jsx              # Punto de entrada de React
├── IA_UTILIZADA.md           # Registro del uso de IA
├── package.json              # Dependencias del Frontend
└── README.md                 # Documentación del proyecto
```

## Instrucciones de Instalación y Ejecución

Para ejecutar este proyecto en tu entorno local, sigue los siguientes pasos:

### 1. Clonar el repositorio
```bash
git clone [URL_DE_TU_REPOSITORIO]
cd techstore
```

### 2. Levantar la Base de Datos y Backend
Asegúrate de tener instalado y ejecutándose **MongoDB Community Server**.
Abre una terminal y ejecuta:
```bash
cd backend
npm install
node seed.js    # Poblar la BD (Solo la primera vez)
node server.js  # Iniciar servidor Express (Puerto 5000)
```

### 3. Levantar el Frontend (React)
Abre otra pestaña en la terminal y ejecuta:
```bash
# Estando en la carpeta raíz (techstore)
npm install
npm run dev     # Iniciar servidor de Vite (Puerto 5173)
```

## Dificultades Encontradas
- **Configuración de Mongoose:** Las opciones deprecadas como `useNewUrlParser` generaban conflictos con las versiones recientes de MongoDB, lo cual requirió revisar la documentación oficial y adaptar la conexión.
- **Flujo de estados (useState y props):** Pasar el contador de productos del componente `App` hacia el componente `Cart` (que está dentro del `Header`) requirió estructurar cuidadosamente el árbol de componentes.

## Conclusiones
El desarrollo del proyecto TechStore permitió integrar exitosamente los conocimientos adquiridos a lo largo del curso de Programación Front-End, logrando construir una arquitectura "Full-Stack" básica (MERN). La modularidad de React facilita el mantenimiento del código, mientras que Express y MongoDB permiten independizar la lógica de datos, logrando una aplicación robusta, dinámica y con una interfaz muy atractiva y moderna.
