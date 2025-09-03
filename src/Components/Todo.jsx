import React, { useState, useContext } from "react";
import "../App.css";
import { ThemeContext } from "../ThemeContext";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const {theme} =useContext(ThemeContext);
  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, {text: input,completed:false}]);
      setInput("");
    }
  };
  const deleteTask = (index) => {
    setTasks(tasks.filter((task, i) => i !== index));
  };
  const toggle=(key)=>{
    const newtask=[...tasks];
    newtask[key].completed= !newtask[key].completed;
    setTasks(newtask);
  }
  return (
    <div className="todo-container "style={{boxShadow: '3px 7px 10px rgba(0, 0, 0.1, 0.5'}}>
      <h1 style={{color:'black'}}>To-Do List</h1>
      <div className="input-area">
        <input
          type="text"
          placeholder="Add a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}  >
            <span className={task.completed?'completed':'notcompleted'} onClick={()=>{toggle(index)}} >{task.text.trim()}</span>
            <button style={{ textDecorationLine:'none'}}onClick={() => deleteTask(index)} >Del</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;