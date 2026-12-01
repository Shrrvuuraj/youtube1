import React from "react";
import Trending from "./Trending";
import Video from "./Video";
import { User } from "lucide-react";



const VideoShow = () => {
  return (
    <div className="flex-1">
      <div className="w-full flex gap-2 p-2">
       <Trending content="All" />
<Trending content="Mr Beast" />
<Trending content="Gaming" />
<Trending content="Music" />
<Trending content="Live" />
<Trending content="Cricket" />
      </div>

      <div className="grid">
          {/* <Video link="https://randomimageurl.com/storage/images/originals/high-detail-textures-of-snow-drifts-and-crystalline-frost-in-winters-lzMI1Jku.webp" timeStamp="4000" title="Snowy MOuntain" view="2kViews" timeAfterPosted="242" channelName="The Himalays" channelIcon={<User/>} /> */}

          
      </div>
    </div>
  );
};

export default VideoShow;
