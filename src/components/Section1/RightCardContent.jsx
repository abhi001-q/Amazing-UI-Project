import React from 'react'
import { MdOutlineArrowOutward } from "react-icons/md";

const RightCardContent = (props) =>  {
  return (
       <div className="absolute p-8  flex-col justify-between top-0 left-0 h-full w-full ">
        <h2 className="bg-white text-2xl rounded-full w-14 h-14 justify-center flex font-semibold items-center mb-55">
            {props.id+1}
        </h2>
        <div>
          <p className="text-xl leading-relaxed text-black-1000 mb-10">
            {props.intro}
          </p>
           <div className="flex justify-between">
              <button className="bg-blue-600 text-white font-medium px-8 py-2 rounded-full">
              {props.tag}
              </button>
              <button className="bg-blue-600 text-white font-medium px-3 py-2 rounded-full">
              {" "}
              <MdOutlineArrowOutward />
              </button>
           </div>
        </div>
      </div>
  )
}

export default RightCardContent
