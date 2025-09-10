import React, { useState, useEffect } from "react";
import { SubCandidateModel } from "../../models";
import { Enum } from "../../component";
import io from "socket.io-client";
import GROBAL from "../../GLOBAL";
const socket = io.connect(`${GROBAL.BASE_SERVER.URL}`);
const sub_candidate_model = new SubCandidateModel();
const SubCandidate = () => {
  const [animate, setAnimate] = useState(true);
  const [state, setState] = useState({
    params: {
      pagination: { current: 1, pageSize: 8 },
      filters: {},
      sorter: {},
    },
    candidate: [],
    firstRowItems: [],
    secondRowItems: [],
  });

  useEffect(() => {
    const fetchData = async (data, params = state.params) => {
      const candidate = await sub_candidate_model.getSubCandidateBy({ params, case_orderby: 1, area: data });
      const candidateData = candidate.data;
      let firstRowItems = [];
      let secondRowItems = [];

      if (candidateData.length > 2) {
        const halfIndex = Math.floor(candidateData.length / 2);
        firstRowItems = candidateData.slice(0, halfIndex);
        secondRowItems = candidateData.slice(halfIndex);
      } else {
        firstRowItems = candidateData;
        secondRowItems = [];
      }
      setState({ ...state, candidate: candidate.data, firstRowItems, secondRowItems, area: data });
    };
    fetchData();
    socket.on("manageSubCandidate", fetchData);
    document.body.style.overflow = "hidden";
    return () => {
      socket.off("manageSubCandidate", fetchData);
    };
  }, [animate]);

  const formatThaifont = (data) => {
    if (data == "ไม่ระบุ") return;
    return data;
  };
  const enumTrans = (data) => {
    let formatData = (Enum.area.find((item) => item.id == data) || {}).name;

    return formatData;
  };
  return (
    <>
      <div className="lg:fixed lg:h-[calc(100vh_-_140px)] lg:w-[calc(100vw_-_150px)] max-lg:pb-4">
        <div className="grid grid-cols-1 lg:grid-rows-[20%_40%_40%] 3xl:grid-rows-[22%_36%_36%] gap-2 h-full">
          <div className="flex relative justify-center items-center pt-0">
            <span className="flex flex-col items-center text-[40px] 3xl:text-7xl ">
              <label>ผู้สมัครตำแหน่ง </label>
              <label>สมาชิกสภาองค์การบริหารส่วนจังหวัดนครราชสีมา</label>
              <label className="text-2xl 3xl:text-6xl mt-4">ผลการจับสลากครั้งที่ 1 เพื่อจัดลำดับผู้สมัครในการจับสลากหมายเลขประจำตัวผู้สมัคร</label>
            </span>
            <span className="absolute font-semibold  mt-4 text-3xl right-4  ">
              <label>{enumTrans(state.area)}</label>
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-10 3xl:gap-36 mt-5 h-full">
            {state.firstRowItems?.map((item, idx) => (
              <div key={idx} className={`${animate ? "animate-fadeInRight" : ""}  `}>
                <div className="flex justify-center h-full">
                  <div className="w-[450px] h-44 3xl:w-[700px] 3xl:h-[70%]  bg-slate-50 shadow-2xl rounded-md">
                    <div className="grid grid-cols-3 w-full items-center  h-full px-2 ">
                      <div className="row-span-2 w-full ">
                        <img
                          src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                          onError={(e) => {
                            e.currentTarget.src = `/img/profile.png`;
                          }}
                          className="m-auto h-full w-72"
                        />
                      </div>
                      <div className="grid  w-full col-span-2 row-span-2 h-full">
                        <div className="flex justify-center items-center text-center">
                          <label className="text-[14rem] 3xl:mt-5  text-amber-400 font-kollektifRegular ">{formatThaifont(item.runno_id)}</label>
                        </div>
                        <div className="flex justify-center items-end 3xl:items-start text-5xl  mb-4 ">
                          {item.first_name} {item.lastname}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-10 3xl:gap-36 mt-5 h-full">
            {state.secondRowItems.map((item, idx) => (
              <div key={idx} className={`${animate ? "animate-fadeInRight" : ""}  `}>
                <div className="flex justify-center h-full">
                  <div className="w-[450px] h-44 3xl:w-[700px] 3xl:h-[70%] bg-slate-50 shadow-2xl rounded-md">
                    <div className="grid grid-cols-3 w-full items-center  h-full px-2 ">
                      <div className="row-span-2 w-full ">
                        <img
                          src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                          onError={(e) => {
                            e.currentTarget.src = `/img/profile.png`;
                          }}
                          className="m-auto h-full w-72"
                        />
                      </div>
                      <div className="grid  w-full col-span-2 row-span-2 h-full">
                        <div className="flex justify-center items-center text-center">
                          <label className="text-[14rem] 3xl:mt-5 text-amber-400 font-kollektifRegular ">{formatThaifont(item.runno_id)}</label>
                        </div>
                        <div className="flex justify-center items-end 3xl:items-start text-5xl  mb-4 ">
                          {item.first_name} {item.lastname}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* <div className="">
      <div className="flex relative justify-center pt-0 ">
        <div></div>
        <span className="flex flex-col  items-center   text-[27px] 3xl:text-6xl ">
          <label>ผู้สมัครตำแหน่ง </label>
          <label>สมาชิกสภาองค์การบริหารส่วนจังหวัดนครราชสีมา</label>
          <label className="text-[24px]">ผลการจับสลากครั้งที่ 1 เพื่อจัดลำดับผู้สมัครในการจับสลากหมายเลขประจำตัวผู้สมัคร</label>
        </span>
        <span className="absolute font-semibold  mt-4 text-2xl right-4  ">
          <label>{enumTrans(state.area)}</label>
        </span>
      </div>
      <div className="flex flex-wrap justify-center items-center gap-28 mt-5 ">
        {state.firstRowItems?.map((item, idx) => (
          <div key={idx} className={`${animate ? "animate-fadeInRight" : ""}  `}>
            <div className="flex justify-center items-center   ">
              <div className=" w-96 h-44  bg-slate-50 shadow-2xl rounded-md">
                <div className="grid grid-cols-3 w-full items-center  h-full px-2 ">
                  <div className="row-span-2 w-full ">
                    <img
                      src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                      onError={(e) => {
                        e.currentTarget.src = `/img/profile.png`
                      }}
                      className="m-auto h-full"
                    />
                  </div>
                  <div className="grid  w-full col-span-2 row-span-2 h-full">
                    <div className="text-center">
                      <label className=" text-9xl  text-amber-400 font-kollektifRegular ">{formatThaifont(item.runno_id)}</label>
                    </div>
                    <div className="flex justify-center  items-end text-2xl  mb-4 ">
                      {item.first_name} {item.lastname}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-28 mt-14">
        {state.secondRowItems.map((item, idx) => (
          <div key={idx} className={`${animate ? "animate-fadeInRight" : ""}  `}>
            <div className="flex justify-center items-center   ">
              <div className=" w-96 h-44  bg-slate-50 shadow-2xl rounded-md">
                <div className="grid grid-cols-3 w-full items-center  h-full px-2 ">
                  <div className="row-span-2 w-full ">
                    <img
                      src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                      onError={(e) => {
                        e.currentTarget.src = `/img/profile.png`
                      }}
                      className="m-auto h-full"
                    />
                  </div>
                  <div className="grid  w-full col-span-2 row-span-2 h-full">
                    <div className="text-center">
                      <label className=" text-9xl  text-amber-400 font-kollektifRegular ">{formatThaifont(item.runno_id)}</label>
                    </div>
                    <div className="flex justify-center  items-end text-2xl  mb-4 ">
                      {item.first_name} {item.lastname}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div> */}
    </>
  );
};
export default SubCandidate;
