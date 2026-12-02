import React, { useEffect, useState } from "react";
import { TextAlignJustify, Search, Mic, CircleUserRound } from "lucide-react";
import { SiYoutube } from "@icons-pack/react-simple-icons";
import axios from "axios";
import LogoYT from "./header/LogoYT";
import SearchBar from "./header/SearchBar";
import User from "./header/User";



const Header = () => {
  const call = async (search) => {
  const response = await axios.get(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${search}&type=video&key=${import.meta.env.VITE_YOUTUBE_API_KEY}`,
  );

  useEffect(async()=>{},[])
  const result = await response.data();
  // console.log(result);
};
  const [search, setSearch] = useState("");
  console.log(search);

  return (
    <header className="flex justify-between m-2 p-2">
      <LogoYT/>
      
      <SearchBar/>
      <User/>
    </header>
  );
};

export default Header;
