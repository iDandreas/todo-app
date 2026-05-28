<script setup lang="ts">
import { ref } from 'vue'
import { useTodos, LocalDBStorage, MemoryStorage } from './useTodos'

//const { todos, addTodo, removeTodo } = useTodos(LocalDBStorage)
const { todos, addTodo, removeTodo } = useTodos(MemoryStorage)

const newTodo = ref('')

function handleAddTodo() {
  if (!newTodo.value.trim()) return

  addTodo(newTodo.value)

  newTodo.value = ''
}
</script>

<template>
  <div>
    <h1>Todo List</h1>

    <input v-model="newTodo" placeholder="Enter todo" />

    <button @click="handleAddTodo">
      Add
    </button>

    <ul>
      <li v-for="todo in todos" :key="todo.id">
        {{ todo.text }}

        <button @click="removeTodo(todo.id)">
          Remove
        </button>
      </li>
    </ul>
  </div>
</template>