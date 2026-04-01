const STORAGE_KEY = "todos";

// localStorage se todos lao
export function getTodos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw);
}

// Naya todo add karo
export function addTodo(todo) {
  const todos = getTodos();
  todos.push(todo);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// Todo delete karo by id
export function deleteTodo(id) {
  const todos = getTodos().filter(function (t) {
    return t.id !== id;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}