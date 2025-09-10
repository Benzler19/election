import React, { useState, useEffect } from "react";
import { DataTable, Column } from "primereact";
import { CandidateModel, SubCandidateModel } from "../../models";
import { Enum } from "../../component";

const candidate_model = new CandidateModel();
const sub_candidate_model = new SubCandidateModel();

const View = () => {
  const [animate, setAnimate] = useState(true);
  const [zoneAnimate, setZoneAnimate] = useState(true);
  const [state, setState] = useState({
    img: [],
    total_area: [],
    params: {
      pagination: { current: 1, pageSize: 10 },
    },
    counter_area: 0,
    voidBallot: 0,
    validBallot: 0,
    voter: 0,
    noVote: 0,
  });

  useEffect(() => {
    const fetchData = async (params = state.params) => {
      let areaCandidate = await candidate_model.getAreaCandidateDataBy();
      let checkCase = areaCandidate.data.every((item) => item.validBallot > 0);
      let candidate = await candidate_model.getCandidateBy({ params, case_orderby: 2 });
      let validBallot = 0;
      let voidBallot = 0;
      let voter = 0;
      let noVote = 0;
      const sub_candidate = await sub_candidate_model.getSubCandidateBy();
      let area = Enum.area;
      let start = state.counter_area * 6;
      let end = start + 6;

      setState({
        ...state,
        candidate: candidate.data,
        sub_candidate: sub_candidate.data,
        total_area: area,
        voidBallot,
        validBallot,
        voter,
        noVote,
        checkCase,
      });
    };
    fetchData();

    return () => {};
  }, [animate, zoneAnimate]);

  const defaultScore = (data) => {
    if (data == undefined || data == "") {
      return 0;
    }
    const formattedData = Number(data).toLocaleString();
    return formattedData;
  };
  const formatNumber = (data) => {
    if (data == "ไม่ระบุ") return "0";
    return data;
  };
  return (
    <div>
      <div className="col-span-2 flex flex-col items-center justify-center text-[20px] 3xl:text-[28px] mb-3">
        {/* <label>รายชื่อผู้ลงสมัคร</label>
        <label>องค์การบริหารส่วนจังหวัดนครราชสีมา</label> */}
      </div>
      <div className={`animate-fadeInRight`}>
        <div className="lg:fixed lg:h-[calc(100vh_-_210px)] lg:w-[calc(100vw_-_70px)] 3xl:w-[calc(100vw_-_100px)] 3xl:h-[calc(100vh_-_265px)]">
          <div className="grid grid-cols-[20%_80%] 3xl:grid-cols-[17%_83%] grid-rows-1 gap-x-4 h-full">
            <div className="row-span-3">
              <div className="flex justify-center h-full w-full">
                <div>
                  <div className="flex text-center justify-center items-center text-base mt-2 mb-2 3xl:text-5xl">นายกองค์การบริหารส่วนจังหวัดนครราชสีมา</div>
                 
                  {state.candidate?.map((item, index) => (
                    <div
                      key={index}
                      className={`flex justify-around gap-4 mb-2 px-1 w-full relative ${
                        index !== state.candidate.length - 1
                          ? "after:absolute after:w-[50%] after:h-[0.1rem] after:bottom-0 after:left-[30%] after:bg-slate-300"
                          : ""
                      }`}
                    >
                      <div className="flex justify-center items-center">
                        <img
                          src={item.file_name ? import.meta.env.VITE_BASE_URL + item.file_name : `/img/profile.png`}
                          onError={(e) => {
                            e.currentTarget.src = `/img/profile.png`;
                          }}
                          className={`h-auto w-[6vw]`}
                        />
                      </div>
                      <div className="flex  items-center justify-center w-4/6 text-4xl">
                        <label className="truncate">
                          {" "}
                          {item.first_name} {item.lastname}
                        </label>
                      </div>
                      <div className="flex justify-center  items-center font-kollektifBold w-1/12 text-[#ff914d] text-7xl 2xl:text-9xl drop-shadow-md ">
                        <label className="mt-2">{formatNumber(item.candidate_number)}</label>
                      </div>
                    </div>
                  ))}
                 
                </div>
              </div>
            </div>
            <div className="flex flex-col border-2  h-full w-full">
              <div className="text-base 3xl:text-xl text-center mt-1">สมาชิกองค์การบริหารส่วนจังหวัดนครราชสีมา</div>
              <div className="grid 3xl:grid-cols-8 2xl:grid-cols-12 mt-2  gap-2 px-2">
                {state.total_area?.map((table, index) => (
                  <div key={index} className={`flex justify-center animate-slideInRight"  `}>
                    <div className="w-full">
                      <div className="">
                        <table className="w-full border-collapse border border-zinc-300 bg-neutral-200">
                          <thead>
                            <tr>
                              <th colSpan="5" className="bg-[#ff914d] text-base font-bold 2xl:text-[0.4rem] w-full">
                                {table.name}
                              </th>
                            </tr>
                            <tr>
                              <th className="border border-zinc-300 p-1 w-1/12 text-[0.5rem]">หมายเลข</th>
                              <th className="border border-zinc-300 p-1 w-6/12 text-[0.55rem]">ชื่อ นามสกุล</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[...Array(8)].map((_, rowIndex) => {
                              const sortedCandidates =
                                state.sub_candidate
                                  ?.filter((row) => row.area == table.id)
                                  .sort((a, b) => a.sub_candidate_number - b.sub_candidate_number) || [];

                              const row = sortedCandidates[rowIndex];

                              return (
                                <tr key={rowIndex}>
                                  <td className="border border-zinc-300 p-1 text-[0.75rem] text-center">
                                    {row ? formatNumber(row.sub_candidate_number) : ""}
                                  </td>
                                  <td className="border text-center border-zinc-300 p-1 text-[0.75rem] text-nowrap truncate">
                                    {row ? `${row.first_name} ${row.lastname}` : "-"}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default View;
