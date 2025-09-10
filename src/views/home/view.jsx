import React, { useState, useEffect } from "react"

const View = () => {
  const [state, setState] = useState({
    data: [1, 2, 3],
  })
  useEffect(() => {
    const fetchData = () => {}
    fetchData()
  }, []) 

  return (
    <div className="text-white">
      
      <div className="flex flex-col items-center justify-center pt-10 3xl:pt-24">
        <div className="  to-[#7D808D] text-7D808D h-[6rem] 3xl:h-[12rem] 3xl:pt-36 xl:pt-48">
          <span className="relative justify-center items-center ">
            <label className="absolute  text-[#7D808D]   text-[8rem] 3xl:text-[10rem] font-bold prompt right-2 ">ELECTION </label>
            <label className=" text-[#7D808D]/35  text-[8rem] 3xl:text-[10rem] font-bold prompt ">ELECTION </label><br></br>
          </span>
        </div>
        <span className=" relative mt-[8.5rem] pt-5 3xl:pt-24">
          
          <label className="absolute  text-[#7D808D] text-[8rem]   font-black tracking-widest right-2 bottom-3">2568 </label>
          <label className=" text-[#7D808D]/35 text-[8rem] font-bold tracking-widest ">2568 </label>
        </span>
      </div>
    </div>
  )
}
export default View
