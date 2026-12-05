import React, { useState } from "react";
import { Route, Routes } from "react-router";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import VideoShow from "./components/VideoShow";
import ShadowVideo from "./components/ShadowVideo";

const App = () => {
  const [isSideBarOpen, setIsSideBarOpen] = useState(true);
  // this is right now for making sure ui work or not we will use redux here to confirm we get api data or not 
   const [data, setdata] = useState(true);
  return (
    <div className="flex flex-col min-h-screen">
      <Header setIsSideBarOpen={setIsSideBarOpen} />
      <div className="flex flex-1  " >
        <Sidebar isSideBarOpen={isSideBarOpen} />
        {data?<VideoShow/>:<ShadowVideo/>}
        
      </div>
    </div>
  );
};

export default App;
