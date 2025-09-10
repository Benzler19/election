import React, { useState, useEffect } from "react";

const Score = () => {
  const [state, setState] = useState({
    data: [1, 2, 3, 4, 5],
    score: ["473,966", "141,789", "81,789", "21,789", "11,789", "12,235", "23,251", "12,121"],
  });
  useEffect(() => {
    const fetchData = () => {};
    fetchData();
  }, []);
  return (
    <div className="text-white">
      <div className="flex justify-center pt-3 pb-5 3xl:pt-5">
        <div className="bg-gradient-to-r from-[#5BDCE4] to-[#014CAD] h-14 w-[25rem] 3xl:h-36 xl:h-24 3xl:w-[70rem] xl:w-[60rem] skew-x-[-35deg]">
          <span className="flex flex-col items-center  skew-x-[35deg] text-balance py-2 text-sm 3xl:text-6xl xl:text-4xl ">
            <label>ผู้สมัครตำแหน่งนายก</label>
            <label> องค์การบริหารส่วนจังหวัดนครราชสีมา</label>
          </span>
        </div>
        <div className="flex items-center">
          <div className="bg-gradient-to-r from-[#F13F40] to-[#F98358] h-14 w-[9rem] 3xl:h-28 3xl:w-[22rem] xl:h-18 xl:w-[18rem] skew-y-0 translate-y-8 -ml-[0.5rem] 3xl:translate-y-8">
            <span className="flex skew-y-0 text-balance py-2 text-sm xl:text-4xl 3xl:text-5xl">
              <div className="grid grid-rows-2 grid-flow-col py-1">
                <label className="ml-[0.5rem] 3xl:ml-[1rem]">นับแล้ว</label>
                <label className="text-xs 3xl:text-2xl xl:text-xl ml-[0.5rem] 3xl:ml-[1rem]">ไม่เป็นทางการ</label>
                <label className="row-span-2 flex items-center text-base 3xl:text-7xl xl:text-5xl ml-[1.5rem] 3xl:ml-[3rem]">66%</label>
              </div>
            </span>
          </div>
        </div>
      </div>
      <div className="grid grid-rows-4 grid-flow-col pt-10 3xl:pt-28">
        {state.score.map((item, idx) => (
          <div key={idx} className="pt-2 3xl:pt-5 flex justify-center">
            <div className="relative flex flex-row justify-left items-center px-[1rem] 3xl:px-[5rem]">
              <span className="flex items-center bg-gradient-to-r from-[#8B8C96] to-[#D2D3DD] h-[3rem] w-[18rem] 3xl:h-[7rem]  3xl:w-[55rem]">
                <label className="flex items-center justify-center basis-[3rem] 3xl:basis-[6.5rem] text-3xl 3xl:text-8xl text-[#FFDE58] font-bold box-content h-[2.5rem] 3xl:h-[6.4rem] border-4">
                  {idx + 1}
                </label>
                <div className="basis-[4rem] 3xl:basis-[11rem] items-center">
                  <img src="/img/profile.png" alt="" className="h-[2.5rem] 3xl:h-[6rem] ml-3 3xl:ml-8" />
                </div>
                <label className="basis-auto 3xl:basis-auto text-sm xl:text-4xl 3xl:text-5xl">ชื่อจริง นามสกุล</label>
              </span>
              <div className="basis-10 3xl:basis-40"></div>
              {(idx === 0 || idx === 4) && (
                <div className="absolute top-0 left-0 right-0 flex justify-center items-center -mt-[1rem] ml-[19rem] 3xl:-mt-[5rem] xl:-mt-[3rem] xl:-mr-[60rem] 3xl:-mr-[40rem]">
                  <span className="flex items-center justify-center bg-gradient-to-r from-[#03030D] to-[#3230C2] h-[1.5rem] w-[6rem] 3xl:h-24 xl:h-18 3xl:w-[28rem] xl:w-[22rem] skew-x-[-35deg]">
                    <span className="skew-x-[35deg] text-balance py-2 text-sm 3xl:text-5xl xl:text-4xl">
                      <label>คะแนน</label>
                    </span>
                  </span>
                </div>
              )}
              <span className="flex items-center justify-center bg-gradient-to-r from-[#8B8C96] to-[#D2D3DD] h-[3rem] w-[8rem] 3xl:h-[7rem] 3xl:w-[40rem]">
                <label className="basis-auto text-sm xl:text-4xl 3xl:text-5xl font-bold">{item}</label>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Score;
