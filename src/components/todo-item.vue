<template>
  <article class="todo-item">
    <input :type="isChecked ? 'checkbox' : 'button'" class="todo-item__check" @click="handleToggleCheckItem"
      :checked="isChecked">
    <p class="todo-item__label" :class="{ completed: isChecked }">{{ label }}</p>
    <button type="button" class="todo-item__btn-delete" @click="handleDeleteItem">
      <Trash2 :size="15" />
    </button>

  </article>
</template>

<script setup lang="ts">
import { useTodoListStore } from '@/stores/todoListStore'
import { Trash2 } from 'lucide-vue-next'

export type TodoItemProps = {
  isChecked: TodoItem['isChecked'],
  label: TodoItem['label']
  id: TodoItem['id']
}
export type TodoItem = {
  id: number,
  isChecked: boolean,
  label: string
}

const props = defineProps<TodoItemProps>()
const todoListStore = useTodoListStore()

const handleDeleteItem = () => {
  todoListStore.deleteTodoItem(props.id)
}
const handleToggleCheckItem = () => {
  todoListStore.updateTodoItem(props.id, { isChecked: !props.isChecked })
}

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
  cursor: pointer;
  accent-color: hsl(297, 58%, 46%);
  background-color: var(--bg-primary);
  aspect-ratio: 1/1;
  width: 16px;
}

.todo-item__label {
  margin-left: 8px;

  &.completed {
    text-decoration: line-through;
  }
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
