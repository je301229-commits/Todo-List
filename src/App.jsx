import { useEffect, useState } from "react";
import "./App.css";
import supabase, { isConfigured } from "./supabase-client";

function App() {
  const [todoList, setTodoList] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    if (isConfigured) fetchTodos();
  }, []);

  const fetchTodos = async () => {
    if (!isConfigured) {
      console.warn("Supabase not configured — skipping fetchTodos");
      return;
    }
    try {
      const { data, error } = await supabase.from("TodoList").select("*");
      if (error) {
        console.log("Error fetching: ", error);
      } else {
        setTodoList(data);
      }
    } catch (err) {
      console.log("Unexpected error fetching todos:", err);
    }
  };

  const addTodo = async () => {
    if (!isConfigured) {
      console.warn("Supabase not configured — cannot add todo");
      return;
    }
    const newTodoData = {
      name: newTodo,
      isCompleted: false,
    };
    try {
      const { data, error } = await supabase
        .from("TodoList")
        .insert([newTodoData])
        .select()
        .single();

      if (error) {
        console.log("Error adding todo: ", error);
      } else {
        setTodoList((prev) => [...prev, data]);
        setNewTodo("");
      }
    } catch (err) {
      console.log("Unexpected error adding todo:", err);
    }
  };

  const completeTask = async (id, isCompleted) => {
    if (!isConfigured) {
      console.warn("Supabase not configured — cannot toggle task");
      return;
    }
    try {
      const { data, error } = await supabase
        .from("TodoList")
        .update({ isCompleted: !isCompleted })
        .eq("id", id);

      if (error) {
        console.log("error toggling task: ", error);
      } else {
        const updatedTodoList = todoList.map((todo) =>
          todo.id === id ? { ...todo, isCompleted: !isCompleted } : todo
        );
        setTodoList(updatedTodoList);
      }
    } catch (err) {
      console.log("Unexpected error toggling task:", err);
    }
  };

  const deleteTask = async (id) => {
    if (!isConfigured) {
      console.warn("Supabase not configured — cannot delete task");
      return;
    }
    try {
      const { data, error } = await supabase
        .from("TodoList")
        .delete()
        .eq("id", id);

      if (error) {
        console.log("error deleting task: ", error);
      } else {
        setTodoList((prev) => prev.filter((todo) => todo.id !== id));
      }
    } catch (err) {
      console.log("Unexpected error deleting task:", err);
    }
  };

  return (
    <div>
      {!isConfigured && (
        <div style={{ padding: "1rem", background: "#fff3cd", color: "#664d03" }}>
          Supabase is not configured. Copy <strong>.env.example</strong> to <strong>.env</strong> and set
          VITE_SUPABASE_URL and VITE_SUPABASE_KEY, then restart the dev server.
        </div>
      )}
      <h1>Todo List</h1>
      <div>
        <input
          type="text"
          placeholder="New Todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          disabled={!isConfigured}
        />
        <button onClick={addTodo} disabled={!isConfigured || !newTodo.trim()}>
          Add Todo Item
        </button>
      </div>
      <ul>
        {todoList.map((todo) => (
          <li key={todo.id}>
            <p> {todo.name}</p>
            <button onClick={() => completeTask(todo.id, todo.isCompleted)} disabled={!isConfigured}>
              {todo.isCompleted ? "Undo" : "Complete Task"}
            </button>
            <button onClick={() => deleteTask(todo.id)} disabled={!isConfigured}>
              Delete Task
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
