import React from "react";
import {
  ThumbsUp,
  RotateCcwClock,
  User,
  UserCheck,
  CircleFadingPlay,
  House,TrendingUp,
  EighthNotes,Gamepad,Settings,CircleQuestionMark,
  Music
} from "lucide-react";
import Bars from "./Bars";
import Border from "./Border";

const Sidebar = () => {
  return (
    <nav className="p-4 flex flex-col gap-3  border border-l-2">
     <Bars icon={<House />} text="Home"/>
     <Bars icon={<CircleFadingPlay />} text="Shorts"/>
     <Border/>
     <Bars icon={<UserCheck />} text="Subscription"/>
     <Bars icon={<User />} text="You"/>
     <Bars icon={<RotateCcwClock />} text="History"/>
     <Bars icon={<ThumbsUp />} text="Watch later"/>
     <Bars icon={<TrendingUp />} text="Liked videos"/>
     <Border/>
     <Bars icon={<Music />} text="Music"/>
     <Bars icon={<EighthNotes />} text="Trending"/>
     
     <Bars icon={<Gamepad />} text="Gaming"/>
     <Border/>
     <Bars icon={<Settings />} text="Setting"/>
     <Bars icon={<CircleQuestionMark />} text="Help"/>
      

     
    </nav>
  );
};

export default Sidebar;
