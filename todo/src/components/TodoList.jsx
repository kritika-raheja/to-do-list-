function TodoList({ todos, onDelete }) {
  if (todos.length === 0) {
    return <p className="empty">No todos yet. Add one above! 🚀</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map(function (todo) {
        return (
          <li key={todo.id}>
            <span>{todo.text}</span>
            <button
              className="delete-btn"
              onClick={function () {
                onDelete(todo.id);
              }}
            >
              Delete
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default TodoList;