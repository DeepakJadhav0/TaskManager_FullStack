import {  useState } from "react";
import Addlist from "./component/Addlist";
import Header from "./component/Header";
import Showlist from "./component/Showlist";
import api from "./api/api.config";


function App() {

  async function fetchTask() {
    const response = await api.get("/all")
    setUserTask(response.data.task)
  }

  useState(()=>{
    fetchTask()

    console.log("Data Fetched")
  })
  const [userTask , setUserTask] = useState([])

  const [onUpdate , setOnUpdate] = useState(null)

  return (
    <div className="App min-h-screen flex flex-col items-center">
      <Header />
      <Addlist userTask={userTask} setOnUpdate={setOnUpdate} onUpdate={onUpdate} setUserTask={setUserTask}/>
      <Showlist userTask={userTask}  setOnUpdate={setOnUpdate} onUpdate={onUpdate}  setUserTask={setUserTask}/>
    </div>
  );
}

export default App;
