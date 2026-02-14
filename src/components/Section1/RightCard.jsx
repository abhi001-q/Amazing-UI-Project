import React from "react";
import RightCardContent from "./RightCardContent";

const RightCard = (props) => {
  return (
    <div className="h-full shrink-0 w-80 rounded-4xl relative overflow-hidden">
      <img
        className="h-[500px] w-full object-cover"
        src={props.img} alt=""
      />
     <RightCardContent id={props.id} intro={props.intro} tag={props.tag} />
    </div>
  );
}

export default RightCard;
