import React, { useEffect } from "react";
import Trending from "./Trending";
import Video from "./Video";
import { User } from "lucide-react";
import { useSelector } from "react-redux";
import data from "../redux/features/dataSlice";



const VideoShow = () => {
  // console.log(useSelector(state=>state.data)) 
  useEffect(()=>{

  },[])
  
  return (
    <div className="flex-1">
      <div className="w-full flex gap-2 p-2">
       <Trending content="All" />
    
      </div>

      <div className="grid">
          {/* <Video link="https://randomimageurl.com/storage/images/originals/high-detail-textures-of-snow-drifts-and-crystalline-frost-in-winters-lzMI1Jku.webp" timeStamp="4000" title="Snowy MOuntain" view="2kViews" timeAfterPosted="242" channelName="The Himalays" channelIcon={<User/>} /> */}

          
      </div>
    </div>
  );
};

export default VideoShow;
