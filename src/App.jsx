import React from "react";
import { Route, Routes } from "react-router";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import VideoShow from "./components/VideoShow";

const search=async()=>{
  const data=await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=technicalguruji&type=video&key=${import.meta.env.VITE_YOUTUBE_API_KEY}`)
  const result=await data.json()
  console.log(result)
}

const App = () => {
    search()
  return (
    <><Header />
    <div className="flex">
      <Sidebar/>
      <VideoShow/>
      </div></>
  );

};

export default App;
