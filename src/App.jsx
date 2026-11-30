import React from "react";
import { Route, Routes } from "react-router";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import VideoShow from "./components/VideoShow";



const App = () => {
    
  return (
    <><Header />
    <div className="flex">
      <Sidebar/>
      <VideoShow/>
      </div></>
  );

};

export default App;
