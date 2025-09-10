import React, { useState, useEffect } from "react"

const View = () => {
  const [state, setState] = useState({
    data: [1, 2, 3],
    score: ["33,966", "13,966", "6,966"],
  })
  useEffect(() => {
    const fetchData = () => { }
    fetchData()
  }, [])

  return (
    <div className="text-white">
      <div className="flex justify-center ">
        <div className="bg-gradient-to-r from-[#5BDCE4] to-[#014CAD] 3xl:h-36 xl:h-24 3xl:w-[70rem] xl:w-[60rem] skew-x-[-35deg] text-white ">
          <span className="flex flex-col items-center  skew-x-[35deg] text-balance py-2 3xl:text-6xl xl:text-4xl ">
            <label>ผู้สมัครตำแหน่งสมาชิกสภา </label>
            <label> องค์การบริหารส่วนจังหวัดนครราชสีมา</label>
          </span>
        </div>
        <div className="flex items-center">
          <div className="bg-gradient-to-r from-[#885CFD] to-[#5DDCE6] 3xl:h-24 xl:h-18 3xl:w-[28rem] xl:w-[24rem] skew-x-[-35deg] text-white 3xl:-mt-[0.5rem] xl:-mt-[3rem] -ml-[2rem]">
            <span className="flex flex-col items-center skew-x-[35deg] text-balance py-2 3xl:text-5xl xl:text-4xl 3xl:mt-[1rem]">
              <label>เขต 1 อำเภอเมือง </label>
            </span>
          </div>
        </div>
        <div className="flex items-center">
          <div className="bg-gradient-to-r from-[#F13F40] to-[#F98358] 3xl:h-28 3xl:w-[22rem] xl:h-18 xl:w-[18rem] skew-y-0 text-white mt-[3rem] xl:-ml-[2rem] 3xl:translate-y-8">
            <span className="flex skew-y-0 text-balance py-2 xl:text-4xl 3xl:text-5xl">
              <div className="grid grid-rows-2 grid-flow-col py-1">
                <label className="ml-[1rem]">นับแล้ว</label>
                <label className="3xl:text-2xl xl:text-xl ml-[1rem]">ไม่เป็นทางการ</label>
                <label className="row-span-3 flex items-center 3xl:text-7xl xl:text-5xl ml-[3rem]">66%</label>
              </div>
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end translate-y-10 3xl:-translate-x-[12vw] xl:-translate-x-32 3xl:pt-10">
        <div className="bg-gradient-to-r from-[#040411] to-[#302ebb] 3xl:h-24 xl:h-20 3xl:w-[50rem] xl:w-[38rem] skew-x-[-35deg] ">
          <span className="flex flex-col font-bold items-center skew-x-[35deg] 3xl:text-7xl xl:text-6xl xl:pt-1">
            <label>คะแนน</label>
          </span>
        </div>
      </div>


      <div class="flex grid-cols-subgrid gap-4 col-span-3 items-center justify-around">
        <div>
          {state.data.map((item, idx) => (
            <div key={idx} className="pt-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center bg-gradient-to-r 3xl:h-36 from-[#9a9b9f] to-[#e8eaef] 3xl:w-[40vw] xl:w-[40vw]">
                  <label className=" text-8xl rounded-md 3xl:w-36 md:w-32 md:h-30 items-center justify-center flex border-8 3xl:h-36 text-[#ffde58]">{item}</label>
                  <img src="/img/profile.png" alt="" className="w-24 h-24 ml-8" />
                  <label className=" text-7xl ml-24 3xl:w-96 flex md:w-72 font-bold">12,222</label>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div>
          {state.score.map((item, idx) => (
            <div key={idx} className="pt-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center bg-gradient-to-r 3xl:h-36 from-[#9a9b9f] to-[#e8eaef] xl:h-28 xl:w-[35vw] justify-center font-bold">
                  <label className="3xl:text-8xl xl:text-7xl 3xl:w-[35vw] md:w-32 xl:h-32 items-center justify-center flex 3xl:h-36">{item}</label>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default View
