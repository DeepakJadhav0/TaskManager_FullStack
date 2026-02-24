import { useEffect, useState } from "react"
import head_logo from "../assists/logo.png"
import "../theme.css"

export default function Header() {
  const [theme , settheme] = useState("light");

  useEffect(()=>{
    document.documentElement.removeAttribute("class");
    document.documentElement.classList.add(theme)
  },[theme])

  const themeColor = "h-5 rounded-full w-5  hover:scale-150  "
  return (
    <header className="bg-white w-3/4 m-5 px-3 rounded-md flex items-center justify-between">
      <div className="flex items-center">
            <img src={head_logo} className="scale-150 h-20 z-0 object-contain" alt="Logo" />
            <p className="text-2xl font-mono font-bold text-gray-700">TaskFlow</p>
      </div>
       <div className="flex gap-2 duration-300 pr-3">
       <span onClick={()=>settheme("light")} className={`light ${themeColor}`}></span>
       <span onClick={()=>settheme("dark")} className={`dark ${themeColor}`}></span>
       <span onClick={()=>settheme("gOne")} className={`gOne ${themeColor}`}></span>
       <span onClick={()=>settheme("gTwo")} className={`gTwo ${themeColor}`}></span>
       <span onClick={()=>settheme("gThree")} className={`gThree ${themeColor}`}></span>
       </div>
    </header>
  )
}
