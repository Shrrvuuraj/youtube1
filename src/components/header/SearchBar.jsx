import React from 'react'
import {  Search, Mic } from "lucide-react";
import { SiYoutube } from "@icons-pack/react-simple-icons";

const SearchBar = () => {
  return (
   <div className="flex gap-5 ">
        <div className="flex w-3xl h-7">
          <input
            type="text"
            className="flex-1 border rounded-l-4xl w-full h-full"
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={()=>call(search)}>
            <Search className="  border rounded-r-4xl bg-transparent w-14  h-full " />
            
          </button>
        </div>
       
      </div>
  )
}

export default SearchBar
