
import React from "react";
import {
  ThumbsUp,
  RotateCcwClock,
  User,
  UserCheck,
  CircleFadingPlay,
  House,
  TrendingUp,
  Gamepad,
  Settings,
  CircleQuestionMark,
  Music,
} from "lucide-react";

import Bars from "./Bars";
import Border from "./Border";

const Sidebar = ({ isSideBarOpen }) => {
  const sections = [
    [
      { icon: <House />, text: "Home", to: "/" },
      { icon: <CircleFadingPlay />, text: "Shorts" },
    ],
    [
      { icon: <UserCheck />, text: "Subscriptions" },
      { icon: <User />, text: "You" },
      { icon: <RotateCcwClock />, text: "History" },
      { icon: <ThumbsUp />, text: "Watch later" },
      { icon: <TrendingUp />, text: "Liked videos" },
    ],
    [
      { icon: <Music />, text: "Music" },
      { icon: <Gamepad />, text: "Gaming" },
    ],
    [
      { icon: <Settings />, text: "Settings" },
      { icon: <CircleQuestionMark />, text: "Help" },
    ],
  ];

  return (
    <nav
      className={`
        shrink-0 h-full overflow-y-auto
        flex flex-col gap-3 p-3
        border-r border-gray-200
        transition-[width] duration-300 ease-in-out
        ${isSideBarOpen ? "w-20" : "w-10"}
      `}
    >
      {sections.map((section, index) => (
        <React.Fragment key={index}>
          {index !== 0 && <Border />}

          {section.map((item) => (
            <Bars
              key={item.text}
              icon={item.icon}
              text={item.text}
              isSideBarOpen={isSideBarOpen}
              to={item.to || "/under-work"}
            />
          ))}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Sidebar;
