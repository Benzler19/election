import React, { useState, useEffect } from "react"
import { CandidateModel, SubCandidateModel } from "../../models"
import { Enum } from "../../component"
const candidate_model = new CandidateModel()
const sub_candidate_model = new SubCandidateModel()
const View = () => {
  const [animate, setAnimate] = useState(false)
  const [state, setState] = useState({
    params: {
      pagination: { current: 1, pageSize: 5 },
    },
    candidate: [],
    subCandidate: [],
    area: [],
  })
  const toggleAnimation = () => {
    setAnimate(!animate)
  }

  useEffect(() => {
    const fetchData = async (params = state.params) => {
      const candidate_area = await candidate_model.getAreaCandidateDataBy()
      let checkCase = candidate_area.data.every((item) => item.valid_ballot >= 1 && item.voter >= 1)
      const candidate = await candidate_model.getCandidateBy({ params, case_orderby: checkCase ? 2 : 3 })
      const subCandidate = await sub_candidate_model.getSubCandidateBy({})
      const groupedData = subCandidate.data.reduce((acc, item) => {
        const group = acc.find((g) => g.area === item.area)
        if (group) {
          group.items.push({
            sub_candidate_number: item.sub_candidate_number,
            first_name: item.first_name,
            lastname: item.lastname,
            score: item.score,
          })
        } else {
          acc.push({
            area: item.area,
            items: [{ sub_candidate_number: item.sub_candidate_number, first_name: item.first_name, lastname: item.lastname, score: item.score }],
          })
        }
        return acc
      }, [])
      let eemetNum = Enum.area
      if (animate) eemetNum = Enum.area.slice(24)
      else eemetNum = Enum.area.slice(0, 24)
      setState({ ...state, candidate: candidate.data, subCandidate: groupedData, area: eemetNum, checkCase })
    }
    fetchData()

    let animationInterval
    animationInterval = setInterval(toggleAnimation, 15 * 1000)
    return () => {
      clearInterval(animationInterval)
    }
  }, [animate])

  const formatNumber = (data) => {
    if (data == "ไม่ระบุ") return "0"
    return data
  }
  const defaultScore = (data) => {
    if (data == undefined || data == "") {
      return 0
    }
    const formattedData = Number(data).toLocaleString()
    return formattedData
  }
  const displayItem = () => {
    if (window.innerWidth >= 3500) {
      return Enum.area
    }
    return Enum.area.slice(0, 24)
  }
  return (
    <div>
      <label className="text-black flex justify-center text-[24px]">ผลคะเเนนการเลือกตั้ง(อย่างไม่เป็นทางการ)</label>
      <div className="grid grid-cols-9 3xl:grid-cols-6  gap-4  ">
        <div className=" border-2 border-zinc-300 col-span-2  3xl:col-span-1">
          <div>
            <div className="flex justify-center text-slate-600 mt-2  ">นายกองค์การบริหารส่วนจังหวัดนครราชสีมา</div>
            {state.candidate?.map((item, index) => (
              <div key={index} className="grid grid-cols-3 gap-0 overflow-hidden  ">
                <img
                  src={item.file_name ? import.meta.env.VITE_BASE_URL + item.file_name : `/img/profile.png`}
                  onError={(e) => {
                    e.currentTarget.src = `/img/profile.png`
                  }}
                  className={` m-auto w-[clamp(2rem,4vw,8rem)]`}
                />
                <div className="flex  items-center leading-none  2xl:gap-2">
                  <div
                    style={{ filter: "drop-shadow(#000000 1px 1px 1px )" }}
                    className=" font-kollektifBold text-slate-600 text-[clamp(1rem,5vw,6rem)] w-full flex justify-center "
                  >
                    <label className="mt-2">{formatNumber(item.candidate_number)}</label>
                  </div>
                </div>
                <div className="flex flex-col justify-center  leading-none  ">
                  <div className="font-kollektifRegular text-[#ff914d] text-[clamp(1rem,1.8vw,2.5rem)]  ">{defaultScore(item.score)}</div>
                  <div className="text-slate-600  text-[clamp(1rem,1.5vw,4rem)] ">คะแนน</div>
                </div>
                <div className="col-span-3 px-[3vw]">
                  <hr className="" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-7 3xl:col-span-5 row-span-2 ">
          <div className=" grid grid-cols-6  border-[2px]  h-full gap-4 py-4 px-4">
            {state.area.map((item, idx) => {
              const group = state.subCandidate?.find((group) => group.area == item.id)

              const itemsToDisplay = group?.items || []
              const maxItems = 5
              const displayedItems = Array.from({ length: maxItems }, (_, i) => itemsToDisplay[i])
              return (
                <div key={idx} className="border-[3px] bg-[#f6f0f0] flex flex-col text-xs px-1 truncate  rounded-sm shadow-md">
                  <div className={`${animate == false ? "animate-fadein" : "animate-fadeout"}`}>
                    <div className={`flex justify-between w-full font-bold `}>
                      <label>{item.name.replace("อำเภอ", "")}</label>
                      <label> คะแนน</label>
                    </div>
                    {displayedItems
                      .sort((a, b) => (state.checkCase ? b.sub_candidate_number - a.sub_candidate_number : b.score - a.score)) // Sort by score in descending order
                      .map((subCandidate, itr) => (
                        <div key={itr} className="flex justify-between w-full">
                          <label className="">
                            {subCandidate ? (
                              `${formatNumber(subCandidate.sub_candidate_number)} ${subCandidate.first_name} ${subCandidate.lastname}`
                            ) : (
                              <br />
                            )}
                          </label>
                          <label>{subCandidate ? `${defaultScore(subCandidate.score)}` : null}</label>
                        </div>
                      ))}
                  </div>
                </div>
              )
            })}
            {/* {displayItem().map((item, idx) => (
              
              <div key={idx} className="flex flex-col items-center   bg-[#f6f0f0] border-[3px] shadow-sm ">
                <div className="flex justify-around w-full ">
                  <label>{item.name.replace("อำเภอ", "")}</label>
                  <label> คะแนน</label>
                </div>
                <div className="flex justify-around w-full">
                  <label>ทิพากร จอมเกาะ</label>
                  <label>10000</label>
                </div>
                <div className="flex justify-around w-full">
                  <label>ธนายุทธ บัวเหม</label>
                  <label>50000</label>
                </div>
                <div className="flex justify-around w-full">
                  <label>วิทยาภร บัวเหมิหิ</label>
                  <label>30000</label>
                </div>
              </div>
            ))} */}
          </div>
        </div>
      </div>
      <label className="flex justify-center truncate text-3xl mt-2">
        ผู้มีสิทธิเลือกตั้ง.................. คิดเป็นร้อยละ.......% ไม่มาใช้สิทธิ.......% ไม่ประสงค์ออกนาม.......%
      </label>
    </div>
  )
}
export default View
