import React from "react";
import LeftBar from "./HomePage.jsx/LeftBar";
import Feed from "./HomePage.jsx/Feed";
import RigthBar from "./HomePage.jsx/RigthBar";

function Home() {
  return (
    <div className="flex gap-1 w-full h-full bg-black p-5 ">
      <div className="flex-1">
        <LeftBar />
      </div>
      <div className="flex-3 mx-3">
        <Feed />
      </div>
      <div className="flex-1">
        <RigthBar />
      </div>
    </div>
  );
}

export default Home;
