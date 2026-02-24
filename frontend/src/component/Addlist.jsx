
import { useState } from "react";
import api from "../api/api.config";

export default function Addlist({ userTask, setUserTask, setOnUpdate, onUpdate }) {
  const [userInput, setInput] = useState("");

  async function sendEdit(id, task) {
    const response = await api.patch(
      `/update/${id}`,
      { task }
    );
    setUserTask(response.data.task);
  }

async function addTask(task) {
  try {
    const response = await api.post("/add", { task });

    setUserTask(response.data.task);
  } catch (error) {
    console.error("Error adding task:", error.response?.data || error.message);
  }
}

  function handelAdd(e) {
    e.preventDefault();

    if (onUpdate) {
      sendEdit(onUpdate.id, onUpdate.task);
      setOnUpdate(null);
    } else {
      addTask(userInput);
      setInput("");
    }
  }

  const handleInputChange = (e) => {
    const value = e.target.value;

    if (onUpdate) {
      setOnUpdate({ ...onUpdate, task: value });
    } else {
      setInput(value);
    }
  };

  return (
    <div className="bg-gray-50 p-3 mt-12 rounded-sm">
      <form onSubmit={handelAdd}>
        <input
          className="p-2 w-80 rounded-md focus:outline-none"
          autoComplete="off"
          name="task"
          value={onUpdate ? onUpdate.task : userInput}
          onChange={handleInputChange}
          type="text"
          placeholder="add task"
        />
        <button className="bg-green-500 focus:outline-none p-2 rounded-md px-3 text-white hover:bg-green-600">
          {onUpdate ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
}