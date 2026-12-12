# Buscador de películas y series

Aplicación web hecha con **Vue 3 + Vite** para la habilitación de *Desarrollo de Aplicaciones Web y Sistemas Operativos*. Muestra un catálogo de películas y series que se carga de forma asíncrona desde un archivo JSON, con búsqueda, filtros y una ventana de detalle.

- **Autor:** Sebastián (Ingeniería de Sistemas, UFPSO)
- **Docente:** José Janer Barbosa León
- **Repositorio:** `https://github.com/zebxy/Buscador-Peliculas`
- **Despliegue:** `https://buscador-peliculas-sebastian.netlify.app`

## Tecnologías

- Vue 3 (Composition API, `<script setup>`)
- Vite 6
- JavaScript (ES modules), `fetch` + `async/await`
- HTML semántico y CSS responsive (sin librerías externas)

## Instalación y ejecución

Requisitos: Node.js 18 o superior.

```bash
npm install        # instala dependencias
npm run dev        # servidor de desarrollo en http://localhost:5173
npm run build      # genera la carpeta dist/ para publicar
npm run preview    # prueba local de la versión compilada
```

## Funcionalidades

- Catálogo en cuadrícula con 16 títulos (películas y series).
- Búsqueda por título y filtros por tipo (película o serie) y por género, combinables.
- Ventana de detalle con sinopsis, director o creadores, reparto, duración y calificación (se cierra con el botón, haciendo clic fuera o con la tecla Escape).
- Estados de la interfaz: **cargando**, **error**, **sin datos** y **datos cargados**, además del mensaje cuando la búsqueda no encuentra nada.
- Botón "Actualizar catálogo" para volver a consultar la fuente.
- "Modo de prueba" para mostrar el estado de error y el estado sin datos durante la sustentación.
- Diseño responsive y accesible (roles ARIA, foco visible, etiquetas en formularios).

## Consumo asíncrono

El archivo `src/services/catalogoService.js` contiene la función `obtenerCatalogo()`:

1. Espera un tiempo corto (simula la latencia de una red real).
2. Hace `fetch` a `public/data/catalogo.json`, servido por Vite.
3. Si la respuesta no es correcta (`!respuesta.ok`) lanza un error.
4. Convierte la respuesta con `await respuesta.json()` y devuelve los datos.

El composable `src/composables/useCatalogo.js` llama a esa función dentro de `onMounted` y guarda el resultado en tres variables reactivas: `catalogo`, `cargando` y `error`. Usa `try / catch / finally` para que el estado de carga siempre termine, haya éxito o fallo.

La vista `CatalogoView.vue` usa esas variables con `v-if / v-else-if / v-else` para decidir qué mostrar.

## Estructura del proyecto

```
buscador-peliculas/
├── public/data/catalogo.json       # Datos (modelo JSON)
├── src/
│   ├── assets/styles.css           # Estilos globales y responsive
│   ├── components/
│   │   ├── MovieCard.vue           # Tarjeta de película o serie (props + emit)
│   │   ├── FilterBar.vue           # Búsqueda y filtros (v-model con nombre)
│   │   ├── DetailModal.vue         # Detalle (props + ciclo de vida)
│   │   └── StateMessage.vue        # Mensajes de carga, error y vacío (slot)
│   ├── composables/useCatalogo.js  # Estado reactivo + ciclo de vida
│   ├── services/catalogoService.js # Consumo asíncrono (fetch)
│   ├── views/CatalogoView.vue      # Vista principal
│   ├── App.vue
│   └── main.js
├── index.html
├── vite.config.js
└── package.json
```

## Modelo de datos (JSON)

```json
{
  "id": 5,
  "titulo": "Coco",
  "tipo": "Película",
  "anio": 2017,
  "genero": "Animación",
  "calificacion": 8.4,
  "duracion": "105 min",
  "director": "Lee Unkrich",
  "reparto": ["Anthony Gonzalez", "Gael García Bernal", "Benjamin Bratt"],
  "sinopsis": "Un niño con pasión por la música viaja a la Tierra de los Muertos..."
}
```

## Despliegue (Netlify, la opción más simple)

1. Subir el repositorio a GitHub.
2. En Netlify: *Add new site → Import from Git* y elegir el repositorio.
3. Comando de build: `npm run build`. Carpeta de publicación: `dist`.
4. Copiar la URL generada y pegarla arriba en este README.
