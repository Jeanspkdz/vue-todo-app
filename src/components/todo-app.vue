<template>
  <main>
    <TodoAppHeader />
    <TodoAppAddItem/>
    <TodoAppItemsList/>
  </main>
</template>

<script setup lang="ts">
import TodoAppAddItem from './todo-app-add-item.vue'
import TodoAppHeader from './todo-app-header.vue'
import TodoAppItemsList from './todo-app-items-list.vue'

</script>

<style>
:root {
  --bg-primary: hsl(231, 26%, 16%);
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

button, input[type="button"] {
  border: none;
  outline: none;

  &:hover {
    cursor: pointer;
  }
}

html {
  background-color: var(--bg-primary);
  min-height: 100dvh;
  width: 100dvw;
  color: #ffff;
  display: grid;
  place-content: center;
}

main {
  width: 100%;
  min-width: 400px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
