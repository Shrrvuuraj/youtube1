import React, { useEffect } from "react";
import Trending from "./Trending";
import Video from "./Video";
import { User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import data, { selectAllData, update } from "../redux/features/dataSlice.js";
import { searchCall } from "../api/axios";


const VideoShow = () => {
  const dispatch=useDispatch()
  const data=useSelector(selectAllData)
 
  useEffect(()=>{
    const getData=async()=>{

      const data=await searchCall()
       dispatch(update(data.data.items))
      // console.log(data)
    }
    getData()
  },[])

  useEffect(()=>{console.log((typeof(data.items)))
    // console.log(data)
  },[data])
 
  return (
    <div className="flex-1">
      <div className="w-full flex gap-2 p-2">
       <Trending content="All" />
    {/* {data.map((ele)=>(<Video key={ele.id.videoId}/>))} */}
      </div>

      <div className="grid">

          
      <Video link="https://randomimageurl.com/storage/images/originals/high-detail-textures-of-snow-drifts-and-crystalline-frost-in-winters-lzMI1Jku.webp" timeStamp="40:00" title="Snowy Mountain" view="2k Views" timeAfterPosted="242" channelName="The Himalays" channelIcon={<User/>} />
      </div>
    </div>
  );
};

export default VideoShow;
