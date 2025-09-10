import React, { useState, useEffect } from "react";

const View = () => {
  const [state, setState] = useState({
    data: [1, 2, 3],
    council: [1, 2, 3, 4],
  });
  useEffect(() => {
    const fetchData = () => {};
    fetchData();
  }, []);

  return (
    <div className="text-white">
      <div className="grid grid-cols-2 pt-5 3xl:pt-20 justify-items-center">
        <div className="flex flex-col w-[27rem] h-[21rem] 3xl:w-[70rem] 3xl:h-[48rem] bg-slate-200/20 py-2 3xl:py-5 px-5  3xl:text-5xl *:3xl:pt-4  ">
          <div className="flex justify-center pt-2 3xl:pt-5 pb-5">
            <div className="flex items-center justify-center bg-gradient-to-r from-[#5BDCE4] to-[#014CAD] h-14 w-[20rem] 3xl:h-36 3xl:w-[60rem] skew-x-[-35deg]">
              <span className="flex flex-col items-center skew-x-[35deg] text-balance py-2 text-sm 3xl:text-5xl">
                <label>ผู้สมัครตำแหน่งนายก</label>
                <label> องค์การบริหารส่วนจังหวัดนครราชสีมา</label>
              </span>
            </div>
          </div>
          {state.data.map((item, idx) => {
            return (
              <div key={idx} className="mt-6 3xl:mt-5 flex justify-center">
                <div className="flex flex-row">
                  <label className="flex items-center justify-center text-2xl 3xl:text-6xl text-[#FFDE58] font-bold mr-[0.5rem] 3xl:mr-[2rem]">
                    {idx + 1}
                  </label>
                  <img src="/img/profile.png" alt="" className="flex justify-center items-center h-[2.8rem] 3xl:h-[8rem] mr-[0.5rem] 3xl:mr-[2rem]" />
                  <label className="flex items-center text-xl 3xl:text-6xl "> นายวิทยา วิทยาวิโรจน์ปาน</label>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col w-[27rem] h-[21rem] 3xl:w-[70rem] 3xl:h-[48rem] bg-slate-200/20 py-2 3xl:py-5 px-5  3xl:text-5xl *:3xl:pt-4  ">
          <div className="flex justify-center pt-2 3xl:pt-5 pb-5">
            <div className="flex items-center justify-center bg-gradient-to-r from-[#5BDCE4] to-[#014CAD] h-14 w-[20rem] 3xl:h-36 3xl:w-[60rem] skew-x-[-35deg]">
              <span className="flex flex-col items-center skew-x-[35deg] text-balance py-2 text-sm 3xl:text-5xl">
                <label>ผู้สมัครตำแหน่งสมาชิกสภา</label>
                <label> องค์การบริหารส่วนจังหวัดนครราชสีมา</label>
              </span>
            </div>
          </div>
          <div className="flex justify-end ">
            <div className="flex items-center justify-center bg-gradient-to-r from-[#885CFD] to-[#5DDCE6] h-8 w-[9rem] 3xl:h-20 3xl:w-[24rem] skew-x-[-35deg] -mt-[1rem] 3xl:-mt-[1.5rem] mr-[1.9rem] 3xl:mr-[3rem]">
              <span className="skew-x-[35deg] text-balance py-2 text-xs  3xl:text-4xl ">
                <label>เขต 1 อำเภอเมือง </label>
              </span>
            </div>
          </div>
          {state.council.map((item, idx) => {
            return (
              <div key={idx} className="flex justify-center items-center pt-3">
                <div className="flex flex-row">
                  <label className="flex items-center justify-center text-2xl 3xl:text-6xl text-[#FFDE58] font-bold mr-[0.5rem] 3xl:mr-[2rem]">
                    {idx + 1}
                  </label>
                  <img src="/img/profile.png" alt="" className="h-[2.5rem] 3xl:h-[6rem] mr-[0.5rem] 3xl:mr-[2rem]" />
                  <label className="flex items-center text-xl 3xl:text-5xl "> นายวิทยา วิทยาวิโรจน์ปาน</label>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default View;
