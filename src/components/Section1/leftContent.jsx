import React from "react";
import HeroText from "./HeroText";
import Arrow from "./Arrow";

function leftContent() {
  return (
    <div className="h-100vh flex-col w-1/3  text-6xl font-bold  ">
      <HeroText />
      <Arrow />
    </div>
  );
}

export default leftContent;
