<script setup>
import { ref, computed, watch } from 'vue'
import { useCatalogo } from '../composables/useCatalogo'
import FilterBar from '../components/FilterBar.vue'
import MovieCard from '../components/MovieCard.vue'
import DetailModal from '../components/DetailModal.vue'
import StateMessage from '../components/StateMessage.vue'

const { catalogo, cargando, error, cargar } = useCatalogo()

// Estado de los filtros (reactivo)
const busqueda = ref('')
const genero = ref('')
const tipo = ref('')

// Título seleccionado para el modal (null = modal cerrado)
const seleccionado = ref(null)

// Modo de prueba para demostrar los estados en la sustentación
const modo = ref('normal') // normal | error | vacio

const generos = computed(() => [...new Set(catalogo.value.map((t) => t.genero))].sort())

// Los filtros se aplican en la interfaz, sin volver a pedir datos
const filtrados = computed(() =>
  catalogo.value.filter((t) => {
    const coincideTexto = t.titulo.toLowerCase().includes(busqueda.value.trim().toLowerCase())
    const coincideGenero = !genero.value || t.genero === genero.value
    const coincideTipo = !tipo.value || t.tipo === tipo.value
    return coincideTexto && coincideGenero && coincideTipo
  })
)

function limpiarFiltros() {
  busqueda.value = ''
  genero.value = ''
  tipo.value = ''
}

function actualizar() {
  cargar({ simularError: modo.value === 'error', simularVacio: modo.value === 'vacio' })
}

// Al cambiar el modo de prueba se vuelve a consultar
watch(modo, actualizar)
</script>

<template>
  <div class="pagina">
    <header class="encabezado">
      <div>
        <h1>Buscador de películas y series</h1>
        <p class="encabezado__sub">Busca por título, filtra por género y consulta el detalle de cada una.</p>
      </div>
      <div class="encabezado__acciones">
        <label class="campo">
          <span>Modo de prueba</span>
          <select v-model="modo">
            <option value="normal">Datos normales</option>
            <option value="error">Simular error</option>
            <option value="vacio">Simular sin datos</option>
          </select>
        </label>
        <button type="button" class="boton" :disabled="cargando" @click="actualizar">
          {{ cargando ? 'Actualizando…' : 'Actualizar catálogo' }}
        </button>
      </div>
    </header>

    <main>
      <!-- Estado 1: cargando -->
      <StateMessage v-if="cargando" tipo="cargando" titulo="Cargando catálogo…" detalle="Estamos consultando los datos." />

      <!-- Estado 2: error -->
      <StateMessage v-else-if="error" tipo="error" titulo="No pudimos cargar el catálogo" :detalle="error">
        <button type="button" class="boton" @click="actualizar">Intentar de nuevo</button>
      </StateMessage>

      <!-- Estado 3: la fuente de datos respondió, pero sin títulos -->
      <StateMessage v-else-if="catalogo.length === 0" tipo="vacio" titulo="El catálogo está vacío" detalle="Cuando se agreguen películas o series, aparecerán aquí.">
        <button type="button" class="boton" @click="modo = 'normal'">Ver catálogo de ejemplo</button>
      </StateMessage>

      <!-- Estado 4: datos cargados -->
      <template v-else>
        <FilterBar
          v-model:busqueda="busqueda"
          v-model:genero="genero"
          v-model:tipo="tipo"
          :generos="generos"
          @limpiar="limpiarFiltros"
        />

        <p class="resultados" aria-live="polite">Mostrando {{ filtrados.length }} de {{ catalogo.length }} títulos</p>

        <section v-if="filtrados.length" class="grid" aria-label="Catálogo">
          <MovieCard v-for="t in filtrados" :key="t.id" :titulo="t" @ver-detalle="seleccionado = $event" />
        </section>

        <StateMessage v-else tipo="vacio" titulo="No encontramos títulos con esa búsqueda" detalle="Revisa el nombre o prueba con otro género.">
          <button type="button" class="boton" @click="limpiarFiltros">Limpiar filtros</button>
        </StateMessage>
      </template>
    </main>

    <DetailModal v-if="seleccionado" :titulo="seleccionado" @cerrar="seleccionado = null" />

    <footer class="pie">Proyecto de habilitación · Desarrollo de Aplicaciones Web · Vue 3 + Vite</footer>
  </div>
</template>
