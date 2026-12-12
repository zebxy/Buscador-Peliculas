import { ref, onMounted } from 'vue'
import { obtenerCatalogo } from '../services/catalogoService'

// Composable: encapsula el estado reactivo de la carga de datos.
// Estados posibles: cargando, error, sin datos (catalogo vacío) y datos cargados.
export function useCatalogo() {
  const catalogo = ref([])
  const cargando = ref(false)
  const error = ref(null)

  async function cargar(opciones = {}) {
    cargando.value = true
    error.value = null
    try {
      catalogo.value = await obtenerCatalogo(opciones)
    } catch (e) {
      catalogo.value = []
      error.value = e.message
    } finally {
      cargando.value = false
    }
  }

  // Ciclo de vida: cuando el componente se monta, se piden los datos
  onMounted(() => cargar())

  return { catalogo, cargando, error, cargar }
}
