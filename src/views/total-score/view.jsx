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
    candidate_score: ["51,000", "181,000", "121,000", "71,000", "65,500"],
    sub_candidate_score: ["11,000", "20,000", "51,000", "40,000", "8,000"],
    area_counted: ["15%", "14%", "10%", "11%", "17%", "10%", "16%", "14%", "14%", "14%", "16%", "13%"],
    candidate: [],
    sub_candidate: [],
    params: {
      pagination: { current: 1, pageSize: 5 },
      filters: {},
      sorters: {},
    },
    area: "C0101",
    total_area: [],
    sub_candidate_area: [],
    counter: 0,
    counter_area: 0,
    area_candidate: [],
    sub_area_candidate: [],
  })

  const toggleAnimation = async () => {
    const sub_candidate_area = await sub_candidate_model.getAreaSubCandidateBy()
    let total_area = sub_candidate_area.data
    let counter_area = state.counter_area || 0
    let counter = state.counter

    if (counter + 1 < total_area.length && total_area[counter + 1].area_array !== undefined && total_area[counter + 1].area_array !== "") {
      counter += 1
    } else {
      counter = 0
    }

    if (counter_area < 3) {
      counter_area += 1
    } else {
      counter_area = 0
    }
    setState({
      ...state,
      area: total_area[counter].area_array,
      counter: counter,
      counter_area: counter_area,
    })
    setZoneAnimate(!zoneAnimate)
  }

  useEffect(() => {
    const fetchData = async (params = state.params) => {
      const candidate_area = await candidate_model.getAreaCandidateDataBy()
      let checkCase = candidate_area.data.every((item) => item.valid_ballot >= 1 && item.voter >= 1)
      const candidate = await candidate_model.getCandidateBy({ params, case_orderby: checkCase ? 2 : 3 })
      const area_candidate = await candidate_model.getAreaCandidateDataBy({})
      const sub_candidate = await sub_candidate_model.getSubCandidateBy({ params, area: state.area, case_orderby: checkCase ? 2 : 3 })
      const sub_area_candidate = await sub_candidate_model.getAreaSubCandidateDataBy({})
      let area = Enum.area.map((item, idx) => ({
        ...item,
        area: area_candidate.data[idx]?.valid_ballot || 0,
        sub_area: sub_area_candidate.data[idx]?.valid_ballot || 0,
      }))
      let start = state.counter_area * 12
      let end = start + 12
      setState({
        ...state,
        candidate: candidate.data,
        sub_candidate: sub_candidate.data,
        total_area: area.slice(start, end),
        sub_area_candidate: sub_area_candidate.data,
        area_candidate: area_candidate.data,
      })
    }
    fetchData()
    let animationInterval
    animationInterval = setInterval(toggleAnimation, 15 * 1000)
    return () => {
      clearInterval(animationInterval)
    }
  }, [zoneAnimate])

  const enumTrans = (data) => {
    const displayText = (Enum.area.find((item) => item.id == data) || {}).name
    return displayText
  }
  const defaultScore = (data) => {
    if (data == undefined || data == "") {
      return 0
    }
    const formattedData = Number(data).toLocaleString()
    return formattedData
  }
  const formatCount = (data) => {
    if (data > 0) return <label className="text-green-500">นับแล้ว</label>
    return <label className="text-yellow-400">ไม่พบข้อมูล</label>
  }
  const formatNumber = (data) => {
    if (data == "ไม่ระบุ") return 0
    return data
  }
  return (
    <div className={`flex justify-center animate-fadeInRight `}>
      <div className="grid grid-cols-3">
        <div className="col-span-3 flex justify-center items-center border-x-4 border-t-4 border-b-2 border-zinc-300 h-12 text-[28px] w-screen">
          การแสดงผลการนับคะแนนอย่างไม่เป็นทางการ
        </div>
        <div className="flex justify-center border-l-4 border-y-2 border-r-2 border-zinc-300 min-h-[66vh] ">
          <div>
            <div className="flex justify-center text-lg mt-2 mb-2">ตำแหน่งนายกองค์การบริหารส่วนจังหวัดนครราชสีมา</div>
            <div className="flex justify-center  mt-2 mb-2 opacity-0">ตำแหน่งนายกองค์การบริหารส่วนจังหวัดนครราชสีมา</div>

            {state.candidate.map((item, index) => (
              <div key={index} className="grid grid-cols-5 gap-10 mb-4 px-12">
                <div className="flex items-center">
                  <img
                    src={item.file_name ? import.meta.env.VITE_BASE_URL + item.file_name : `/img/profile.png`}
                    onError={(e) => {
                      e.currentTarget.src = `/img/profile.png`
                    }}
                    className={`h-auto w-[3vw]`}
                  />
                </div>
                <div className="flex items-center justify-center font-kollektifBold text-[#ff914d] text-6xl w-4 drop-shadow-md ">
                  <label className="mt-2">{formatNumber(item.candidate_number)}</label>
                </div>
                <div className="flex items-center font-kollektifBold text-[#ff914d] text-3xl col-span-2">{defaultScore(item.score)}</div>
                <div className="flex items-center text-2xl">คะแนน</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center border-2 border-zinc-300">
          <div>
            <div className="flex justify-center text-lg mt-2">ตำแหน่งสมาชิกสภาองค์การบริหารส่วนจังหวัดนครราชสีมา</div>
            <div className={`flex justify-center text-base mb-2 ${zoneAnimate ? "animate-slideInUp" : "animate-fadeInUp"}`}>
              {enumTrans(state.area)}
            </div>
            {state.sub_candidate.map((item, index) => (
              <div key={index}>
                <div className={`grid grid-cols-5 gap-10 mb-4 px-12 ${zoneAnimate ? "animate-slideInUp" : "animate-fadeInUp"}`}>
                  <div className="flex items-center">
                    <img
                      src={item.file_name ? import.meta.env.VITE_BASE_URL + item.file_name : `/img/profile.png`}
                      onError={(e) => {
                        e.currentTarget.src = `/img/profile.png`
                      }}
                      className={`h-auto w-[3vw]`}
                    />
                  </div>
                  <div className="flex items-center justify-center font-kollektifBold text-[#ff914d] text-6xl w-4 drop-shadow-md ">
                    <label className="mt-2">{formatNumber(item.sub_candidate_number)}</label>
                  </div>
                  <div className="flex items-center font-kollektifBold text-[#ff914d] text-3xl col-span-2">{defaultScore(item.score)}</div>
                  <div className="flex items-center text-2xl">คะแนน</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center border-y-2 border-l-2 border-r-4 border-zinc-300">
          <div>
            <div className="flex justify-center text-lg mt-2 ">ผลการนับแต่ละเขต</div>
            <div className="grid grid-cols-3 w-full mb-2">
              <div>รายชื่อเขต</div>
              <div className=" flex justify-center">นายก</div>
              <div className=" flex justify-center">สอบจ.</div>
            </div>
            {state.total_area?.map((item, index) => (
              <div key={index} className={`grid grid-cols-3  mb-2 ${zoneAnimate ? "animate-fadein" : "animate-fadeout"}`}>
                <div className="text-base">{item.name}</div>
                <span className="font-kollektifBold  flex justify-center">{formatCount(item.area)}</span>
                <span className="font-kollektifBold  flex justify-center">{formatCount(item.sub_area)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-3 border-x-4 border-t-2 border-b-4 border-zinc-300 h-10"></div>
      </div>
    </div>
    // </div>
  )
}

export default View
