<template>
  <article class="todo-item">
    <input type="checkbox" :checked="isChecked" class="todo-item__check">
    <p class="todo-item__label">{{ label }}</p>
    <button type="button" class="todo-item__btn-delete">
      <Trash2  :size="15" />
    </button>

  </article>
</template>

<script setup lang="ts">
import { Trash2 } from 'lucide-vue-next'

export type TodoItemProps = {
  isChecked: TodoItem['isChecked'],
  label: TodoItem['label']
}
export type TodoItem = {
  id: number,
  isChecked: boolean,
  label: string
}

const props = defineProps<TodoItemProps>()
console.log(props)

</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  border-radius: 8px;
  padding: 8px;
  background-color: var(--bg-secondary);
}

.todo-item__check {
  accent-color: var(--bg-primary);
}

.todo-item__label {
  margin-left: 4px;
}

.todo-item__btn-delete {
  display: flex;
  padding: 4px;
  border-radius: 8px;
  outline: none;
  border: none;
  margin-left: auto;
}
</style>
