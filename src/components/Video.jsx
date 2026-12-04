import React from "react";

const Video = ({
  link,
  timeStamp,
  title,
  view,
  timeAfterPosted,
  channelName,
  channelIcon,
}) => { 

  
  return (
    <div className="max-w-fit p-3 mx-3 rounded-2xl hover:bg-gray-300 duration-200 ease-in-out ">
      <div className="relative w-fit overflow-hidden rounded-2xl ">
        <img src={link} alt="" className="w-102" />
      <span className="absolute bottom-2 right-2 bg-gray-600 text-white px-2 py-1 rounded-3xl">{timeStamp}</span>
      </div>
      <div className="flex gap-7 ">
        <div className="flex items-center p-2 m-2 border rounded-full w-10 h-10   ">{channelIcon}</div>
        <div>
          <h4 className="font-bold ">{title}</h4>
      
         {channelName}
      
      <div>
        {view}  | {timeAfterPosted} days ago
      </div>
        </div>
      </div>
    </div>
  );
};

export default Video;
