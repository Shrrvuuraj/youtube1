import React, { useState } from "react";
import { Route, Routes } from "react-router";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import VideoShow from "./components/VideoShow";
import ShadowVideo from "./components/ShadowVideo";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import UnderDevelopment from "./components/UnderWork";
import NotFound from "./components/Eroor";

const App = () => {
  const [isSideBarOpen, setIsSideBarOpen] = useState(true);
  // this is right now for making sure ui work or not we will use redux here to confirm we get api data or not 
   const [data, setdata] = useState(true);
  return (
    
      <div className="flex flex-col min-h-screen">
      <Header setIsSideBarOpen={setIsSideBarOpen} />
      <div className="flex flex-1  " >
        <Sidebar isSideBarOpen={isSideBarOpen} />
        {/* {data?<VideoShow/>:<ShadowVideo/>} */}
        <Routes>
          <Route path="/" element={data?<VideoShow/>:<ShadowVideo/>}/>
          <Route path="/signin" element={<SignIn/>}/>
          <Route path="/signup" element={<SignUp/>}/>
          <Route path="/under-work" element={<UnderDevelopment/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
        
      </div>
    </div>
    
  );
};

export default App;
