import axios from "axios";
import {fakeData} from"../fakedata/data.js"
import { ClockFading } from "lucide-react";

export const searchCall = async (search) => {
  try {
     const res=await axios.get(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${search?search:"all"}&key=AIzaSyCh4MfOLuhAlUBuFiDrZggaqOvdJ4lNHdI&maxResults=20`,
    
  );
  if (res) {
    return res
    console.log(res)
    
  }
   console.log(res)
 
  } catch (error) {
    if(error.response?.status===429){
      return fakeData
    }
    console.log(error) 
  }
};

// `https://www.youtube.com/embed/${videoId}`