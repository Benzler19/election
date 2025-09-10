import React, { useState, useEffect } from "react";
import { CandidateModel } from "../../models";
import io from "socket.io-client";
import GROBAL from "../../GLOBAL";
import { RowLayout } from "./component";
const candidate_model = new CandidateModel();
const socket = io.connect(`${GROBAL.BASE_SERVER.URL}`);
const View = () => {
  const [animate, setAnimate] = useState(true);
  const [state, setState] = useState({
    candidate: [],
    data: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    firstRow: [],
    secondRow: [],
    params: {
      pagination: { current: 1, pageSize: 8 },
      filters: {},
      sorters: {},
    },
  });

  useEffect(() => {
    const fetchData = async (params = state.params) => {
      const candidate = await candidate_model.getCandidateBy({ params });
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

      setState({ ...state, candidate: candidateData, firstRow: firstRowItems, secondRow: secondRowItems });
    };

    fetchData();

    socket.on("manageCandidate", fetchData);

    return () => {
      socket.off("manageCandidate", fetchData);
    };
  }, [animate]);

  return (
    <>
      <div className="lg:fixed lg:h-[calc(100vh_-_140px)] lg:w-[calc(100vw_-_80px)] max-lg:pb-4">
        <div className="grid grid-cols-1 lg:grid-rows-[16%_42%_42%] gap-2 h-full">
          <div className="flex justify-center items-center">
            <div className="flex justify-center">
              {/* <div
                className=" bg-gradient-to-r 
        w-auto px-20 3xl:w-[85rem] skew-x-[-35deg] text-black "
              > */}
                <span className="flex flex-col justify-center items-center text-balance text-[55px] 3xl:text-6xl">
                  <label>ผู้สมัครตำแหน่ง</label>
                  <label>นายกองค์การบริหารส่วนจังหวัดนครราชสีมา</label>
                </span>
              {/* </div> */}
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-10 mt-5">
          {state.firstRow?.map((item, idx) => {
            if (idx < 4) {
              return (
                <div key={idx} className=" ">
                  <div className="flex flex-col  items-center px-[4rem] relative pb-8">
                    <div className="flex items-center pb-10">
                      <img
                        src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                        onError={(e) => {
                          e.currentTarget.src = `/img/profile.png`;
                        }}
                        alt=""
                        className={`${animate ? "animate-fadeInRight" : ""} h-[250px] 3xl:h-[400px] 3xl:w-[400px]`}
                      />
                    </div>
                    <label className={` absolute bottom-[-2rem] truncate 3xl:pt-14 text-5xl 3xl:text-7xl ${animate ? "animate-fadeInRight" : ""}`}>
                      {item.first_name} {item.lastname}
                    </label>
                  </div>
                </div>
              );
            }
          })}
        </div>
        <div className="flex flex-wrap justify-center gap-10 ">
          {state.secondRow?.map((item, idx) => {
            if (idx < 4) {
              return (
                <div key={idx} className="">
                  <div className="flex flex-col  items-center px-[10rem] relative pb-8">
                    <div className="flex items-center pb-10">
                      <img
                        src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                        onError={(e) => {
                          e.currentTarget.src = `/img/profile.png`;
                        }}
                        alt=""
                        className={`${animate ? "animate-fadeInRight" : ""} h-[250px] 3xl:h-[400px] 3xl:w-[400px]`}
                      />
                    </div>
                    <label className={` absolute bottom-[-2rem] truncate pt-4 3xl:pt-8 text-5xl 3xl:text-7xl ${animate ? "animate-fadeInRight" : ""}`}>
                      {item.first_name} {item.lastname}
                    </label>
                  </div>
                </div>
              );
            }
          })}
        </div>
        </div>
      </div>
      {/* <div className="text-black">
        <div className="flex justify-center ">
          <div
            className=" bg-gradient-to-r
        w-auto px-20 3xl:w-[85rem] skew-x-[-35deg] text-black "
          >
            <span className="flex flex-col items-center  skew-x-[35deg] text-balance text-[28px] 3xl:text-6xl">
              <label>ผู้สมัครตำแหน่ง</label>
              <label>นายกองค์การบริหารส่วนจังหวัดนครราชสีมา</label>
            </span>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-10 mt-10">
          {state.firstRow?.map((item, idx) => {
            if (idx < 4) {
              return (
                <div key={idx} className=" ">
                  <div className="flex flex-col  items-center  px-[4rem] relative  ">
                    <div className="flex items-center">
                      <img
                        src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                        onError={(e) => {
                          e.currentTarget.src = `/img/profile.png`;
                        }}
                        alt=""
                        className={`${animate ? "animate-fadeInRight" : ""} h-[9.5rem] `}
                      />
                    </div>
                    <label className={` absolute bottom-[-2rem] truncate 3xl:pt-8 text-xl ${animate ? "animate-fadeInRight" : ""}`}>
                      {item.first_name} {item.lastname}
                    </label>
                  </div>
                </div>
              );
            }
          })}
        </div>
        <div className="flex flex-wrap justify-center gap-10 mt-20 ">
          {state.secondRow?.map((item, idx) => {
            if (idx < 4) {
              return (
                <div key={idx} className=" ">
                  <div className="flex flex-col  items-center  px-[4rem] relative ">
                    <div className="flex items-center ">
                      <img
                        src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                        onError={(e) => {
                          e.currentTarget.src = `/img/profile.png`;
                        }}
                        alt=""
                        className={`${animate ? "animate-fadeInRight" : ""} h-[9.5rem]`}
                      />
                    </div>
                    <label className={` absolute bottom-[-2rem] truncate pt-4 3xl:pt-8 text-xl  ${animate ? "animate-fadeInRight" : ""}`}>
                      {item.first_name} {item.lastname}
                    </label>
                  </div>
                </div>
              );
            }
          })}
        </div>
      </div> */}
    </>
  );
};
export default View;
