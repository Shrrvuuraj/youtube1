import React from 'react'
import { TextAlignJustify, Search, Mic, CircleUserRound,  } from "lucide-react";
import { SiYoutube } from "@icons-pack/react-simple-icons";
const Header = () => {
  return (

      <header className="flex justify-between m-2 p-2">
      <div className="flex gap-2">
        <TextAlignJustify />
        <SiYoutube color="red" />
        <p className=" font-medium">Youtube</p>
      </div>
      <div className="flex gap-5 ">
        <div className="flex w-3xl h-7">
          <input type="text" className="flex-1 border rounded-l-4xl w-full h-full" />
          <button ><Search  className="  border rounded-r-4xl bg-transparent w-14  h-full "/></button>
        </div>{" "}
        <Mic />{" "}
      </div>
      <div className="flex gap-2">
        <CircleUserRound />
        <p>Sign In</p>
      </div>
    </header>

  )
}

export default Header
