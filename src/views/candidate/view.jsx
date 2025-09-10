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
      <div className="flex justify-center pt-5">
        <div className=" px-4 bg-gradient-to-r from-blue-500 to-blue-800  h-14 w-[30rem] skew-x-[-50deg] text-white text-md">
          <span className="flex flex-col items-center skew-x-[50deg] text-balance py-1">
            <label>ผู้สมัครตำแหน่งนายก </label>
            <label className="text-black sm:text-white"> องค์การบริหารส่วนจังหวัดนครราชสีมา</label>
          </span>
        </div>
      </div>
      {state.data.map((item, idx) => (
        <div key={idx} className="pt-10">
          <div className="flex justify-between items-center  sm:px-[10rem] xl:px-[35rem]">
            <div className="flex items-center">
              <label className=" text-8xl"> 1</label>
              <img src="/img/profile.png" alt="" className="w-24 h-24 ml-8" />
            </div>
            <label className="text-3xl"> ชื่อจริง นามสกุล</label>
            <div className="w-28 h-20 bg-slate-200/20"></div>
          </div>
        </div>
      ))}
    </div>
  )
}
export default View
