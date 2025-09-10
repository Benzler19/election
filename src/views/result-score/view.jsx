import React, { useState, useEffect } from "react"
import { DataTable, Column } from "primereact"
import { CandidateModel, SubCandidateModel } from "../../models"
import { Enum } from "../../component"

const candidate_model = new CandidateModel()
const sub_candidate_model = new SubCandidateModel()

const View = () => {
  const [animate, setAnimate] = useState(true)
  const [state, setState] = useState({
    data: [1, 2, 3],
    img: [],
    params: {
      pagination: { current: 1, pageSize: 5 },
    },
    candidate: [],
    subCandidate: [],
    counter: 0,
    area: "C0101",
    total_area: [],
  })
  useEffect(() => {
    const fetchData = async (params = state.params, area = state.area) => {
      const candidate_area = await candidate_model.getAreaCandidateDataBy()
      let checkCase = candidate_area.data.every((item) => item.valid_ballot >= 1 && item.voter >= 1)
      let candidate = await candidate_model.getCandidateBy({ params, case_orderby: checkCase ? 2 : 3 })
      let subCandidate = await sub_candidate_model.getSubCandidateBy({ params, case_orderby: checkCase ? 2 : 3, area })
      setState({
        ...state,
        candidate: candidate.data,
        subCandidate: subCandidate.data,
      })
    }

    fetchData()
    let animationInterval
    animationInterval = setInterval(() => toggleAnimation(), 15 * 1000)
    return () => {
      clearInterval(animationInterval)
    }
  }, [animate])

  const toggleAnimation = async () => {
    let subArea = await sub_candidate_model.getAreaSubCandidateBy()
    let total_area = subArea.data
    let counter = state.counter || 0
    if (counter + 1 < total_area.length && total_area[counter + 1].area_array !== undefined && total_area[counter + 1].area_array !== "") {
      counter += 1
    } else {
      counter = 0
    }
    setState({
      ...state,
      area: total_area[counter].area_array,
      counter: counter,
    })
    setAnimate(!animate)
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
    <div className={`animate-fadeInRight`}>
      <div className="flex justify-center items-center mb-6 text-[28px]">
        <label className="font-kollektifBold ">ผลคะแนนเลือกตั้ง (อย่างไม่เป็นทางการ)</label>
      </div>
      <div className="grid grid-cols-2 gap-24">
        <div className="border-2 border-zinc-300   ml-10">
          <div className="p-2 text-black flex justify-center items-center">
            <label className="font-kollektifBold text-xl">นายกองค์การบริหารส่วนจังหวัดนครราชสีมา</label>
          </div>
          <div>
            {state.candidate.map((item, index) => (
              <div key={index} className="grid grid-cols-8 px-4 mb-2">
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
                <div className="flex font-kollektifBold text-[clamp(1rem,2vw,3rem)] col-span-4 items-center border-b-2  ">
                  {item.first_name} {item.lastname}
                </div>
                <div className="flex flex-col justify-center leading-none">
                  <div className="font-kollektifRegular text-[#ff914d] text-[clamp(1rem,3vw,2.5rem)]  ">{defaultScore(item.score)}</div>
                  <div className="text-slate-600  text-[clamp(1rem,1.5vw,4rem)] ">คะแนน</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={` card w-[40vw] col-1 row-span-2 ${animate == false ? "animate-fadein" : "animate-fadeout"}`}>
          <DataTable
            tableStyle={{ minWidth: "10rem" }}
            value={state.subCandidate}
            header={
              <div className="text-3xl flex justify-center items-center bg-[#ff914d]">
                <h4 className="p-1 text-[clamp(1rem,2vw,8rem)] font-kollektifBold">{(Enum.area.find((item) => item.id == state.area) || {}).name}</h4>
              </div>
            }
            showGridlines
            size="small"
            pt={{ header: { className: "p-0" } }}
          >
            <Column
              field="sub_candidate_number"
              header="เบอร์"
              headerStyle={{ background: "#f6f0f0", color: "black", fontSize: "1.4rem" }}
              className="font-kollektifBold text-2xl text-center "
              headerClassName="font-kollektifBold text-center"
            />
            <Column
              body={(rowData) => `${rowData.first_name} ${rowData.lastname}`}
              header="ชื่อ นามสกุล"
              headerStyle={{ background: "#f6f0f0", color: "black", fontSize: "1.4rem" }}
              className="font-kollektifBold text-2xl"
              headerClassName="font-kollektifBold text-center"
            />
            <Column
              field="score"
              header="คะแนน"
              headerStyle={{ background: "#f6f0f0", color: "black", fontSize: "1.4rem" }}
              className="font-kollektifBold text-2xl text-center"
              body={(row) => defaultScore(row.score)}
              headerClassName="font-kollektifBold text-center"
            />
            <Column
              field="runno_id"
              header="ลำดับ"
              body={(row, idx) => idx.rowIndex + 1}
              headerStyle={{ background: "#f6f0f0", color: "black", fontSize: "1.4rem" }}
              className="font-kollektifBold text-2xl text-center"
              headerClassName="font-kollektifBold text-center"
            />
            <Column
              field="หมายเหตุ"
              header="หมายเหตุ"
              headerStyle={{ background: "#f6f0f0", color: "black", fontSize: "1.4rem" }}
              className="font-kollektifBold text-2xl text-center"
              headerClassName="font-kollektifBold text-center"
            />
          </DataTable>
        </div>
      </div>
    </div>
  )
}

export default View
