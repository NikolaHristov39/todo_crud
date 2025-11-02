import { useEffect, useState } from 'react'
import './App.css'
import supabase from './supabase-client'

function App() {
  
  const [todoList, setTodoList] = useState([])
  const [newTodo, setNewTodo] = useState("")

  useEffect(() => {
    fetchTodos();
  }, [])

  const fetchTodos = async () => {
    const { data, error} = await supabase.from("TodoList").select("*")

    if(error){
      console.log("Error fetching: ", error);
    } else {
      setTodoList(data);
    }
  }

  const addTodo = async () => {
    const newTodoData = {
      name: newTodo,
      isCompleted: false,
    }
    const {data, error} = await supabase
    .from("TodoList")
    .insert([newTodoData])
    .select()
    .single()

    if(error){
      console.log("Error was: ", error);
    } else {
      setTodoList((prev) => [...prev, data]);
      setNewTodo("");
    }
  }

  const CompleteTask = async (id, isCompleted) => {
    const {data, error} = await supabase
    .from("TodoList")
    .update({isCompleted: !isCompleted})
    .eq("id", id)

    if(error){
      console.log("Error toggle: ", error)
    } else {
      const updatedTodoList = todoList.map((todo) => todo.id === id ? {...todo, isCompleted: !isCompleted} : todo)
      setTodoList(updatedTodoList)
    }

  }

  const DeleteTask = async (id) => {
    const {data, error} = await supabase
    .from("TodoList")
    .delete()
    .eq("id", id)

    if(error){
      console.log("Error delete: ", error)
    } else {
     setTodoList((prev) => prev.filter((todo) => todo.id !== id))
    }
  }

  return (
    <div>
      <h1>To Do List</h1>
      <div>
        <input type="text" placeholder='New To Do ...' value={newTodo} onChange={(e) => setNewTodo(e.target.value)}/>
        <button onClick={addTodo}>Add To Do</button>
      </div>
      <ul>
        {todoList.map((todo) => (
          <li key={todo.id}>
            <p>{todo.name}</p>
            <button onClick={() => CompleteTask(todo.id, todo.isCompleted)}> {todo.isCompleted ? "Undo" : "Complete Task"} </button>
            <button onClick={() => DeleteTask(todo.id)}> Delete Task</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
