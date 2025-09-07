<template>
  <ul class="todo-list todo-list--pending">
    <li v-for="(item) in itemListPending" :key="item.id">
      <TodoItem :is-checked="item.isChecked" :label="item.label" />
    </li>
  </ul>

  <ul class="todo-list todo-list--completed">
    <li v-for="(item) in itemListCompleted" :key="item.id">
      <TodoItem :is-checked="item.isChecked" :label="item.label" />
    </li>
  </ul>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import TodoItem, { type TodoItem as TodoItemEntity } from './todo-item.vue'

const itemsList = ref<TodoItemEntity[]>([
  { id: 1, isChecked: false, label: 'Test 1' },
  { id: 2, isChecked: true, label: 'Test 2' }]
)
const itemsListGrouped = computed(() => {
  return Object.groupBy(itemsList.value, ({ isChecked }) => {
    return isChecked ? 'completed' : 'pending'
  })
})

const itemListCompleted = itemsListGrouped.value['completed'] ?? []
const itemListPending = itemsListGrouped.value['pending'] ?? []

</script>

<style scoped>
.todo-list {
  border: 1px solid var(--bg-secondary);
  padding: 12px;
}
.todo-list--completed {
   border-color: #28ef67;
}

li:not(:last-child) {
  margin-bottom: 12px;
}
</style>
