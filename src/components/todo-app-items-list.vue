<template>
  <div v-auto-animate>
    <p v-if="isEmptyList" class="todo-list__empty-msg">
      There are no items yet
    </p>
    <template v-else>
      <ul class="todo-list todo-list--pending" v-if="itemListPending.length > 0" v-auto-animate>
        <li v-for="(item) in itemListPending" :key="item.id">
          <TodoItem :is-checked="item.isChecked" :label="item.label" :id="item.id" />
        </li>
      </ul>

      <ul class="todo-list todo-list--completed" v-if="itemListCompleted.length > 0" v-auto-animate>
        <li v-for="(item) in itemListCompleted" :key="item.id">
          <TodoItem :is-checked="item.isChecked" :label="item.label" :id="item.id" />
        </li>
      </ul>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useTodoListStore } from '@/stores/todoListStore'
import { computed } from 'vue'
import TodoItem from './todo-item.vue'
import { storeToRefs } from 'pinia'

const todoListStore = useTodoListStore()
const { todoList } = storeToRefs(todoListStore)

const isEmptyList = computed(() => todoList.value.length === 0)
const itemsListGrouped = computed(() => {
  return Object.groupBy(todoList.value, ({ isChecked }) => {
    return isChecked ? 'completed' : 'pending'
  })
})

const itemListCompleted = computed(() => itemsListGrouped.value['completed'] ?? [])
const itemListPending = computed(() => itemsListGrouped.value['pending'] ?? [])

</script>

<style scoped>
.todo-list {
  border: 1px solid var(--bg-secondary);
  padding: 12px;
}

.todo-list__empty-msg {
  text-align: center;
  font-style: italic;
}

.todo-list--completed {
  margin-top: 12px;
  border-color: #28ef67;
}

li:not(:last-child) {
  margin-bottom: 12px;
}
</style>
