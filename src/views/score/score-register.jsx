import React, { useEffect, useState } from "react"
import { CandidateModel } from "../../models"
import { Enum } from "../../component"
import { useHistory } from "react-router-dom"
const candidate_model = new CandidateModel()
const ScoreRegister = () => {
  const history = useHistory()
  const [state, setState] = useState({
    loading: false,
    start: 0,
    end: 4,
  })

  const toggleAnimation = () => {
    setState((prevState) => {
      if (prevState.end === 48) {
        history.push("/score/score-sub-candidate")
        return prevState
      }

      return {
        ...prevState,
        start: prevState.start + 4,
        end: prevState.end + 4,
      }
    })
  }

  useEffect(() => {
    const fetchData = async () => {
      const candidate = await candidate_model.getCandidateBy()
      const candidate_score = await candidate_model.getScoreArea()
      const candidate_area = await candidate_model.getAreaCandidateDataBy()

      let validBallot = 0
      let voidBallot = 0
      let voter = 0
      let noVote = 0
      candidate_area.data.map((item) => {
        validBallot += parseInt(item.valid_ballot)
        voidBallot += parseInt(item.void_ballot)
        voter += parseInt(item.voter)
        noVote += parseInt(item.no_vote)
      })
      setState((prevState) => ({
        ...prevState,
        candidate: candidate.data,
        score: candidate_score.data,
        area: candidate_area.data,
        noVote,
        voter,
        validBallot,
        voidBallot
      }))
    }

    fetchData()

    const animationInterval = setInterval(toggleAnimation, 20 * 1000)
    return () => {
      clearInterval(animationInterval)
    }
  }, [state.start])

  const defaultScore = (data) => {
    if (data == undefined || data == "") {
      return 0
    }
    const formattedData = Number(data).toLocaleString()
    return formattedData
  }

  const formatNumber = (data) => {
    if (data == "ไม่ระบุ") return "0"
    return data
  }

  const cardFooter = (data) => {
    const filter = Array.isArray(state.area) ? state.area.find((area) => area.area_candidate_id == data) : []
    if (!filter) {
      return (
        <div className="absolute bottom-3 w-full ">
          <div className="flex justify-around mb-4">
            <div className="">
              <label className="text-red-600">ผู้มีสิทธิ์</label>
              <label className="pl-2">{`0 คน`}</label>
            </div>
            <div className="">
              <label className="text-red-600">ผู้มาใช้สิทธิ์</label>
              <label className="pl-2">{`13333 คน ร้อยละ 67`}</label>
            </div>
            <div className="flex ">
              <label className="text-red-600">ผู้ไม่มาใช้สิทธิ์</label>
              <div className="pl-2"> 16235 คน ร้อยละ 33</div>
            </div>
          </div>
          <div className="flex justify-between ">
            <div className="ml-4">
              <label className="text-red-600">บัตรดี</label>
              <label className="pl-2">{`0`}</label>
            </div>
            <div className="">
              <label className="text-red-600">บัตรเสีย</label>
              <label className="pl-2">{`0`}</label>
            </div>
            <div className="mr-20 flex">
              <label className="text-red-600">ไม่ประสงค์ลงคะแนน</label>
              <div className="pl-2">{`0`}</div>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="absolute bottom-3 w-full ">
        <div className="flex justify-around mb-4">
          <div className="">
            <label className="text-red-600">ผู้มีสิทธิ์</label>
            <label className="pl-2">{`${filter.voter || 0} คน`}</label>
          </div>
          <div className="">
            <label className="text-red-600">ผู้มาใช้สิทธิ์</label>
            <label className="pl-2">{`13333 คน ร้อยละ 67`}</label>
          </div>
          <div className="flex ">
            <label className="text-red-600">ผู้ไม่มาใช้สิทธิ์</label>
            <div className="pl-2"> 16235 คน ร้อยละ 33</div>
          </div>
        </div>
        <div className="flex justify-between ">
          <div className="ml-4">
            <label className="text-red-600">บัตรดี</label>
            <label className="pl-2">{`${filter.valid_ballot || 0}`}</label>
          </div>
          <div className="">
            <label className="text-red-600">บัตรเสีย</label>
            <label className="pl-2">{`${filter.void_ballot || 0}`}</label>
          </div>
          <div className="mr-20 flex">
            <label className="text-red-600">ไม่ประสงค์ลงคะแนน</label>
            <div className="pl-2">{`${filter.no_vote || 0}`}</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-center mt-2 text-4xl border-y-8 py-2">ผลการนับคะแนน (อย่างไม่เป็นทางการ)</div>
      <div className="grid grid-cols-16 gap-3 mt-4">
        <div className="border-2 h-[72vh] col-span-4">
          <div className="w-full flex justify-center text-3xl">นายกองค์การบริหารส่วนจังหวัดนครราชสีมา</div>
          {state.candidate?.map((item, index) => (
            <div
              key={index}
              className={`flex justify-center gap-10 mb-2  py-2 relative ${
                index !== state.candidate.length - 1
                  ? "after:absolute after:w-[45%] after:h-[0.1rem] after:bottom-0 after:left-[30%] after:bg-slate-300"
                  : ""
              }`}
            >
              <div className="flex justify-center items-center w-2/12 ">
                <img
                  src={item.file_name ? import.meta.env.VITE_BASE_URL + item.file_name : `/img/profile.png`}
                  onError={(e) => {
                    e.currentTarget.src = `/img/profile.png`
                  }}
                  className={`h-auto w-[4vw]`}
                />
              </div>
              <div className="flex justify-center  items-center font-kollektifRegular w-1/12 text-[#ff914d] text-[6em]  drop-shadow-md ">
                <label className="mt-2">{formatNumber(item.candidate_number)}</label>
              </div>

              <div className="flex justify-center items-center font-kollektifBold text-[#ff914d] text-[4em] w-3/12">{defaultScore(item.score)}</div>
              <div className="flex justify-center items-center text-[2em] w-3/12">คะแนน</div>
            </div>
          ))}
        </div>

        {Enum.area.slice(state.start, state.end).map((value, itr) => (
          <div className="border-2 h-[72vh] col-span-3 relative" key={itr}>
            <div className="mx-10 border-b-2 border-black text-[2em] flex justify-center">{value.name}</div>
            {state.score
              ?.filter((item) => item.area_score_id == value.id.replace("C", "P"))
              .slice(0, 4)
              .map((item, index, filteredItems) => {
                return (
                  <div
                    key={index}
                    className={`flex justify-center gap-20 relative ${
                      index !== filteredItems.length - 1
                        ? "after:absolute after:w-[60%] after:h-[0.1rem] after:bottom-0 after:left-[20%] after:bg-slate-300"
                        : ""
                    }`}
                  >
                    <div className="flex justify-center items-center font-kollektifRegular w-1/12 text-[#ff914d] text-[6em] drop-shadow-md">
                      <label>{formatNumber(item.candidate_id)}</label>
                    </div>

                    <div className="flex justify-center items-center font-kollektifBold text-slate-600 text-[4em] w-3/12">
                      {defaultScore(item.score)}
                    </div>
                    <div className="flex justify-center items-center text-[2em] w-3/12">คะแนน</div>
                  </div>
                )
              })}
            {cardFooter(value.id.replace("C", "P"))}
          </div>
        ))}
      </div>
      <div className="flex justify-around text-lg mt-4 px-[30rem]">
        <div className="flex  border-2 border-black  opacity-100 ">
          <div className="flex items-center bg-orange-400 px-2 text-white ">ผู้มีสิทธิ์เลือกตั้ง</div>
          <div className="flex justify-center bg-zinc-300 px-2 w-[8rem]  ">{state.voter} </div>
        </div>
        <div className="flex border-2 border-black">
          <div className="flex items-center bg-orange-400 px-2 text-white  ">ผู้มาใช้สิทธิ์</div>
          <div className="flex justify-center bg-zinc-300 px-2 w-[6rem] ">1,444,444</div>
          <div className="bg-zinc-300  px-2 border-r-4 border-white "> </div>

          <div className="bg-zinc-300 px-2">คิดเป็นร้อยละ {((parseInt(state.voter) / 1000) * 100).toFixed(1)}</div>
        </div>
        <div className="flex border-2 border-black">
          <div className="flex items-center bg-orange-400 px-2 text-white  ">ผู้ไม่มาใช้สิทธิ์</div>
          <div className="bg-zinc-300 px-2 border-r-4 border-white w-[7rem] flex justify-center">200,000 </div>
          <div className="bg-zinc-300 px-2">คิดเป็นร้อยละ </div>
          <div className="bg-zinc-300 px-2">{((200 / 1000) * 100).toFixed(1)} </div>
        </div>
        <div className="flex border-2 border-black">
          <div className="flex items-center bg-orange-400 px-2 text-white  ">จำนวนบัตรดี</div>
          <div className="bg-zinc-300 px-2 border-r-4 border-white w-[7rem]">{state.validBallot}</div>
          <div className="flex items-center bg-orange-400 px-2 text-white  ">จำนวนบัตรเสีย</div>
          <div className="bg-zinc-300 px-2 border-r-4 border-white w-[8rem]">{state.voidBallot}</div>
          <div className="flex items-center bg-orange-400 px-2 text-white  ">ไม่ประสงค์ลงคะแนน</div>
          <div className="bg-zinc-300 px-2 w-[10rem] ">{state.noVote}</div>
        </div>
      </div>
    </div>
  )
}

export default ScoreRegister
