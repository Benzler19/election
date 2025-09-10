import React, { useRef, useState } from "react"
import { useHistory } from "react-router-dom"
function Header(props) {
  return (
    <div className=" ">
      <div className=" flex justify-between items-center  pt-6">
        <div className="relative flex w-full  justify-center items-center bg-[#ffe4c4] py-0">
          <img src="/img/abg.logo.png" alt="" className="absolute pr-8 hidden lg:block h-24 3xl:h-32  left-10" />
           <label
            className=" text-slate-600 font-semibold text-[clamp(1rem,2vw,3rem)] tracking-[0.3rem] md:tracking-[0.8rem] 3xl:tracking-[1rem] 3xl:text-6xl "
          >
            องค์การบริหารส่วนจังหวัดนครราชสีมา 
          </label>
        </div>
      </div>
    </div>
  )
}
export default Header
