import React from "react";
import ButtonList from "./ButtonList";
import VideoContainer from "./VideoContainer";
import SideBar from "./SideBar";
const MainContainer = () => {
  return (
    <div className="flex flex-col px-2 py-2 w-full">
      <div className="mb-2">
        <ButtonList />
      </div>

      {/* Video Container */}
      <div className="flex-grow">
        <VideoContainer />
      </div>
    </div>
  );
};
export default MainContainer;
