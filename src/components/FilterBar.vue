<script setup>
// v-model con nombre: el padre controla el valor, este componente solo lo edita.
const busqueda = defineModel('busqueda', { default: '' })
const genero = defineModel('genero', { default: '' })
const tipo = defineModel('tipo', { default: '' })

defineProps({
  generos: { type: Array, required: true },
})

const emit = defineEmits(['limpiar'])
</script>

<template>
  <form class="filtros" role="search" @submit.prevent>
    <label class="campo campo--busqueda">
      <span>Buscar por título</span>
      <input v-model="busqueda" type="search" placeholder="Ej: Coco, Sherlock…" />
    </label>

    <label class="campo">
      <span>Tipo</span>
      <select v-model="tipo">
        <option value="">Películas y series</option>
        <option value="Película">Películas</option>
        <option value="Serie">Series</option>
      </select>
    </label>

    <label class="campo">
      <span>Género</span>
      <select v-model="genero">
        <option value="">Todos</option>
        <option v-for="g in generos" :key="g" :value="g">{{ g }}</option>
      </select>
    </label>

    <button type="button" class="boton boton--texto" @click="emit('limpiar')">Limpiar filtros</button>
  </form>
</template>
