import { ref, watch } from 'vue'

export interface Todo {
  id: string
  text: string
}

export interface StorageProvider {
  load(): Todo[]
  save(todos: Todo[]): void
}

export const MemoryStorage: StorageProvider = {
  load() {
    return []
  },

  save(todos: Todo[]) {
    console.log('Saved in memory', todos)
  }
}

export const LocalDBStorage: StorageProvider = {
  load() {
    const data = localStorage.getItem('todos')
    return data ? JSON.parse(data) : []
  },

  save(todos: Todo[]) {
    localStorage.setItem('todos', JSON.stringify(todos))
  }
}

export function useTodos(storage: StorageProvider) {
  const todos = ref<Todo[]>(storage.load())

  function addTodo(text: string) {
    todos.value.push({
      id: crypto.randomUUID(),
      text
    })
  }

  function removeTodo(id: string) {
    todos.value = todos.value.filter(todo => todo.id !== id)
  }

  watch(
    todos,
    () => {
      storage.save(todos.value)
    },
    { deep: true }
  )

  return {
    todos,
    addTodo,
    removeTodo
  }
}