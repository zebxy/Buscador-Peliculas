// Capa de acceso a datos: aquí vive TODO el consumo asíncrono.
// Los componentes no saben de dónde vienen los datos, solo llaman a esta función.

const URL_DATOS = `${import.meta.env.BASE_URL}data/catalogo.json`

// Promesa que se resuelve después de "ms" milisegundos (simula latencia de red)
const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Obtiene el catálogo de películas y series desde el archivo JSON servido por Vite.
 * @param {Object} opciones
 * @param {boolean} opciones.simularError  fuerza un fallo para mostrar el estado de error
 * @param {boolean} opciones.simularVacio  devuelve una lista vacía para mostrar el estado sin datos
 * @param {number}  opciones.retardo       milisegundos de espera artificial
 */
export async function obtenerCatalogo({ simularError = false, simularVacio = false, retardo = 1200 } = {}) {
  await esperar(retardo)

  if (simularError) {
    throw new Error('No se pudo conectar con el servidor.')
  }

  const respuesta = await fetch(URL_DATOS)

  if (!respuesta.ok) {
    throw new Error(`El servidor respondió con el código ${respuesta.status}.`)
  }

  const datos = await respuesta.json()
  return simularVacio ? [] : datos
}
