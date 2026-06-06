import { useState, useEffect } from 'react'

import './App.css'

function App() {

  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);



  useEffect(() => {
    fetchTodos();
  }, []);


  const fetchTodos = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/todos");
      const data = await response.json();
      setTodos(data);
    } catch (err) {
      console.log(err)
    }
  };


  const addTodo = async () => {
    if (title.trim() === "") return;

    try {
      const response = await fetch("http://localhost:5000/api/todos", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          title: title
        }),
      });
      const data = await response.json();
      fetchTodos();
      setTitle("");
    } catch (err) {
      console.log(err);
    }
  }






  const updateTodo = async (id) => {
    if (title.trim() === "") return;

    try {
      await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title }),
      });

      setTitle("");
      setEditingId(null);
      fetchTodos();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteTodo = async (id) => {


    try {
      const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      fetchTodos();
    } catch (err) {
      console.log(err)
    }
  }

  const editTodo = (todo) => {
    setTitle(todo.title);
    setEditingId(todo._id);
  };


  return (
    <div className="container">
      <h1>Todo App</h1>

      <div className="input-box">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What's on your mind?"
        />

        <button
          onClick={() =>
            editingId
              ? updateTodo(editingId)
              : addTodo()
          }
        >
          {editingId ? "Update Todo" : "Add Todo"}
        </button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo._id} className="todo-item">
            <span className="todo-title">
              {todo.title}
            </span>

            <div className="actions">
              <button
                className="edit-btn"
                onClick={() => editTodo(todo)}
              >
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => {
                  if (window.confirm("Delete this todo?")) {
                    deleteTodo(todo._id);
                  }
                }}
              >
                Delete
              </button>

            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
