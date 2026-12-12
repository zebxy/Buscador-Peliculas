<script setup>
// Un solo componente para los tres estados de la interfaz: cargando, error y vacío.
defineProps({
  tipo: { type: String, required: true }, // cargando | error | vacio
  titulo: { type: String, required: true },
  detalle: { type: String, default: '' },
})
</script>

<template>
  <section class="mensaje" :class="`mensaje--${tipo}`" :role="tipo === 'error' ? 'alert' : 'status'">
    <span v-if="tipo === 'cargando'" class="mensaje__spinner" aria-hidden="true"></span>
    <h2 class="mensaje__titulo">{{ titulo }}</h2>
    <p v-if="detalle" class="mensaje__detalle">{{ detalle }}</p>
    <div class="mensaje__acciones">
      <slot />
    </div>
  </section>
</template>
