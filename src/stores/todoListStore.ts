import type { TodoItem } from '@/components/todo-item.vue'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTodoListStore = defineStore('todoListStore', () => {
  let id = 0
  const todoList = ref<TodoItem[]>([])

  function addTodoItem (label: string) {
    todoList.value = [
      ...todoList.value,
      {
        id: ++id,
        isChecked: false,
        label
      }
    ]
  }

  function deleteTodoItem (id: number) {
    todoList.value = todoList.value.filter(todoItem => todoItem.id !== id)
  }

  function updateTodoItem (id: number, itemUpdated: Partial<TodoItem>) {
    todoList.value = todoList.value.map(item => {
      if (item.id === id) { return { ...item, ...itemUpdated } }
      return item
    })
  }

  return {
    todoList,
    addTodoItem,
    deleteTodoItem,
    updateTodoItem
  }
})
