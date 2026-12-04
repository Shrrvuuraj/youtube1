import React, { useState } from "react";
import { Route, Routes } from "react-router";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import VideoShow from "./components/VideoShow";

const App = () => {
  const [isSideBarOpen, setIsSideBarOpen] = useState(true);
  return (
    <div className="flex flex-col min-h-screen">
      <Header setIsSideBarOpen={setIsSideBarOpen} />
      <div className="flex flex-1 ">
        <Sidebar isSideBarOpen={isSideBarOpen} />
        {/* <VideoShow /> */}
      </div>
    </div>
  );
};

export default App;
