import { useState } from 'react'
import './App.css'

export default function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  return (
    <div className="app">
      <h1>📝 To-Do List</h1>

      <div className="input-area">
        <input
          value={input}
          placeholder="Add task..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && input.trim() &&
            (setTodos([...todos, { id: Date.now(), text: input }]), setInput(''))
          }
        />

        <button onClick={() => {
          if (!input.trim()) return
          setTodos([...todos, { id: Date.now(), text: input }])
          setInput('')
        }}>
          Add
        </button>
      </div>

      {todos.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        <ul>
          {todos.map(t => (
            <li key={t.id}>
              {t.text}
              <button onClick={() =>
                setTodos(todos.filter(x => x.id !== t.id))
              }>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}