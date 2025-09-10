import React, { useState } from "react"
import { useHistory } from "react-router-dom"
const SideBar = () => {
  const [state, setState] = useState({
    menuOpen: "",
  })
  const history = useHistory()
  const menu = [
    { name: "หน้าหลัก", path: "/" },
    {
      name: "ผู้สมัครนายก อบจ.",
      path: "/register",
      menuList: [
        { name: "ผู้สมัครนายก", path: "/register" },
        { name: "ลำดับการจับสลากหมายเลขผู้สมัครนายก", path: "/register/sub-candidate" },
        { name: "หมายเลขประจำตัวผู้สมัครนายก", path: "/register/list-register" },
        { name: "จัดการข้อมูลผู้สมัครนายก อบจ.", path: "/register/manage" },
        // { name: "ผู้สมัครนายก-ส.อบจ", path: "/register/register-extend" },
      ],
    },
    {
      name: "ผู้สมัคร ส.อบจ.",
      path: "/council-candidate",
      menuList: [
        { name: "รายชื่อผู้สมัคร ส.อบจ.", path: "/council-candidate" },
        { name: "รายชื่อผู้สมัคร ส.อบจ. 48 เขต", path: "/council-candidate/sec-view" },
        { name: "ลำดับการจับสลากหมายเลขผู้สมัคร ส.อบจ.", path: "/council-candidate/sub-candidate" },
        { name: "หมายเลขประจำตัวผู้สมัคร ส.อบจ.", path: "/council-candidate/list-council" },
        { name: "จัดการข้อมูลผู้สมัคร ส.อบจ.", path: "/council-candidate/manage" },
        { name: "หมายเลขประจำตัวผู้สมัคร ส.อบจ. 48 เขต", path: "/council-candidate/announce-sub" },
      ],
    },
    // {
    //   name: "ประกาศคะแนน",
    //   path: "/score",
    //   menuList: [
    //     { name: "ผลการนับคะแนนนายกและ ส.อบจ.", path: "/score/view2" },
    //     { name: "ผลการนับคะแนนนายกและ ส.อบจ. รายเขต", path: "/total-score" },
    //     { name: "ประกาศคะแนนนายกและ ส.อบจ.", path: "/score" },
    //     { name: "ผลรวมคะแนน", path: "/result-score" },
    //     { name: "ผลรวมคะแนน-ขนาด", path: "/score/score-extend" },
    //     { name: "ผลรวมคะแนนนายกคละเขต", path: "/score/score-register" },
    //     { name: "ผลรวมคะแนน-สภา", path: "/score/score-sub-candidate" },
    //   ],
    // },
    // { name: "บรรยากาศ", path: "/register/show-candidate" },
  ]
  return (
    <div className="fixed  top-0 left-0 h-full w-0 hover:w-64 bg-gray-800  opacity-0 hover:opacity-85 transition-width duration-300 z-[1000]">
      {/* Add your sidebar content here */}
      <ul className="text-white mt-10 ">
        {menu?.map((item) => (
          <li key={item.name} className="p-4 ">
            <label
              htmlFor=""
              className={`hover:cursor-pointer hover:text-lg  `}
              onClick={() => {
                if (!item.menuList) {
                  history.push(item.path)
                }
                setState({ ...state, menuOpen: state.menuOpen == item.name ? "" : item.name })
              }}
            >
              {item.name}
            </label>
            {item.menuList ? <i className={`ml-4 pi ${state.menuOpen != item.name ? "pi-chevron-down" : "pi-chevron-up"}`} /> : ""}
            <ul className="pl-4">
              {state.menuOpen == item.name
                ? item.menuList?.map((item) => (
                    <li key={item.name} className="hover:bg-blue-600 cursor-pointer mt-2" onClick={() => history.push(item.path)}>
                      {item.name}
                    </li>
                  ))
                : ""}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SideBar
