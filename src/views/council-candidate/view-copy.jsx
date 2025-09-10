import React, { useState, useEffect } from "react";
import { SubCandidateModel } from "../../models";
import { Enum } from "../../component";
import io from "socket.io-client";
import GROBAL from "../../GLOBAL";
const sub_candidate_model = new SubCandidateModel();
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
    counter: 0,
    area: "C0101",
    total_area: [],
  });
  const toggleAnimation = async () => {
    const area = await sub_candidate_model.getAreaSubCandidateBy();

    let total_area = area.data;
    let counter = state.counter;
    if (counter + 1 < total_area.length && total_area[counter + 1].area_array !== undefined && total_area[counter + 1].area_array !== "") {
      counter += 1;
    } else {
      counter = 0;
    }
    setAnimate(!animate);
    setState({
      ...state,
      area: total_area[counter].area_array,
      counter: counter,
    });
  };

  useEffect(() => {
    const fetchData = async (params = state.params) => {
      const candidate = await sub_candidate_model.getSubCandidateBy({ params, area: state.area });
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
      setState({ ...state, candidate: candidate.data, firstRow: firstRowItems, secondRow: secondRowItems });
    };
    fetchData();

    let animationInterval;
    animationInterval = setInterval(toggleAnimation, 15 * 1000);
    return () => {
      clearInterval(animationInterval);
    };
  }, [animate]);
  const enumTrans = (data) => {
    const displayText = (Enum.area.find((item) => item.id == data) || {}).name;
    return displayText;
  };
  return (
    <>
      <div className="lg:fixed lg:h-[calc(100vh_-_140px)] lg:w-[calc(100vw_-_150px)] max-lg:pb-4">
        <div className="grid grid-cols-1 lg:grid-rows-[16%_42%_42%] gap-2 h-full">
          <div className="flex relative justify-center">
          <span className="flex flex-col  items-center text-[50px] 3xl:text-7xl ">
              <label>ผู้สมัครตำแหน่ง </label>
              <label>สมาชิกสภาองค์การบริหารส่วนจังหวัดนครราชสีมา</label>
            </span>
            <span className="absolute font-semibold  mt-4 text-2xl right-4  ">
              <label>{enumTrans(state.area)}</label>
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-36 mt-5">
            {state.firstRow?.map((item, idx) => {
              if (idx < 4) {
                return (
                  <div key={idx} className=" ">
                    <div className="flex flex-col  items-center  px-[4rem] relative  ">
                    <div className="flex items-center pb-16">
                        <img
                          src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                          onError={(e) => {
                            e.currentTarget.src = `/img/profile.png`;
                          }}
                          alt=""
                          className={`${animate ? "animate-fadeInRight" : ""} h-[9.5rem] 3xl:h-[300px] 3xl:w-[300px]`}
                        />
                      </div>
                      <label className={` absolute bottom-[-2rem] truncate 3xl:pt-8 text-5xl ${animate ? "animate-fadeInRight" : ""}`}>
                        {item.first_name} {item.lastname}
                      </label>
                    </div>
                  </div>
                );
              }
            })}
          </div>
          <div className="flex flex-wrap justify-center gap-36 mt-5">
            {state.secondRow?.map((item, idx) => {
              if (idx < 4) {
                return (
                  <div key={idx} className=" ">
                    <div className="flex flex-col items-center px-[4rem] relative ">
                    <div className="flex items-center pb-16">
                        <img
                          src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                          onError={(e) => {
                            e.currentTarget.src = `/img/profile.png`;
                          }}
                          alt=""
                          className={`${animate ? "animate-fadeInRight" : ""} h-[9.5rem] 3xl:h-[300px] 3xl:w-[300px]`}
                        />
                      </div>
                      <label className={` absolute bottom-[-2rem] truncate pt-4 3xl:pt-8 text-5xl  ${animate ? "animate-fadeInRight" : ""}`}>
                        {item.first_name} {item.lastname}
                      </label>
                    </div>
                  </div>
                );
              }
            })}
          </div>
          <div className="flex flex-wrap justify-center gap-10">
            {state.secondRow?.map((item, idx) => {
              if (idx < 4) {
                return (
                  <div key={idx} className=" ">
                    <div className="flex flex-col  items-center  px-[4rem] relative ">
                      <div className="flex items-center">
                        <img
                          src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                          onError={(e) => {
                            e.currentTarget.src = `/img/profile.png`;
                          }}
                          alt=""
                          className={`${animate ? "animate-fadeInRight" : ""} h-[9.5rem]  3xl:h-[250px] 3xl:w-[250px]`}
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
        </div>
      </div>
      {/* <div className="text-black">
      <div className="flex relative justify-center ">
        <div></div>
        <span className="flex flex-col  items-center   text-[28px] 3xl:text-6xl ">
          <label>ผู้สมัครตำแหน่ง </label>
          <label>สมาชิกสภาองค์การบริหารส่วนจังหวัดนครราชสีมา</label>
        </span>
        <span className="absolute font-semibold  mt-4 text-2xl right-4  ">
          <label>{enumTrans(state.area)}</label>
        </span>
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
                        e.currentTarget.src = `/img/profile.png`
                      }}
                      alt=""
                      className={`${animate ? "animate-fadeInRight" : ""} h-[9.5rem]  `}
                    />
                  </div>
                  <label className={` absolute bottom-[-2rem] truncate 3xl:pt-8 text-xl ${animate ? "animate-fadeInRight" : ""}`}>
                    {item.first_name} {item.lastname}
                  </label>
                </div>
              </div>
            )
          }
        })}
      </div>
      <div className="flex flex-wrap justify-center gap-10 mt-20 ">
        {state.secondRow?.map((item, idx) => {
          if (idx < 4) {
            return (
              <div key={idx} className=" ">
                <div className="flex flex-col  items-center  px-[4rem] relative ">
                  <div className="flex items-center">
                    <img
                      src={item.file_name ? `${import.meta.env.VITE_BASE_URL + item.file_name}?t=${new Date().getTime()}` : `/img/profile.png`}
                      onError={(e) => {
                        e.currentTarget.src = `/img/profile.png`
                      }}
                      alt=""
                      className={`${animate ? "animate-fadeInRight" : ""} h-[9.5rem]    `}
                    />
                  </div>
                  <label className={` absolute bottom-[-2rem] truncate pt-4 3xl:pt-8 text-xl  ${animate ? "animate-fadeInRight" : ""}`}>
                    {item.first_name} {item.lastname}
                  </label>
                </div>
              </div>
            )
          }
        })}
      </div>
    </div> */}
    </>
  );
};
export default View;
