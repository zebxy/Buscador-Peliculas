<script setup>
import { onMounted, onUnmounted } from 'vue'

defineProps({
  titulo: { type: Object, required: true },
})
const emit = defineEmits(['cerrar'])

function alPresionarTecla(evento) {
  if (evento.key === 'Escape') emit('cerrar')
}

// Ciclo de vida: al abrir el modal se escucha el teclado; al cerrarlo se deja de escuchar
onMounted(() => document.addEventListener('keydown', alPresionarTecla))
onUnmounted(() => document.removeEventListener('keydown', alPresionarTecla))
</script>

<template>
  <div class="modal" @click.self="emit('cerrar')">
    <article class="modal__caja" role="dialog" aria-modal="true" :aria-label="`Detalle de ${titulo.titulo}`">
      <header class="modal__cabecera">
        <h2>{{ titulo.titulo }}</h2>
        <button type="button" class="boton boton--texto" @click="emit('cerrar')" aria-label="Cerrar detalle">Cerrar</button>
      </header>

      <p class="tarjeta__meta">{{ titulo.tipo }} · {{ titulo.anio }} · {{ titulo.genero }} · {{ titulo.duracion }}</p>
      <p class="tarjeta__nota">★ {{ titulo.calificacion.toFixed(1) }} / 10</p>
      <p class="modal__sinopsis">{{ titulo.sinopsis }}</p>

      <dl class="modal__datos">
        <div>
          <dt>{{ titulo.tipo === 'Serie' ? 'Creadores' : 'Director' }}</dt>
          <dd>{{ titulo.director }}</dd>
        </div>
        <div>
          <dt>Reparto</dt>
          <dd>
            <ul>
              <li v-for="actor in titulo.reparto" :key="actor">{{ actor }}</li>
            </ul>
          </dd>
        </div>
      </dl>
    </article>
  </div>
</template>
