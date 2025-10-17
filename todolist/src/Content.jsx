import React, { useState } from "react";
import './content.css'
import { FaTrashCan } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { IoIosAdd } from "react-icons/io";

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  function handleTasks() {
    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = task;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, task]);
    }
    setTask("");
    console.log(tasks);
  }

  function deleteTasks(indexToDelete) {
    setTasks(tasks.filter((task, index) => index !== indexToDelete));
  }

  function editTasks(indexToEdit) {
    setTask(tasks[indexToEdit]);
    setEditIndex(indexToEdit);
  }

  return (
    <div className="cont">
      <div>
        <input
          className="inp"
          type="text"
          value={task}
          onChange={(event) => setTask(event.target.value)}
          placeholder="Enter your task"
        />
        <button className="badbut" onClick={handleTasks}>
    <IoIosAdd />

        </button>
      </div>

      <h2 className="yike2">Your Tasks</h2>

      <div>
        <ul className="list">
          {tasks.map((task, index) => (
            <div style={{ display: "flex" }} key={index}>
              <input className="check" type="checkbox" />
              <li className="task">{task}</li>
              <button className="addbut" onClick={() => deleteTasks(index)}><FaTrashCan /></button>
              <button className="addbut" onClick={() => editTasks(index)}><FaEdit /></button>
            </div>
          ))}
        </ul>
      </div>
    </div>
  );
}
