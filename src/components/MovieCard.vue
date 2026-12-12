<script setup>
import { computed } from 'vue'

const props = defineProps({
  titulo: { type: Object, required: true }, // película o serie
})
const emit = defineEmits(['ver-detalle'])

// Propiedades computadas: se recalculan solas si cambia el título
const claseGenero = computed(() =>
  props.titulo.genero.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-')
)
const inicial = computed(() => props.titulo.titulo.charAt(0))
</script>

<template>
  <article class="tarjeta">
    <div class="tarjeta__cartel" :class="`genero--${claseGenero}`" aria-hidden="true">
      <span>{{ inicial }}</span>
    </div>
    <div class="tarjeta__cuerpo">
      <h3 class="tarjeta__titulo">{{ titulo.titulo }}</h3>
      <p class="tarjeta__meta">{{ titulo.tipo }} · {{ titulo.anio }} · {{ titulo.genero }}</p>
      <p class="tarjeta__nota" :aria-label="`Calificación ${titulo.calificacion} de 10`">★ {{ titulo.calificacion.toFixed(1) }}</p>
      <button type="button" class="boton boton--pequeno" @click="emit('ver-detalle', titulo)">Ver detalle</button>
    </div>
  </article>
</template>
