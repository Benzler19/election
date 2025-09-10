import React, { useState, useEffect } from "react"
import { DataTable, Column } from "primereact"
import { CandidateModel, SubCandidateModel } from "../../models"
import { Enum } from "../../component"

const candidate_model = new CandidateModel()
const sub_candidate_model = new SubCandidateModel()

const View = () => {
  const [animate, setAnimate] = useState(true)
  const [zoneAnimate, setZoneAnimate] = useState(true)
  const [state, setState] = useState({
    img: [],
    total_area: [],
    params: {
      pagination: { current: 1, pageSize: 5 },
    },
    counter_area: 0,
    voidBallot: 0,
    validBallot: 0,
    voter: 0,
    noVote: 0,
  })

  useEffect(() => {
    const fetchData = async (params = state.params) => {
      let areaCandidate = await candidate_model.getAreaCandidateDataBy()
      let checkCase = areaCandidate.data.every((item) => item.validBallot > 0 )
      let candidate = await candidate_model.getCandidateBy({ params, case_orderby: checkCase ?2:3 })
      let validBallot = 0
      let voidBallot = 0
      let voter = 0
      let noVote = 0
      areaCandidate.data.map((item) => {
        validBallot += parseInt(item.valid_ballot)
        voidBallot += parseInt(item.void_ballot)
        voter += parseInt(item.voter)
        noVote += parseInt(item.no_vote)
      })
      const sub_candidate = await sub_candidate_model.getSubCandidateBy()
      let area = Enum.area
      let start = state.counter_area * 6
      let end = start + 6

      setState({
        ...state,
        candidate: candidate.data,
        sub_candidate: sub_candidate.data,
        total_area: area.slice(start, end),
        voidBallot,
        validBallot,
        voter,
        noVote,
        checkCase
      })
    }
    fetchData()

    let animationInterval
    animationInterval = setInterval(toggleAnimation, 15 * 1000)
    return () => {
      clearInterval(animationInterval)
    }
  }, [animate, zoneAnimate])

  const toggleAnimation = () => {
    setZoneAnimate(!zoneAnimate)
    setAnimate(false)
    document.body.style.overflow = "hidden"
    let counter_area = state.counter_area

    if (counter_area < 5) {
      counter_area += 1
    } else {
      counter_area = 0
    }

    setState({
      ...state,
      counter_area: counter_area,
    })
  }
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

  return (
    <div>
      <div className="flex justify-center text-[28px] mb-3">
        <label>ผลคะแนนเลือกตั้ง (อย่างไม่เป็นทางการ)</label>
      </div>
      <div className={`animate-fadeInRight`}>
        <div className="flex justify-center gap-10">
          <div className="flex justify-center border-2  h-[70vh] w-[30rem]">
            <div>
              <div className="flex justify-center text-base mt-2 mb-2 divide-y-2 ">นายกองค์การบริหารส่วนจังหวัดนครราชสีมา</div>
              {state.candidate?.map((item, index) => (
                <div
                  key={index}
                  className={`flex justify-center gap-4 mb-2 px-1 w-[30rem] relative ${
                    index !== state.candidate.length - 1
                      ? "after:absolute after:w-[50%] after:h-[0.1rem] after:bottom-0 after:left-[30%] after:bg-slate-300"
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
                  <div className="flex justify-center  items-center font-kollektifBold w-1/12 text-[#ff914d] text-7xl  drop-shadow-md ">
                    <label className="mt-2">{formatNumber(item.candidate_number)}</label>
                  </div>
                  <div className="flex items-center  w-3/12 text-lg ">
                    {item.first_name}
                    <br />
                    {item.lastname}
                  </div>
                  <div className="flex justify-center items-center font-kollektifBold text-[#ff914d] text-[2em] w-3/12">
                    {defaultScore(item.score)}
                  </div>
                  <div className="flex justify-center items-center text-xl w-3/12">คะแนน</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex  justify-center border-2 border-zinc-300 px-2 w-[58rem] h-[63vh] ">
            <div>
              <div className="flex  justify-center text-base mt-2 mb-1">สมาชิกองค์การบริหารส่วนจังหวัด</div>
              <div className="grid grid-cols-3 gap-4  mt-2">
                {state.total_area?.map((table, index) => (
                  <div
                    key={index}
                    className={`flex justify-center border border-zinc-300 ${zoneAnimate ? "animate-slideInRight" : "animate-fadeInRight"}`}
                  >
                    <div>
                      <div className="overflow-x-auto">
                        <table className="w-[18rem] border-collapse border border-zinc-300 bg-neutral-200">
                          <thead>
                            <tr>
                              <th colSpan="5" className="bg-[#ff914d] text-xs w-full">
                                {table.name}
                              </th>
                            </tr>
                            <tr>
                              <th className="border border-zinc-300 p-1 w-1/12 text-[0.55rem]">หมายเลขผู้สมัคร</th>
                              <th className="border border-zinc-300 p-1 w-5/12 text-[0.6rem]">ชื่อ นามสกุล</th>
                              <th className="border border-zinc-300 p-1 w-2/12 text-[0.6rem]">คะแนน</th>
                              <th className="border border-zinc-300 p-1 w-2/12 text-[0.55rem]">ลำดับที่</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[...Array(5)].map((_, rowIndex) => {
                              // Sort the candidates by score
                              const sortedCandidates =
                                state.sub_candidate?.filter((row) => row.area == table.id)?.sort((a, b) => state.checkCase ?a.sub_candidate_number - b.sub_candidate_number :b.score - a.score) || []

                              // Get the corresponding row after sorting
                              const row = sortedCandidates[rowIndex]

                              return (
                                <tr key={rowIndex}>
                                  <td className="border border-zinc-300 p-1 text-[0.65rem] text-center">
                                    {row ? formatNumber(row.sub_candidate_number) : ""}
                                  </td>
                                  <td className="border border-zinc-300 p-1 text-[0.65rem]">{row ? `${row.first_name} ${row.lastname}` : "-"}</td>
                                  <td className="border border-zinc-300 p-1 text-[0.65rem] text-center">{row ? defaultScore(row.score) : "-"}</td>
                                  <td className="border border-zinc-300 p-1 text-[0.65rem] text-center">{rowIndex + 1}</td>
                                </tr>
                              )
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-around text-lg mt-2">
          <div className="flex  border-2 border-black  opacity-100 ">
            <div className="flex items-center bg-orange-400 px-2 text-white text-xs ">ผู้มีสิทธิ์เลือกตั้ง</div>
            <div className="flex justify-center bg-zinc-300 px-2 w-[8rem]  ">4,212,444  </div>
          </div>
          <div className="flex border-2 border-black">
            <div className="flex items-center bg-orange-400 px-2 text-white text-xs ">ผู้มาใช้สิทธิ์</div>
            <div className="flex justify-center bg-zinc-300 px-2 w-[5rem] ">1,444,444</div>
            <div className="bg-zinc-300  px-2 border-r-4 border-white "> </div>

            <div className="bg-zinc-300 px-2">คิดเป็นร้อยละ {(parseInt(state.voter)/1000*100).toFixed(1)}</div>
          </div>
          <div className="flex border-2 border-black">
            <div className="flex items-center bg-orange-400 px-2 text-white text-xs ">ผู้ไม่มาใช้สิทธิ์</div>
            <div className="bg-zinc-300 px-2 border-r-4 border-white w-[7rem] flex justify-center">200,000 </div>
            <div className="bg-zinc-300 px-2">คิดเป็นร้อยละ </div>
            <div className="bg-zinc-300 px-2">{(200/1000*100).toFixed(1)} </div>
          </div>
          <div className="flex border-2 border-black">
            <div className="flex items-center bg-orange-400 px-2 text-white text-xs ">จำนวนบัตรดี</div>
            <div className="bg-zinc-300 px-2 border-r-4 border-white w-[6rem]">{state.validBallot}</div>
            <div className="flex items-center bg-orange-400 px-2 text-white text-xs ">จำนวนบัตรเสีย</div>
            <div className="bg-zinc-300 px-2 border-r-4 border-white w-[6rem]">{state.voidBallot}</div>
            <div className="flex items-center bg-orange-400 px-2 text-white text-xs ">ไม่ประสงค์ลงคะแนน</div>
            <div className="bg-zinc-300 px-2 w-[4rem] ">{state.noVote}</div>
          </div>
          {/* <label htmlFor="">ผู้มาใช้สิทธิ์{state.voter}</label> คน คิดเป็นร้อยละ.... ผู้ไม่มาใช้สิทธิ์.....คน คิดเป็นร้อยละ..... จำนวนบัตรดี{" "} */}
          {/* {state.validBallot} จำนวนบัตรเสีย {state.voidBallot} จำนวนบัตรไม่ประสงค์ลงคะแนน {state.noVote} */}
        </div>
      </div>
    </div>
  )
}

export default View
