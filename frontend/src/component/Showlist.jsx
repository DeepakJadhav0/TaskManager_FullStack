import { FaEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import api from "../api/api.config";

export default function Showlist({userTask , setUserTask ,onUpdate , setOnUpdate}) {

    async function deleteTask(id){
    const response = await api.delete(`/delete/${id}`);
    setUserTask(response.data.task);
  }

  async function DeleteAll(){
    await api.get("/deleteall")
    setUserTask([])
  }

  function handelEdit(id){
    const selectforedit = userTask.find((task)=> task.id === id)
    setOnUpdate(selectforedit)
  }


  return (
    <div className="bg-gray-50 rounded-sm m-4 p-4 w-3/4 ">
      <div className="border-b-2 bg-white  border-gray-200 m-2 flex p-3 justify-between items-center">
        <p className="text-xl text-gray-800">
            Task  <span className="bg-gray-300 p-0.5 rounded-full">{userTask.length}</span>
        </p>
        <button onClick={DeleteAll} className="bg-blue-500 p-1 text-white rounded-sm "> Clear All </button>
      </div>
  
  <div className="flex gap-7 flex-wrap w-full mt-7 ">
    {userTask.map((task)=> {
     return ( 
          <li key={task.id} className="bg-white p-4  list-none w-72 border-l-4 rounded-l-md border-red-500 hover:bg-gray-50">
            <div className="flex justify-between p-1">
            <p className="pr-9 ">{task.task}</p>
            <div>
                    <button>< FaEdit onClick={()=> handelEdit(task.id)} className="text-blue-600 text-xl mr-1"/></button>
                    <button> <RiDeleteBin6Line onClick={ () => deleteTask(task.id)} className="text-red-600 text-xl"/> </button>
            </div>
            </div>
          <p className="text-gray-500 text-sm p-1 font-bold">{task.time}</p>
          </li>
 )
    })}
          </div>
 
    </div>
  )
}
 