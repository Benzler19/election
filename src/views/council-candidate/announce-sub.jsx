import React, { useState, useEffect } from "react"
import { SubCandidateModel } from "../../models"
import { Enum } from "../../component"
const sub_candidate_model = new SubCandidateModel()
const AnnounceSub = () => {
  const [state, setState] = useState({})
  useEffect(() => {
    const fetchData = async () => {
      const subCandidate = await sub_candidate_model.getSubCandidateBy()
      const groupedData = subCandidate.data.reduce((acc, item) => {
        const group = acc.find((g) => g.area === item.area)
        if (group) {
          group.items.push({ sub_candidate_number: item.sub_candidate_number, first_name: item.first_name, lastname: item.lastname })
        } else {
          acc.push({
            area: item.area,
            items: [{ sub_candidate_number: item.sub_candidate_number, first_name: item.first_name, lastname: item.lastname }],
          })
        }
        return acc
      }, [])
      setState({ ...state, subCandidate: groupedData })
    }
    fetchData()
    return () => {}
  }, [])

  const formatNumber = (data) => {
    if (data == "ไม่ระบุ") {
      return ""
    }
    return data
  }
  return (
    <div>
      <div className="grid grid-cols-8 w-full gap-2">
        {Enum.area.map((item, idx) => {
          const group = state.subCandidate?.find((group) => group.area == item.id)

          const itemsToDisplay = group?.items || []
          const maxItems = 4
          const displayedItems = Array.from({ length: maxItems }, (_, i) => itemsToDisplay[i] || null)

          return (
            <div key={idx} className="border-[3px] bg-[#f6f0f0] flex flex-col text-xs px-1 truncate  rounded-sm shadow-md">
              <div className="flex justify-center font-semibold">{item.name.replace("อำเภอ", "")}</div>
              {displayedItems.map((subCandidate, itr) => (
                <div key={itr}>
                  {subCandidate ? `${formatNumber(subCandidate.sub_candidate_number)} ${subCandidate.first_name} ${subCandidate.lastname}` : <br />}
                </div>
              ))}
            </div>
          )
        })}

        {/* {Array.from({ length: 48 }).map((item, idx) => (
          <div key={idx} className="border-[3px]  bg-[#f6f0f0] flex flex-col text-sm px-3 truncate">
            <div className="flex justify-center ">บัวลาย</div>
            <div className="">1 วิศรุท นามสกุล</div>
            <div className=" ">2 วิเชียร นามสกุล</div>
            <div className=" ">3 ชื่อ นามสกุล</div>
            <div className=" ">4 ชื่อ นามสกุล</div>
          </div>
        ))} */}
      </div>
    </div>
  )
}

export default AnnounceSub
