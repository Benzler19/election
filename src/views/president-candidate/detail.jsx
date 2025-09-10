import React, { useState, useEffect } from "react";

const Score = () => {
  const [state, setState] = useState({
    // data: [1, 2, 3, 4],
    data: [1, 2, 3, 4, 5, 6, 7, 8],
    score: ["33,966", "13,966", "6,966", "4,789", "1,789", "1,789", "1,789", "1,789"],
  });
  useEffect(() => {
    const fetchData = () => {};
    fetchData();
  }, []);

  const colSpanName = state.data.length > 4 ? "col-span-3 flex items-center " : "col-span-3 flex justify-center items-center";
  const colSpanClass = state.data.length > 4 ? "col-span-2 " : "col-span-2 ";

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
          <div className="bg-gradient-to-r from-[#F13F40] to-[#F98358] h-14 w-[9rem] 3xl:h-28 3xl:w-[25rem] xl:h-18 xl:w-[18rem] skew-y-0 translate-y-8 -ml-[0.5rem] 3xl:translate-y-8">
            <span className="flex skew-y-0 text-balance py-2 text-sm xl:text-4xl 3xl:text-5xl">
              <div className="grid grid-rows-2 grid-flow-col py-1">
                <label className="ml-[0.5rem] 3xl:ml-[1rem]">นับแล้ว</label>
                <label className="text-xs 3xl:text-2xl xl:text-xl ml-[0.5rem] 3xl:ml-[1rem]">ไม่เป็นทางการ</label>
                <label className="row-span-2 flex items-center text-base 3xl:text-7xl xl:text-5xl ml-[1.5rem] 3xl:ml-[3rem]">100%</label>
              </div>
            </span>
          </div>
        </div>
      </div>
        <div className="grid grid-flow-row grid-cols-5 3xl:pt-5 gap-4">
          <div className={`${colSpanName}`}>
            <div className="grid grid-rows-4 grid-flow-col mt-2 3xl:mt-5 ">
              {state.data.map((item, idx) => (
                <div key={idx} className="mt-3 3xl:mt-5 flex justify-center">
                  <div className="flex flex-row justify-left items-center px-[1rem] 3xl:px-[8rem]">
                    <span className="flex items-center bg-gradient-to-r from-[#8B8C96] to-[#D2D3DD] h-[3rem] w-[18rem] 3xl:h-[7rem]  3xl:w-[55rem]">
                      <label className="flex items-center justify-center basis-[3rem] 3xl:basis-[6.5rem] text-3xl 3xl:text-8xl text-[#FFDE58] font-bold box-content h-[2.5rem] 3xl:h-[6.4rem] border-4">
                        {idx + 1}
                      </label>
                      <div className="basis-[4rem] 3xl:basis-[11rem] items-center">
                        <img src="/img/profile.png" alt="" className="h-[2.5rem] 3xl:h-[6rem] ml-3 3xl:ml-8" />
                      </div>
                      <label className="basis-auto 3xl:basis-auto text-sm xl:text-4xl 3xl:text-5xl">นางสาวธนารีย์ วิริยะธรรม</label>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={`${colSpanClass} flex flex-col justify-center items-center`}>
            <div className="flex justify-center items-center bg-gradient-to-r from-[#03030D] to-[#3230C2] h-[2.5rem] w-[10rem]  3xl:h-24 xl:h-18 3xl:w-[40rem] xl:w-[24rem] skew-x-[-35deg]">
              <span className="flex flex-col items-center justify-center skew-x-[35deg] text-balance py-2 text-sm 3xl:text-5xl xl:text-4xl 3xl:mt-[1rem]">
                <label>ผู้มีสิทธิ์ทั้งหมด</label>
              </span>
            </div>
            <div className="flex justify-center items-center bg-gradient-to-r from-[#8B8C96] to-[#D2D3DD] h-[2.5rem] w-[15rem] 3xl:h-[7rem] 3xl:w-[45rem] mt-3 3xl:mt-5">
              <span className="flex flex-col items-center justify-right text-balance py-2 text-sm 3xl:text-6xl xl:text-4xl 3xl:mt-[1rem] font-bold">
                <label>273,966 คน</label>
              </span>
            </div>
            <div className="flex justify-center items-center bg-gradient-to-r from-[#03030D] to-[#3230C2] h-[2.5rem] w-[10rem]  3xl:h-24 xl:h-18 3xl:w-[40rem] xl:w-[24rem] skew-x-[-35deg] mt-3 3xl:mt-5">
              <span className="flex flex-col items-center justify-center skew-x-[35deg] text-balance py-2 text-sm 3xl:text-5xl xl:text-4xl 3xl:mt-[1rem]">
                <label>ประชาชนมาใช้สิทธิ์</label>
              </span>
            </div>
            <div className="col-end-6 flex justify-center items-center bg-gradient-to-r from-[#8B8C96] to-[#D2D3DD] h-[2.5rem] w-[15rem] 3xl:h-[7rem] 3xl:w-[45rem] mt-3 3xl:mt-5">
              <span className="flex flex-col items-center justify-right text-balance py-2 text-sm 3xl:text-6xl xl:text-4xl 3xl:mt-[1rem] font-bold">
                <label>241,789 คน</label>
              </span>
            </div>

            <div className="flex flex-row gap-2 mt-5 3xl:mt-7">
              <div className="flex items-center justify-center bg-[#FF5757] h-[3rem] w-[5rem] 3xl:h-[8rem] 3xl:w-[17rem]">
                <span className="flex flex-col items-center justify-center text-balance py-2 text-xs 3xl:text-4xl xl:text-4xl 3xl:mt-[1rem]">
                  <label>จำนวนบัตร</label>
                  <label>241,789</label>
                </span>
              </div>
              <div className="flex items-center justify-center bg-[#FF5757] h-[3rem] w-[5rem] 3xl:h-[8rem] 3xl:w-[17rem]">
                <span className="flex flex-col items-center justify-center text-balance py-2 text-xs 3xl:text-4xl xl:text-4xl 3xl:mt-[1rem]">
                  <label>บัตรดี</label>
                  <label>236,338</label>
                </span>
              </div>
              <div className="flex items-center justify-center bg-[#FF5757] h-[3rem] w-[5rem] 3xl:h-[8rem] 3xl:w-[17rem]">
                <span className="flex flex-col items-center justify-center text-balance py-2 text-xs 3xl:text-4xl xl:text-4xl 3xl:mt-[1rem]">
                  <label>บัตรเสีย</label>
                  <label>5,451</label>
                </span>
              </div>
              <div className="flex items-center justify-center bg-[#FF5757] h-[3rem] w-[5rem] 3xl:h-[8rem] 3xl:w-[17rem]">
                <span className="flex flex-col items-center justify-center text-balance py-2 text-xs 3xl:text-4xl xl:text-4xl 3xl:mt-[1rem]">
                  <label>งดออกเสียง</label>
                  <label>2,451</label>
                </span>
              </div>
            </div>

          </div>
      </div>
    </div>
  );
};
export default Score;
