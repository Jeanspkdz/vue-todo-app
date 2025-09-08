<template>
  <div class="todo-app-add-item">
    <input type="input" class="todo-app-add-item__input" placeholder="Add a new task" v-model="task">
    <button type="button" class="todo-app-add-item__btn-action" @click="handleAddItem">Create</button>
  </div>
  <span class="error-text" v-if="errorText.length > 0">{{ errorText }}</span>
</template>

<script setup lang="ts">
import { useTodoListStore } from '@/stores/todoListStore'
import { ref } from 'vue'

const todoListStore = useTodoListStore()
const task = ref('')
const errorText = ref('')
const handleAddItem = () => {
  if (task.value === '') {
    errorText.value = 'Please fill the input'
    return
  }
  todoListStore.addTodoItem(task.value)
  task.value = ''
  errorText.value = ''
}
</script>

<style scoped>
  .todo-app-add-item {
    border: 1px solid transparent;
    width: 100%;
    display: flex;

    &:focus-within{
      border: 1px solid #fff;
    }
  }
  .todo-app-add-item__input{
    flex: 0 0 70%;
    padding: 14px 12px;
    background-color: var(--bg-secondary);
    color: #fff;
    outline: none;
    border: none;

    &::placeholder{
      color: #ffffff56;
    }
  }

  .todo-app-add-item__btn-action{
    text-transform: uppercase;
    flex: 0 0 30%;
    padding: 14px 12px;
    color: #fff;
    background-color: hsl(299, 62%, 29%) ;
    border: none;
    outline: none;

    &:hover {
      cursor: pointer;
    }
  }

  .error-text{
    text-align: center;
    font-size: 13px;
    color: rgb(225, 97, 97);
  }
</style>
