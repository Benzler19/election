import React, { useState, useEffect } from "react";

const View = () => {
  const [state, setState] = useState({
    data: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  });
  useEffect(() => {
    const fetchData = () => {};
    fetchData();
  }, []);

  return (
    <div className="text-white">
      <div className="flex justify-center pt-5">
        <div className=" bg-gradient-to-r from-[#5BDCE4] to-[#014CAD] w-auto px-20 3xl:w-[85rem] skew-x-[-35deg] text-white ">
          <span className="flex flex-col items-center  skew-x-[35deg] text-balance py-2 text-xl 3xl:text-6xl">
            <label>ผู้สมัครตำแหน่งนายก </label>
            <label> องค์การบริหารส่วนจังหวัดนครราชสีมา</label>
          </span>
        </div>
      </div>
      <div className="grid grid-cols-3 3xl pt-5 3xl:pt-20">
        {state.data.map((item, idx) => {
          if (idx < 6) {
            return (
              <div key={idx} className=" ">
                <div className="flex flex-col justify-between items-center px-[3rem] 3xl:px-[4rem]">
                  <div className="flex justify-center items-center">
                    <img src="/img/profile.png" alt="" className="h-[5.5rem]  3xl:h-[12rem] " />
                  </div>
                  <div className="flex flex-row">
                    <label className="-pt-3 3xl:pt-3 text-4xl 3xl:text-[12rem] text-[#FFDE58] font-bold mr-[0.5rem] 3xl:mr-[2rem]">{idx + 1}</label>
                    <label className="pt-3 3xl:pt-8 text-xl 3xl:text-6xl ">ชื่อจริง นามสกุล</label>
                  </div>
                </div>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};
export default View;
