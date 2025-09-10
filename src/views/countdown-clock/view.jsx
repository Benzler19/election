import React, { useState, useEffect } from "react";

const View = () => {
  const CountdownTimer = () => {
    // Set the target date (end date)
    const targetDate = new Date("2025-02-02T00:00:00").getTime(); // 1 February 2025
    const [timeRemaining, setTimeRemaining] = useState(targetDate - Date.now());

    useEffect(() => {
      const timerInterval = setInterval(() => {
        setTimeRemaining((prevTime) => {
          const newTime = targetDate - Date.now();
          if (newTime <= 0) {
            clearInterval(timerInterval);
            console.log("Countdown complete!");
            return 0;
          }
          return newTime;
        });
      }, 1000);

      // Cleanup the interval when the component unmounts
      return () => clearInterval(timerInterval);
    }, [targetDate]);

    // Convert milliseconds to days, hours, minutes, and seconds
    const totalSeconds = Math.floor(timeRemaining / 1000);
    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return (
      <>
        <label className="">
          <span className="font-bold text-red-700 text-[17rem]">{days}</span> 
          <span className="text-red-700 text-[12rem]">  วัน</span>
          
        </label>
        {/* <label className="text-7xl">
        <span>{hours}</span> <span className="text-red-700">ชั่วโมง</span>{" "}
        <span>{minutes}</span> <span className="text-red-700">นาที</span>{" "}
        <span>{seconds}</span> <span className="text-red-700">วินาที</span>
      </label> */}
      </>
    );
  };

  return (
    <div>
      <div className="lg:fixed lg:h-[calc(100vh_-_140px)] lg:w-[calc(100vw_-_70px)] max-lg:pb-4">
        <div className="grid grid-cols-1 lg:grid-rows-1 gap-2 h-full">
          <div className="flex flex-col justify-center items-center">
            <div className="text-9xl mb-5">ขอเชิญชวน</div>
            <label className="text-6xl pt-3">ประชาชนไปเลือกตั้งสมาชิกสภาองค์การบริหารส่วนจังหวัด</label>
              <label className="text-6xl pb-4">และนายกองค์การบริหารส่วนจังหวัดนครราชสีมา</label>
            {/* <div className="text-[12rem]">เหลือ {CountdownTimer()}</div> */}
            <div className="text-[8rem]">วันนี้ 1 กุมภาพันธ์ 2568</div>

            {/* <div className="flex justify-center items-center">{CountdownTimer()}</div> */}
            {/* <div className="flex flex-col justify-center items-center text-4xl"> */}
            <br></br>
              <label className="text-8xl">ตั้งแต่เวลา 08.00 - 17.00 น.</label>
              
            {/* </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default View;
