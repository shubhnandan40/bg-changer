import { useState } from "react"



export function App() {
  const [color, setColor] = useState()

  return (
    <div className="w-full h-screen duration-200"
    style={{backgroundColor: color}}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-full" >
           <button 
           onClick={()=> setColor("red")}
           className="outline-none px-4 py-1 rounded-full text-white shadow-lg "
           style={{backgroundColor: "red"}}
           >
           Green
           </button> 
            <button
            onClick={()=> setColor("green")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "green"}}
            >
            Green
            </button>
            <button
            onClick={()=> setColor("aqua")}
            className="outline-none px-4 py-1 rounded-full text-black shadow-lg "
            style={{backgroundColor: "aqua"}}
            >
              Aqua
            </button>
            <button
            onClick={() => setColor("blue")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "blue"}}
            >
              Blue
            </button>
            <button
            onClick={() => setColor("yellow")}
            className="outline-none px-4 py-1 rounded-full text-black shadow-lg"
            style={{backgroundColor: "yellow"}}
            >
              Yellow
            </button>
            <button
            onClick={() => setColor("revert")}
            className="outline-none px-4 py-1 rounded-full text-black shadow-lg"
            style={{backgroundColor: "revert"}}
            >
              Revert
            </button>
            <button
            onClick={() => setColor("gray")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "gray"}}
            >
              Gray
            </button>
            <button
            onClick={() => setColor("cyan")}
            className="outline-none px-4 py-1 rounded-full text-black shadow-lg"
            style={{backgroundColor: "cyan"}}
            >
              Cyan
            </button>
            <button
            onClick={() => setColor("brown")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "brown"}}
            >
              Brown
            </button>
            <button
            onClick={() => setColor("teal")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "teal"}}
            >
              Teal
            </button>
            <button 
            onClick={() => setColor("orange")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{backgroundColor: "orange"}}
            >
              Orange
            </button>
        </div>
      </div>
    </div>
  )
}
