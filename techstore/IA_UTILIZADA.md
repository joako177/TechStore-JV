# Documentación del Uso de IA en el Proyecto TechStore

Durante el desarrollo de esta tienda virtual, se utilizaron herramientas de Inteligencia Artificial como apoyo para estructurar el proyecto, escribir código repetitivo y corregir errores. A continuación se detalla su uso:

## Herramientas Utilizadas
| Herramienta | Uso |
|-------------|-----|
| Google DeepMind Agent / Gemini | Asistencia general paso a paso para crear la estructura Vite, componentes de React y el servidor Express con MongoDB. |
| GitHub Copilot | Autocompletado de estilos CSS, animaciones responsivas y sugerencias de sintaxis para componentes. |

## Prompts Más Relevantes Utilizados

### Prompt 1: Configuración Inicial Vite
> *"¿Cuál es el comando correcto para iniciar un proyecto React limpio utilizando Vite, sin archivos innecesarios de la plantilla original?"*
**Resultado:** La IA sugirió utilizar `npm create vite@latest techstore -- --template react` y luego una serie de comandos para limpiar la carpeta `src` de CSS innecesario, lo cual ahorró tiempo de configuración manual.

### Prompt 2: Creación de Componentes Responsivos
> *"Genera estilos CSS responsivos con Flexbox y CSS Grid para una barra de navegación (Navbar) y un catálogo de productos (ProductList) que se adapten automáticamente desde un diseño de escritorio a uno móvil, similares al mockup de referencia."*
**Resultado:** La IA generó las clases CSS necesarias (incluidas en `index.css`) utilizando media queries (`@media (min-width: 768px)`), lo que permitió estructurar rápidamente el diseño responsivo sin necesidad de usar un framework pesado de CSS.

### Prompt 3: Lógica de Carrito con `useState`
> *"Explícame cómo funciona `useState` con un ejemplo simple para un carrito de compras. Necesito que el componente Padre envíe el estado del contador a un componente Hijo (Header) usando Props."*
**Resultado:** Se me proporcionó el flujo correcto de datos unidireccional en React: tener el array del carrito en `App.jsx`, un método `agregarAlCarrito` pasado a `ProductCard`, y enviar `carrito.length` por props al componente `Header`.

### Prompt 4: Backend Node.js y MongoDB (Corrección de error)
> *"Estoy obteniendo el error 'MongoParseError: options usenewurlparser, useunifiedtopology are not supported' al intentar conectar mi backend con Mongoose. ¿Cómo lo soluciono?"*
**Resultado:** La IA identificó que las versiones recientes de Mongoose (v8+) ya no requieren pasar las opciones `useNewUrlParser` ni `useUnifiedTopology` porque vienen por defecto, y sugirió simplemente llamar a `mongoose.connect(MONGODB_URI)`. Esto solucionó instantáneamente el error en la base de datos.

## Reflexión sobre el uso de IA
El uso de la IA fue fundamental para agilizar tareas repetitivas (como escribir el array de productos JSON o las reglas básicas de CSS) y para destrabar problemas técnicos específicos (como los errores de versión de Mongoose). Sin embargo, fue necesario comprender la lógica detrás de cada sugerencia, especialmente el flujo de datos entre componentes de React, para garantizar que el proyecto cumpliera exactamente con todos los requisitos de la rúbrica y no fuera una simple copia ciega.
