<template>
  <main>
    <TodoAppHeader />
    <TodoAppAddItem/>
  </main>
</template>

<script setup lang="ts">
import TodoAppAddItem from './todo-app-add-item.vue'
import TodoAppHeader from './todo-app-header.vue'

</script>

<style>
:root {
  --bg-secondary: hsl(236, 26%, 43%)
}

*,
*::after,
*::before {
  padding: 0px;
  margin: 0px;
  list-style: none;
  box-sizing: border-box;
}

html {
  background-color: hsl(231, 26%, 16%);
  min-height: 100dvh;
  width: 100dvw;
  color: #ffff;
  display: grid;
  place-content: center;
}

main {
  width: 100%;
  min-width: 400px;
  border: 1px solid var(--bg-secondary);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
