import React, { useState, useEffect } from "react"
import { CandidateModel } from "../../models"
import io from "socket.io-client"
import GROBAL from "../../GLOBAL"
const candidate_model = new CandidateModel()
const ShowCandidate = () => {
  const [state, setState] = useState({
    params: {
      pagination: { current: 1, pageSize: 5 },
      filters: {},
      sorter: {},
    },
    candidate: [],
    thaiNumerals: {
      0: "๐",
      1: "๑",
      2: "๒",
      3: "๓",
      4: "๔",
      5: "๕",
      6: "๖",
      7: "๗",
      8: "๘",
      9: "๙",
    },
  })

  useEffect(() => {
    const fetchData = async (params = state.params) => {
      const candidate = await candidate_model.getCandidateBy({ params })
      setState({ ...state, candidate: candidate.data })
    }

    fetchData()
  }, [])

  const formatThaifont = (data) => {
    if (data == "ไม่ระบุ") return " "

    return data
  }

  return (
    <div className="grid grid-cols-1.5 auto-rows-[500px] ">
      <div className="border-slate-300 mt-14  border-2 h-5/6 p-2 w-screen">
        <label>1</label>
        <div className="grid grid-cols-1 auto-rows-[500px]  ">
          <div className="border-slate-300 -mt-8 border-x-2 h-5/6  ml-auto p-1 w-96 bg-orange-200/40">
            <div
              className="bg-amber-500/75 border-4 border-black rounded-full  w-[20rem]  flex flex-col
         items-center ml-7 text-sm font-semibold"
            >
              <label>ผู้สมัครตำแหน่งนายก </label>
              <label>องค์การบริหารส่วนจังหวัดนครราชสีมา</label>
            </div>

            <div className="mt-2">
              {state.candidate.map((candidate, idx) => (
                <div key={idx} className="grid grid-cols-5  border-r-4 border-b-4 border-white rounded-br-xl p-1 w-auto   items-center  ">
                  <label className="flex justify-center items-center  text-[2.4rem]  font-kollektifRegular">
                    {formatThaifont(candidate.candidate_number)}
                  </label>
                  <div className=" ">
                    <img src="/img/profile.png" alt="" className="w-[clamp(1rem,4vw,5rem)] " />
                  </div>
                  <div className="flex  col-span-3">
                    <label className="text-black text-xl "> {candidate.first_name} {candidate.lastname}</label>
                  </div>
                </div>
                // <div key={idx}>{candidate.first_name}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShowCandidate
