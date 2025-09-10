import React, { useEffect, useState } from "react"

const RowLayout = ({ items }) => {
  const [state, setState] = useState({
    firstRowItems: [],
    secondRowItems: [],
  })
  const [animate, setAnimate] = useState(true)

  useEffect(() => {
    const fetchData = () => {
      const halfIndex = Math.ceil(items.length / 2)
      const carry = items.length % 2 == 0
      let firstRowItems = []
      let secondRowItems = []
      if (carry) {
        firstRowItems = items.slice(0, halfIndex)
        secondRowItems = items.slice(halfIndex)
      } else {
        firstRowItems = items.slice(0, halfIndex - 1)
        secondRowItems = items.slice(halfIndex - 1)
      }
      setState({ ...state, firstRowItems, secondRowItems })
    }

    fetchData()

    return () => {}
  }, [])
  return (
    <div className="flex flex-col space-y-4">
      <div className="flex flex-wrap justify-center">
        {state.firstRowItems?.map((item, idx) => {
          if (idx < 4) {
            return (
              <div key={idx} className=" ">
                <div className="flex flex-col justify-between items-center  px-[4rem]  ">
                  <div className="flex items-center">
                    <img src="/img/profile.png" alt="" className={`${animate ? "animate-fadeInRight" : ""} h-[9.5rem]  3xl:h-[12rem] `} />
                  </div>
                  <label className={`pt-4 3xl:pt-8 text-xl 3xl:text-6xl ${animate ? "animate-fadeInRight" : ""}`}>
                    {item.first_name} {item.lastname}
                  </label>
                </div>
              </div>
            )
          }
        })}
      </div>
      <div className="flex flex-wrap justify-center">
        {state.firstRowItems?.map((item, idx) => {
          if (idx < 4) {
            return (
              <div key={idx} className=" ">
                <div className="flex flex-col justify-between items-center  px-[4rem]  ">
                  <div className="flex items-center">
                    <img src="/img/profile.png" alt="" className={`${animate ? "animate-fadeInRight" : ""} h-[9.5rem]  3xl:h-[12rem] `} />
                  </div>
                  <label className={`pt-4 3xl:pt-8 text-xl 3xl:text-6xl ${animate ? "animate-fadeInRight" : ""}`}>
                    {item.first_name} {item.lastname}
                  </label>
                </div>
              </div>
            )
          }
        })}
      </div>
    </div>
  )
}

export default RowLayout
